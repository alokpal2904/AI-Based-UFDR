import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import './InvestigationAgent.css';

function InvestigationAgent() {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [fileName, setFileName] = useState('');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isQuerying, setIsQuerying] = useState(false);
  const [sessions, setSessions] = useState([]); // {id,title,fileName,createdAt,messages:[]}
  const [currentSessionId, setCurrentSessionId] = useState('');
  const [language, setLanguage] = useState('en'); // 'en' | 'hi' | 'hinglish'
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef(null);
  const inputBeforeSpeechRef = useRef('');
  const finalTranscriptRef = useRef('');

  const languageToLocale = (lang) => {
    if (lang === 'hi') return 'hi-IN';
    if (lang === 'hinglish') return 'en-IN';
    return 'en-US';
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recog = new SpeechRecognition();
      recog.continuous = false;
      recog.interimResults = true;
      recog.maxAlternatives = 1;
      recognitionRef.current = recog;
    } else {
      setSpeechSupported(false);
    }
  }, []);

  const startListening = () => {
    const recog = recognitionRef.current;
    if (!recog || isListening) return;
    try {
      recog.lang = languageToLocale(language);
      inputBeforeSpeechRef.current = inputMessage;
      finalTranscriptRef.current = '';
      // Handlers
      recog.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalTranscriptRef.current += transcript + ' ';
          else interim += transcript + ' ';
        }
        const combined = [
          inputBeforeSpeechRef.current,
          finalTranscriptRef.current.trim(),
          interim.trim()
        ]
          .filter(Boolean)
          .join(' ')
          .replace(/\s+/g, ' ');
        setInputMessage(combined);
      };
      recog.onerror = (e) => {
        console.warn('Speech error:', e && e.error);
        setIsListening(false);
      };
      recog.onstart = () => {
        setIsListening(true);
      };
      recog.onspeechend = () => {
        try { recog.stop(); } catch {}
      };
      recog.onend = () => {
        setIsListening(false);
        // Commit final transcript
        const finalCombined = [
          inputBeforeSpeechRef.current,
          finalTranscriptRef.current.trim()
        ].filter(Boolean).join(' ').replace(/\s+/g, ' ');
        if (finalCombined) setInputMessage(finalCombined);
      };
      recog.start();
    } catch (e) {
      console.error('Speech start error:', e);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    const recog = recognitionRef.current;
    if (recog && isListening) {
      try { recog.stop(); } catch {}
    }
    setIsListening(false);
  };

  const generateSessionId = () =>
    'sess_' + Math.random().toString(36).slice(2) + Date.now().toString(36);

  // Load saved sessions
  useEffect(() => {
    const saved = localStorage.getItem('ufdr_sessions');
    if (saved) {
      const parsed = JSON.parse(saved);
      setSessions(parsed);
      if (parsed.length > 0) {
        const latest = parsed[0];
        setCurrentSessionId(latest.id);
        setMessages(latest.messages || []);
        setFileUploaded(!!latest.fileName);
        setFileName(latest.fileName || '');
        setLanguage(latest.language || 'en');
      }
    }
  }, []);

  // Persist sessions
  useEffect(() => {
    localStorage.setItem('ufdr_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file) => {
    setIsUploading(true);
    const newSessionId = generateSessionId();
    const formData = new FormData();
    formData.append('session_id', newSessionId);
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/upload/', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      const sid = result.session_id || newSessionId;
      setCurrentSessionId(sid);
      setFileName(file.name);
      setFileUploaded(true);
      setLanguage('en');

      const welcomeMessage = {
        type: 'ai',
        text: `File "${file.name}" uploaded successfully! Processed ${result.chunks} chunks. I'm ready to help you analyze this UFDR data. What would you like to investigate?`
      };
      setMessages([welcomeMessage]);

      // Prepend new session to history
      setSessions(prev => [
        {
          id: sid,
          title: file.name,
          fileName: file.name,
          createdAt: Date.now(),
          messages: [welcomeMessage],
          language: 'en'
        },
        ...prev
      ]);
    } catch (error) {
      console.error('Upload error:', error);
      const errorMessage = {
        type: 'ai',
        text: `Error uploading file: ${error.message}. Please try again.`
      };
      setMessages([errorMessage]);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      type: 'user',
      text: inputMessage
    };
    
    setMessages(prev => [...prev, userMessage]);
    const queryText = inputMessage;
    setInputMessage('');
    setIsQuerying(true);

    try {
      const response = await fetch('http://localhost:8000/query/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ query: queryText, session_id: currentSessionId, language }),
      });

      if (!response.ok) {
        throw new Error(`Query failed: ${response.statusText}`);
      }

      const result = await response.json();
      const aiMessage = {
        type: 'ai',
        text: result.response
      };
      setMessages(prev => {
        const updated = [...prev, aiMessage];
        // persist into sessions
        setSessions(slist => slist.map(s => s.id === currentSessionId ? { ...s, messages: updated } : s));
        return updated;
      });
    } catch (error) {
      console.error('Query error:', error);
      const errorMessage = {
        type: 'ai',
        text: `Error querying the AI: ${error.message}. Please check if the backend is running on port 8000.`
      };
      setMessages(prev => {
        const updated = [...prev, errorMessage];
        setSessions(slist => slist.map(s => s.id === currentSessionId ? { ...s, messages: updated } : s));
        return updated;
      });
    } finally {
      setIsQuerying(false);
    }
  };

  const handleGenerateReport = () => {
    navigate('/junior/query');
  };

  return (
    <div className="investigation-container">
      <Navigation userRole="junior" />
      
      <div className="investigation-content">
        <h1 className="investigation-title">Investigation Agent</h1>
        <p className="investigation-subtitle">Upload UFDR files and chat with AI to analyze evidence</p>

        <div className="investigation-layout">
          {/* Upload Section */}
          <div className="upload-panel">
            <h2>Upload Evidence</h2>
            {!fileUploaded ? (
              isUploading ? (
                <div className="file-uploaded">
                  <div className="file-info">
                    <div className="file-icon">⏳</div>
                    <div>
                      <p className="file-name">Uploading & processing UFDR...</p>
                      <p className="file-status">Please wait while we parse and index the file.</p>
                    </div>
                  </div>
                </div>
              ) : (
              <div
                className={`dropzone-mini ${dragActive ? 'active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="dropzone-content-mini">
                  <div className="upload-icon-mini">📁</div>
                  <p className="dropzone-text-mini">Drag UFDR file here</p>
                  <p className="dropzone-or-mini">or</p>
                  <label className="browse-link-mini">
                    Browse files
                    <input type="file" style={{ display: 'none' }} onChange={handleFileSelect} accept=".ufdr" disabled={isUploading} />
                  </label>
                </div>
              </div>
              )
            ) : (
              <div className="file-uploaded">
                <div className="file-info">
                  <div className="file-icon">📄</div>
                  <div>
                    <p className="file-name">{fileName}</p>
                    <p className="file-status">✅ Ready for analysis</p>
                  </div>
                </div>
                <button className="btn-change-file" onClick={() => {
                  setFileUploaded(false);
                  setFileName('');
                  setMessages([]);
                }}>
                  Change File
                </button>
              </div>
            )}

            {/* Conversation history */}
            <div className="quick-actions">
              <h3>Conversations</h3>
              {sessions.length === 0 && <div className="dropzone-or-mini">No conversations yet.</div>}
              {sessions.map((s) => (
                <button
                  key={s.id}
                  className="quick-action-btn"
                  onClick={() => {
                    setCurrentSessionId(s.id);
                    setMessages(s.messages || []);
                    setFileUploaded(!!s.fileName);
                    setFileName(s.fileName || '');
                    setLanguage(s.language || 'en');
                  }}
                >
                  {s.id === currentSessionId ? '▶ ' : ''}{s.title}
                </button>
              ))}
              <button
                className="btn-change-file"
                onClick={() => {
                  setCurrentSessionId('');
                  setMessages([]);
                  setFileUploaded(false);
                  setFileName('');
                  setLanguage('en');
                }}
              >
                New Investigation
              </button>
            </div>

            {fileUploaded && messages.length > 0 && (
              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <button className="quick-action-btn" onClick={() => setInputMessage('Find chats with crypto addresses')}>
                  🔍 Search Crypto Addresses
                </button>
                <button className="quick-action-btn" onClick={() => setInputMessage('Analyze chat messages')}>
                  💬 Analyze Chats
                </button>
                <button className="quick-action-btn" onClick={() => setInputMessage('Show user relationships')}>
                  👥 User Relationships
                </button>
                <button className="quick-action-btn" onClick={handleGenerateReport}>
                  📝 Generate Report
                </button>
              </div>
            )}
          </div>

          {/* Chat Section */}
          <div className="chat-panel">
            <h2>AI Assistant</h2>
            <div className="chat-messages">
              {messages.length === 0 ? (
                isUploading ? (
                  <div className="chat-message ai">
                    <div className="message-avatar">🤖</div>
                    <div className="message-content">
                      <p>Uploading and processing your UFDR... This may take a minute.</p>
                    </div>
                  </div>
                ) : (
                  <div className="chat-empty">
                    <div className="empty-icon">🤖</div>
                    <p>Upload a UFDR file to start investigating with AI assistance</p>
                  </div>
                )
              ) : (
                messages.map((message, index) => (
                  <div key={index} className={`chat-message ${message.type}`}>
                    <div className="message-avatar">
                      {message.type === 'ai' ? '🤖' : '👤'}
                    </div>
                    <div className="message-content">
                      <p>{message.text}</p>
                    </div>
                  </div>
                ))
              )}
              {isQuerying && (
                <div className="chat-message ai">
                  <div className="message-avatar">🤖</div>
                  <div className="message-content">
                    <p>Thinking...</p>
                  </div>
                </div>
              )}
            </div>

            {fileUploaded && (
              <form className="chat-input-form" onSubmit={handleSendMessage}>
                <select
                  value={language}
                  onChange={(e) => {
                    const value = e.target.value;
                    setLanguage(value);
                    setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, language: value } : s));
                  }}
                  className="chat-input"
                  disabled={isQuerying}
                  style={{ maxWidth: '160px' }}
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="hinglish">Hinglish</option>
                </select>
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me anything about the uploaded data..."
                  className="chat-input"
                disabled={isQuerying}
                />
                <button
                  type="button"
                  className={`btn-mic ${isListening ? 'listening' : ''}`}
                  onClick={isListening ? stopListening : startListening}
                  disabled={isQuerying || !speechSupported}
                  title={speechSupported ? (isListening ? 'Stop recording' : 'Speak your query') : 'Speech recognition unsupported'}
                >
                  {isListening ? '🎙️…' : '🎙️'}
                </button>
              <button type="submit" className="btn-send" disabled={isQuerying || !inputMessage.trim()}>
                {isQuerying ? 'Sending...' : 'Send'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvestigationAgent;