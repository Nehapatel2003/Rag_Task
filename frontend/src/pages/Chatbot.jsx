import { useEffect, useRef, useState } from 'react';
import { Brain, Send, UserRound, Bot, FileText, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../config/api';
import authStore from '../store/authStore';

export default function Chatbot() {
  const user = authStore((state) => state.user);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const askQuestion = async (e) => {
    e.preventDefault();
    const text = question.trim();
    if (!text || loading) return;
    setMessages((old) => [...old, { type: 'user', text }]); setQuestion(''); setLoading(true);
    try {
      const response = await api.post('/api/query', { question: text });
      setMessages((old) => [...old, { type: 'assistant', text: response.data.answer, knowledgeBase: response.data.knowledgeBase, sources: response.data.sources || [] }]);
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to get an answer. Please try again.';
      setMessages((old) => [...old, { type: 'error', text: message }]); toast.error(message);
    } finally { setLoading(false); }
  };

  return <div className="chat-page"><div className="page-heading chat-heading"><div><p className="eyebrow">AI KNOWLEDGE ASSISTANT</p><h1>Ask your knowledge base</h1><p>Answers are generated from documents available to your organization.</p></div><span className="ai-badge"><Sparkles size={15} /> RAG powered</span></div>
    <div className="chat-window"><div className="chat-messages">
      {messages.length === 0 && <div className="chat-empty"><div className="chat-empty-icon"><Brain size={32} /></div><h2>Hello, {user?.name?.split(' ')[0] || 'there'}!</h2><p>Ask a question about your organization's policies, processes, or documents.</p><div className="suggestion-chips"><button onClick={() => setQuestion('What are the important company policies?')}>Company policies</button><button onClick={() => setQuestion('Summarize the available HR guidelines.')}>HR guidelines</button><button onClick={() => setQuestion('What security rules should employees follow?')}>Security rules</button></div></div>}
      {messages.map((message, index) => <div className={`message-row ${message.type}`} key={index}><div className="message-avatar">{message.type === 'user' ? <UserRound size={18} /> : <Bot size={18} />}</div><div className="message-content"><div className="message-label">{message.type === 'user' ? 'You' : message.type === 'error' ? 'Notice' : 'Knowledge AI'}</div><div className="message-bubble">{message.text}</div>{message.knowledgeBase && <div className="answer-meta">Knowledge Base: <strong>{message.knowledgeBase}</strong></div>}{message.sources?.length > 0 && <div className="sources-box"><strong><FileText size={15} /> Sources</strong>{message.sources.map((source, i) => <div className="source-item" key={source._id || i}><span>Source {source.sourceNumber || i + 1}</span><div><b>{source.document || source.originalName || 'Document'}</b>{source.pageNumber ? ` · Page ${source.pageNumber}` : ''}{source.chunkIndex !== undefined ? ` · Chunk ${source.chunkIndex}` : ''}</div></div>)}</div>}</div></div>)}
      {loading && <div className="message-row assistant"><div className="message-avatar"><Bot size={18} /></div><div className="message-content"><div className="message-label">Knowledge AI</div><div className="message-bubble typing">Searching your organization's knowledge<span>.</span><span>.</span><span>.</span></div></div></div>}
      <div ref={bottomRef} />
    </div><form className="chat-composer" onSubmit={askQuestion}><input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask a question about your organization..." disabled={loading} /><button className="send-button" disabled={loading || !question.trim()} aria-label="Send question"><Send size={19} /></button></form><p className="chat-disclaimer">AI-generated answers may need verification. Check the cited source documents.</p></div>
  </div>;
}
