import { useEffect, useState } from 'react';
import { Database, Plus, Trash2, Search, X, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../config/api';

export default function KnowledgeBases() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ knowledgeBaseName: '', description: '' });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const load = async () => { try { setLoading(true); const response = await api.get('/api/knowledge-bases'); setItems(response.data.knowledgeBases || []); } catch (error) { toast.error(error.response?.data?.message || 'Unable to load knowledge bases'); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const create = async (e) => { e.preventDefault(); try { setSaving(true); const response = await api.post('/api/knowledge-bases', form); toast.success(response.data.message || 'Knowledge Base created'); setForm({ knowledgeBaseName: '', description: '' }); setShowForm(false); load(); } catch (error) { toast.error(error.response?.data?.message || 'Unable to create Knowledge Base'); } finally { setSaving(false); } };
  const remove = async (id) => { if (!window.confirm('Delete this Knowledge Base?')) return; try { const response = await api.delete(`/api/knowledge-bases/${id}`); toast.success(response.data.message || 'Deleted'); load(); } catch (error) { toast.error(error.response?.data?.message || 'Unable to delete'); } };
  const filtered = items.filter((item) => `${item.knowledgeBaseName} ${item.description || ''}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">KNOWLEDGE MANAGEMENT</p><h1>Knowledge Bases</h1><p>Create collections where your organization's documents are stored.</p></div><button className="button primary" onClick={() => setShowForm(true)}><Plus size={17} /> New knowledge base</button></div>
    <div className="toolbar"><div className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search knowledge bases" /></div><button className="icon-button" onClick={load}><RefreshCw size={17} /></button><span className="muted">{filtered.length} knowledge bases</span></div>
    {loading ? <div className="empty-panel">Loading knowledge bases...</div> : filtered.length === 0 ? <div className="empty-panel"><Database size={32} /><h3>No knowledge bases yet</h3><p>Create your first knowledge base to start adding documents.</p></div> : <div className="resource-grid">{filtered.map((item) => <article className="resource-card" key={item._id}><div className="resource-card-top"><span className="resource-icon"><Database size={21} /></span><button className="danger-icon" onClick={() => remove(item._id)} title="Delete"><Trash2 size={17} /></button></div><h3>{item.knowledgeBaseName}</h3><p>{item.description || 'No description added.'}</p><div className="resource-id">ID: {item._id}</div><span className="status-pill">Knowledge Base</span></article>)}</div>}
    {showForm && <div className="modal-backdrop" onClick={() => setShowForm(false)}><div className="modal-card" onClick={(e) => e.stopPropagation()}><div className="modal-heading"><div><h2>Create Knowledge Base</h2><p>Give your knowledge collection a name.</p></div><button className="icon-button" onClick={() => setShowForm(false)}><X size={19} /></button></div><form className="form-stack" onSubmit={create}><label>Knowledge Base name</label><input className="text-input" value={form.knowledgeBaseName} onChange={(e) => setForm({ ...form, knowledgeBaseName: e.target.value })} required placeholder="e.g. HR Policies" /><label>Description</label><textarea className="text-input textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What kind of information will this contain?" /><div className="modal-actions"><button type="button" className="button secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="button primary" disabled={saving}>{saving ? 'Creating...' : 'Create'}</button></div></form></div></div>}
  </div>;
}
