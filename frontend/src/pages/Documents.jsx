import { useEffect, useState } from 'react';
import { FileText, UploadCloud, Trash2, RefreshCw, ExternalLink } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../config/api';
import authStore from '../store/authStore';

export default function Documents() {
  const user = authStore((state) => state.user);
  const isAdmin = user?.role === 'Organization Admin';
  const [documents, setDocuments] = useState([]);
  const [knowledgeBases, setKnowledgeBases] = useState([]);
  const [knowledgeBaseId, setKnowledgeBaseId] = useState('');
  const [manualId, setManualId] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const loadDocuments = async () => { try { setLoading(true); const response = await api.get('/api/documents'); setDocuments(response.data.documents || []); } catch (error) { toast.error(error.response?.data?.message || 'Unable to load documents'); } finally { setLoading(false); } };
  useEffect(() => { loadDocuments(); if (isAdmin) api.get('/api/knowledge-bases').then((response) => setKnowledgeBases(response.data.knowledgeBases || [])).catch((error) => toast.error(error.response?.data?.message || 'Unable to load Knowledge Bases')); }, [isAdmin]);

  const upload = async (e) => {
    e.preventDefault();
    const selectedId = isAdmin ? knowledgeBaseId : manualId.trim();
    if (!selectedId) return toast.error('Select or enter a Knowledge Base ID');
    if (!files.length) return toast.error('Choose at least one file');
    const data = new FormData();
    data.append('knowledgeBaseId', selectedId);
    if (files.length === 1) data.append('document', files[0]);
    else files.forEach((file) => data.append('documents', file));
    try {
      setUploading(true);
      const endpoint = files.length === 1 ? '/api/documents/upload' : '/api/documents/bulk-upload';
      const response = await api.post(endpoint, data);
      toast.success(response.data.message || 'Upload completed');
      setFiles([]); e.target.reset(); loadDocuments();
    } catch (error) { toast.error(error.response?.data?.message || 'Document upload failed'); }
    finally { setUploading(false); }
  };
  const remove = async (id) => { if (!window.confirm('Delete this document?')) return; try { const response = await api.delete(`/api/documents/${id}`); toast.success(response.data.message || 'Document deleted'); loadDocuments(); } catch (error) { toast.error(error.response?.data?.message || 'Unable to delete document'); } };
  const preview = (id) => window.open(`http://localhost:8000/api/documents/${id}/preview`, '_blank', 'noopener,noreferrer');

  return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">DOCUMENT LIBRARY</p><h1>Documents</h1><p>Upload files to your knowledge base and track processing status.</p></div><button className="button secondary" onClick={loadDocuments}><RefreshCw size={16} /> Refresh</button></div>
    <form className="upload-panel" onSubmit={upload}><div className="upload-title"><span className="upload-icon"><UploadCloud size={23} /></span><div><h2>Upload documents</h2><p>PDF, DOCX, TXT, CSV or Markdown files. Up to 10 files at a time.</p></div></div>
      {isAdmin ? <><label>Knowledge Base</label><select className="text-input" value={knowledgeBaseId} onChange={(e) => setKnowledgeBaseId(e.target.value)} required><option value="">Select a Knowledge Base</option>{knowledgeBases.map((kb) => <option key={kb._id} value={kb._id}>{kb.knowledgeBaseName}</option>)}</select></> : <><label>Knowledge Base ID</label><input className="text-input" value={manualId} onChange={(e) => setManualId(e.target.value)} placeholder="Paste the Knowledge Base ID provided by your admin" required /><p className="field-help">Your current backend does not provide a Knowledge Base list API for Knowledge Managers, so enter the ID shared by your Organization Admin.</p></>}
      <label>Select files</label><input className="file-input" type="file" multiple accept=".pdf,.docx,.txt,.csv,.md" onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 10))} /><p className="field-help">{files.length ? `${files.length} file(s) selected` : 'Select one file for single upload or multiple files for bulk upload.'}</p>
      <button className="button primary" disabled={uploading}>{uploading ? 'Uploading and processing...' : <><UploadCloud size={17} /> Upload {files.length > 1 ? 'documents' : 'document'}</>}</button>
    </form>
    <div className="section-heading"><div><h2>Uploaded documents</h2><p>{documents.length} documents in your organization</p></div></div>
    <div className="table-card"><div className="table-scroll"><table><thead><tr><th>Document</th><th>Knowledge Base</th><th>Size</th><th>Status</th><th>Uploaded</th><th>Actions</th></tr></thead><tbody>{loading ? <tr><td colSpan="6" className="empty-cell">Loading documents...</td></tr> : documents.length === 0 ? <tr><td colSpan="6" className="empty-cell">No documents uploaded yet.</td></tr> : documents.map((doc) => <tr key={doc._id}><td><div className="name-cell"><span className="table-icon"><FileText size={17} /></span><strong>{doc.originalName}</strong></div></td><td>{doc.knowledgeBaseId?.knowledgeBaseName || '—'}</td><td>{(doc.fileSize / (1024 * 1024)).toFixed(2)} MB</td><td><span className={`status-pill ${doc.processingStatus === 'Failed' ? 'status-error' : ''}`}>{doc.processingStatus || 'Uploaded'}</span></td><td>{doc.createdAt ? new Date(doc.createdAt).toLocaleDateString() : '—'}</td><td><div className="action-group"><button className="icon-button" title="Preview" onClick={() => preview(doc._id)}><ExternalLink size={16} /></button><button className="danger-icon" title="Delete" onClick={() => remove(doc._id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div></div>
  </div>;
}
