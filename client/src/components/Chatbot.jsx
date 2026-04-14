import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Sparkles, X, Send } from 'lucide-react';
import './Chatbot.css';

export default function Chatbot({ projectContext, onClose }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom whenever messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async () => {
    if (!query.trim()) return;
    
    const userMsg = { text: query, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    const currentQuery = query;
    setQuery('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/chat', 
        { query: currentQuery, contextData: projectContext },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setMessages(prev => [...prev, { text: res.data.reply, sender: 'ai' }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { text: "Nexus is having trouble connecting. Please check your server.", sender: 'ai' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      {/* 1. HEADER */}
      <div className="chat-header">
        <div className="header-info">
          <div className="ai-status-dot"></div>
          <Sparkles size={18} className="ai-icon-glow" />
          <div className="header-text">
            <h3>Nexus</h3>
            <span>AI Assistant</span>
          </div>
        </div>
        <button className="close-chat-btn" onClick={onClose} title="Close Chat">
          <X size={20} />
        </button>
      </div>

      {/* 2. MESSAGES BODY */}
      <div className="chat-body">
        {messages.length === 0 && (
          <div className="message ai-message">
            <div className="msg-bubble">
              Hi {localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).name : 'there'}! 
              I'm Nexus. I can help you analyze your tasks or plan your next project. What's on your mind?
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender === 'user' ? 'user-message' : 'ai-message'}`}>
            <div className="msg-bubble">
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message ai-message">
            <div className="msg-bubble thinking">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 3. INPUT AREA */}
      <div className="chat-input-area">
        <div className="input-wrapper">
          <input 
            type="text" 
            placeholder="Type a message..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button 
            className={`send-btn ${query.trim() ? 'active' : ''}`} 
            onClick={handleSend} 
            disabled={loading || !query.trim()}
          >
            {loading ? <div className="spinner"></div> : <Send size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}