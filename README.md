# AI-Based UFDR (Universal Forensic Data Report) System with RAG

An advanced digital forensics investigation platform that combines traditional case management with cutting-edge RAG (Retrieval Augmented Generation) technology for intelligent case analysis.

## 🌟 Features

### Core Features
- **Multi-role Authentication System**: Separate interfaces for Junior Officers and Senior Approvers
- **Investigation Agent**: AI-powered case investigation workflow
- **Evidence Management**: Upload and manage digital evidence
- **Report Drafting**: Automated report generation with approval workflows
- **Dashboard Analytics**: Real-time case statistics and monitoring

### RAG Features (NEW!)
- **📁 UFDR File Upload**: Upload .ufdr files containing case information
- **💬 Natural Language Chat**: Ask questions about cases in plain English
- **🔍 Pattern Detection**: Automatic identification of hidden patterns and anomalies
- **📚 Source Citations**: Every answer includes relevant source references
- **🧠 AI-Powered Insights**: ChromaDB + Sentence Transformers for semantic search
- **🎯 Context-Aware Responses**: Intelligent answers based on document context

## 🏗️ Architecture

```
AI-Based UFDR/
├── backend/                  # FastAPI RAG Backend
│   ├── main.py              # FastAPI application
│   ├── vector_store.py      # ChromaDB integration
│   ├── ufdr_parser.py       # UFDR file parser
│   ├── rag_engine.py        # RAG query engine
│   ├── requirements.txt     # Python dependencies
│   ├── .env                 # Configuration
│   ├── start.bat            # Windows startup script
│   ├── start.sh             # Linux/Mac startup script
│   └── sample_case.ufdr     # Example UFDR file
│
├── src/                     # React Frontend
│   ├── screens/
│   │   ├── RAGChat.js       # RAG chat interface
│   │   ├── Login.js         # Authentication
│   │   ├── Home.js          # Dashboard
│   │   └── ...              # Other screens
│   └── components/
│       └── Navigation.js    # Navigation bar
│
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher)
- **Python** (v3.8 or higher)
- **Git**

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd AI-Based-UFDR
```

### Step 2: Setup Frontend

```bash
# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will be available at `http://localhost:3000`

### Step 3: Setup Backend

#### Windows (PowerShell):
```bash
cd backend
.\start.bat
```

#### Windows (Command Prompt):
```bash
cd backend
start.bat
```

#### Linux/Mac:
```bash
cd backend
chmod +x start.sh
./start.sh
```

The backend API will be available at `http://localhost:8000`

### Step 4: Access the Application

1. Open your browser to `http://localhost:3000`
2. Login with:
   - **Junior Officer**: Any username/password
   - **Senior Approver**: Any username/password
3. Navigate to "RAG Chat" in the navigation bar
4. Upload the sample UFDR file: `backend/sample_case.ufdr`
5. Start chatting with your documents!

## 📖 Usage Guide

### Uploading UFDR Files

1. Go to the RAG Chat interface
2. Click "Choose File" button
3. Select a `.ufdr` file (JSON, XML, or text format)
4. Wait for processing (the file will be chunked and embedded)
5. Start asking questions!

### Example Questions

- "What is this case about?"
- "Summarize the key findings"
- "What evidence was collected?"
- "Who are the suspects?"
- "What patterns or anomalies were detected?"
- "What are the recommended next steps?"
- "When did the breach occur?"
- "What IP addresses were involved?"

### UFDR File Format

The system supports multiple formats:

#### JSON Format
```json
{
  "case_id": "CASE-2024-001",
  "case_title": "Data Breach Investigation",
  "date": "2024-01-15",
  "investigator": "Detective Smith",
  "evidence": [...],
  "findings": [...],
  "timeline": [...]
}
```

#### XML Format
```xml
<case case_id="CASE-2024-001">
  <title>Investigation Title</title>
  <investigator>Detective Name</investigator>
  <evidence>...</evidence>
</case>
```

#### Plain Text Format
```
Case ID: CASE-2024-001
Date: 2024-01-15
Investigator: Detective Smith

=== EVIDENCE ===
...

=== FINDINGS ===
...
```

## 🔧 Configuration

### Backend Configuration (`.env`)

```env
# API Configuration
API_HOST=0.0.0.0
API_PORT=8000

# ChromaDB Configuration
CHROMA_PERSIST_DIRECTORY=./chroma_db

# Upload Configuration
UPLOAD_DIR=./uploads
MAX_UPLOAD_SIZE=100000000

# Model Configuration
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2
```

### Frontend Configuration

The frontend is configured to connect to the backend at `http://localhost:8000`. If you change the backend port, update it in `src/screens/RAGChat.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000';
```

## 🛠️ Technology Stack

### Frontend
- **React** - UI framework
- **React Router** - Navigation
- **CSS3** - Styling with gradients and animations

### Backend
- **FastAPI** - High-performance Python web framework
- **ChromaDB** - Vector database for semantic search
- **Sentence Transformers** - Text embedding models
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### AI/ML
- **RAG Architecture** - Retrieval Augmented Generation
- **Vector Embeddings** - Semantic similarity search
- **Pattern Detection** - Rule-based and ML-based analysis

## 📊 API Documentation

Once the backend is running, access the interactive API documentation:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Main Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/upload` | POST | Upload a UFDR file |
| `/chat` | POST | Ask questions about cases |
| `/files` | GET | List all uploaded files |
| `/files/{file_id}` | DELETE | Delete a specific file |
| `/analyze-patterns/{file_id}` | POST | Analyze patterns in a file |
| `/health` | GET | Health check |

## 🧪 Testing

### Test the RAG System

1. Start both frontend and backend
2. Upload `backend/sample_case.ufdr`
3. Try these test queries:
   - "What is the case ID?"
   - "When did the breach occur?"
   - "What suspicious IP addresses were found?"
   - "Summarize the timeline of events"
   - "What are the next steps in the investigation?"

### Expected Behavior

- ✅ File uploads successfully and shows chunk count
- ✅ Questions return relevant answers with sources
- ✅ Pattern analysis detects key entities and patterns
- ✅ Source citations show relevance scores
- ✅ Multiple files can be managed simultaneously

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Port 8000 already in use
```bash
# Solution: Change port in backend/.env
API_PORT=8001
```

**Problem**: ChromaDB errors
```bash
# Solution: Delete and recreate the database
cd backend
rm -rf chroma_db
python main.py
```

**Problem**: Module not found
```bash
# Solution: Reinstall dependencies
cd backend
pip install -r requirements.txt
```

### Frontend Issues

**Problem**: Cannot connect to backend
- Ensure backend is running on port 8000
- Check CORS settings in `backend/main.py`
- Verify API_BASE_URL in `src/screens/RAGChat.js`

**Problem**: Build errors
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

## 📝 Development

### Adding New Features

1. **Backend**: Add new endpoints in `backend/main.py`
2. **Frontend**: Create new components in `src/screens/`
3. **RAG Logic**: Modify `backend/rag_engine.py`
4. **Parser**: Extend `backend/ufdr_parser.py` for new formats

### Code Structure

- Keep components modular and reusable
- Follow React hooks patterns
- Use async/await for API calls
- Handle errors gracefully
- Provide user feedback for long operations

## 🔒 Security Considerations

- Add proper authentication in production
- Validate all file uploads
- Sanitize user inputs
- Use environment variables for secrets
- Implement rate limiting
- Add HTTPS in production
- Secure ChromaDB access

## 🚀 Production Deployment

### Backend Deployment

1. Use production ASGI server (Gunicorn + Uvicorn)
2. Set up proper environment variables
3. Configure CORS for your domain
4. Use persistent storage for ChromaDB
5. Implement proper logging
6. Add monitoring and alerts

### Frontend Deployment

1. Build production bundle: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Update API_BASE_URL to production backend
4. Enable HTTPS
5. Configure CDN for assets

## 📄 License

This project is for educational and research purposes.

## 👥 Contributors

- Digital Forensics Team
- AI/ML Research Team

## 📧 Support

For issues and questions:
- Create an issue in the repository
- Contact the development team

## 🎯 Roadmap

- [ ] Add OpenAI GPT integration for better answers
- [ ] Support more file formats (PDF, DOCX, images)
- [ ] Multi-language support
- [ ] Advanced visualization of patterns
- [ ] Real-time collaboration features
- [ ] Export analysis reports
- [ ] Integration with external forensic tools

---

**Happy Investigating! 🔍**