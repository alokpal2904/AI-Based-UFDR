from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import tempfile
import os
from ufdr_parser import parse_ufdr, chunk_text
from vector_store import add_documents, get_full_context, delete_session
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(title="UFDR Investigation Agent Backend")

# Add CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Adjust if frontend port differs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_client():
    """
    Lazy load OpenAI client for OpenRouter.
    """
    from openai import OpenAI
    import os
    return OpenAI(
        api_key=os.getenv("OPENROUTER_API_KEY"),
        base_url="https://openrouter.ai/api/v1",
    )

@app.post("/upload/")
async def upload_ufdr(session_id: str = Form(...), file: UploadFile = File(...)):
    """
    Upload UFDR file, parse it, chunk the text, and store in vector database.
    """
    if not file.filename.endswith('.ufdr'):
        raise HTTPException(status_code=400, detail="File must be a .ufdr file")
    
    # Save uploaded file temporarily
    with tempfile.NamedTemporaryFile(delete=False, suffix='.ufdr') as tmp_file:
        content = await file.read()
        tmp_file.write(content)
        tmp_path = tmp_file.name
    
    print(f"Temp file created: {tmp_path}")
    
    try:
        # Parse the UFDR file
        print("Starting parse_ufdr...")
        text = parse_ufdr(tmp_path)
        print(f"Parsed text length: {len(text)}")
        
        # Chunk the text
        print("Starting chunk_text...")
        chunks = chunk_text(text)
        print(f"Created {len(chunks)} chunks")
        
        # Reset prior context for this session and add chunks
        delete_session(session_id)
        if chunks:
            print("Starting add_documents...")
            add_documents(chunks, session_id=session_id)
            print("add_documents completed")
        else:
            print("No chunks generated; skipping add_documents.")
        
        return JSONResponse(content={"message": "UFDR file processed and stored successfully", "chunks": len(chunks), "session_id": session_id})
    
    except Exception as e:
        print(f"Upload error details: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")
    
    finally:
        # Clean up temp file
        os.unlink(tmp_path)

@app.post("/query/")
async def query_documents(query: str = Form(...), session_id: str = Form(...), language: str = Form(None)):
    """
    Query the vector store for relevant context and generate response using LLM.
    """
    if not query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty")
    
    try:
        # Retrieve relevant context from vector store
        context = get_full_context(query, session_id)
        
        if not context:
            return JSONResponse(content={"response": "No relevant information found in the documents."})
        
        # Determine response language (default English). Allow 'hi' for Hindi or 'hinglish'.
        lang_instruction = "Respond in English by default."
        if language:
            if language.lower() in ["hi", "hindi"]:
                lang_instruction = "Respond in Hindi."
            elif language.lower() in ["hinglish", "hi-en", "mixed"]:
                lang_instruction = "Respond in Hinglish (mix of Hindi and English, Roman script)."
        else:
            # Heuristic: if query contains significant Devanagari characters, switch to Hindi
            if any('\u0900' <= ch <= '\u097F' for ch in query):
                lang_instruction = "Respond in Hindi."

        # Prepare prompt with full context and language instruction
        prompt = f"""You are assisting a digital forensics investigation. {lang_instruction}
        Use only the provided UFDR context where possible; if not present, say so clearly.

        Documents:
        {context}

        Query: {query}

        Response:"""
        
        # Query LLM via OpenRouter
        client = get_client()
        response = client.chat.completions.create(
            model="openai/gpt-4o-mini",  # GPT-4o-mini on OpenRouter
            messages=[
                {"role": "system", "content": "You are an AI assistant specialized in analyzing UFDR documents for investigations. Provide accurate, detailed responses based on the provided context."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=1000,
            temperature=0.1
        )
        
        ai_response = response.choices[0].message.content.strip()
        
        return JSONResponse(content={"query": query, "response": ai_response, "context_used": len(context) > 0, "session_id": session_id})
    
    except Exception as e:
        print(f"Query error details: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        import traceback
        traceback.print_exc()
        
        # Check for OpenRouter credits error specifically (402)
        if "402" in str(e) or "Insufficient credits" in str(e):
            mock_response = f"API credits insufficient for full AI analysis. Mock response based on context."
            return JSONResponse(content={"query": query, "response": mock_response, "context_used": len(context) > 0 if 'context' in locals() else False, "session_id": session_id})
        
        raise HTTPException(status_code=500, detail=f"Error querying documents: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)