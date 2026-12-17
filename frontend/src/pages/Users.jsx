import { useEffect, useState } from 'react';
import { Plus, Search, Trash2, X, Users as UsersIcon, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../config/api';

const emptyForm = { name: '', email: '', password: '', role: 'Employee' };
export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const loadUsers = async () => { try { setLoading(true); const response = await api.get('/api/users'); setUsers(response.data.users || []); } catch (error) { toast.error(error.response?.data?.message || 'Unable to load users'); } finally { setLoading(false); } };
  useEffect(() => { loadUsers(); }, []);
  const addUser = async (e) => { e.preventDefault(); try { setSaving(true); const response = await api.post('/api/users', form); toast.success(response.data.message || 'User created'); setForm(emptyForm); setShowForm(false); loadUsers(); } catch (error) { toast.error(error.response?.data?.message || 'Unable to create user'); } finally { setSaving(false); } };
  const deleteUser = async (id) => { if (!window.confirm('Delete this user?')) return; try { const response = await api.delete(`/api/users/${id}`); toast.success(response.data.message || 'User deleted'); loadUsers(); } catch (error) { toast.error(error.response?.data?.message || 'Unable to delete user'); } };
  const filtered = users.filter((u) => `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">ORGANIZATION ADMIN</p><h1>Users</h1><p>Create and manage Knowledge Managers and Employees.</p></div><button className="button primary" onClick={() => setShowForm(true)}><Plus size={17} /> Add user</button></div>
    <div className="toolbar"><div className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users" /></div><button className="icon-button" onClick={loadUsers} title="Refresh"><RefreshCw size={17} /></button><span className="muted">{filtered.length} users</span></div>
    <div className="table-card"><div className="table-scroll"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr></thead><tbody>{loading ? <tr><td colSpan="5" className="empty-cell">Loading users...</td></tr> : filtered.length === 0 ? <tr><td colSpan="5" className="empty-cell">No users found.</td></tr> : filtered.map((u) => <tr key={u._id}><td><div className="name-cell"><span className="table-icon"><UsersIcon size={17} /></span><strong>{u.name}</strong></div></td><td>{u.email}</td><td>{u.role}</td><td><span className="status-pill">{u.status || 'Active'}</span></td><td><button className="danger-icon" onClick={() => deleteUser(u._id)} title="Delete user"><Trash2 size={17} /></button></td></tr>)}</tbody></table></div></div>
    {showForm && <div className="modal-backdrop" onClick={() => setShowForm(false)}><div className="modal-card" onClick={(e) => e.stopPropagation()}><div className="modal-heading"><div><h2>Add user</h2><p>Create a Knowledge Manager or Employee account.</p></div><button className="icon-button" onClick={() => setShowForm(false)}><X size={19} /></button></div><form className="form-stack" onSubmit={addUser}><label>Full name</label><input className="text-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Full name" /><label>Email</label><input className="text-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="name@company.com" /><label>Temporary password</label><input className="text-input" type="password" minLength="8" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required placeholder="At least 8 characters" /><label>Role</label><select className="text-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option>Employee</option><option>Knowledge Manager</option></select><div className="modal-actions"><button type="button" className="button secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="button primary" disabled={saving}>{saving ? 'Creating...' : 'Create user'}</button></div></form></div></div>}
  </div>;
}
