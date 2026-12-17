import { useEffect, useState } from 'react';
import { Building2, RefreshCw, Search } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../config/api';

export default function Organizations() {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const loadOrganizations = async () => {
    try { setLoading(true); const response = await api.get('/api/organizations'); setOrganizations(response.data.organizations || []); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to load organizations'); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadOrganizations(); }, []);
  const filtered = organizations.filter((org) => org.organizationName?.toLowerCase().includes(search.toLowerCase()));
  return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">SUPER ADMIN</p><h1>Organizations</h1><p>View organizations registered on the platform.</p></div><button className="button secondary" onClick={loadOrganizations}><RefreshCw size={16} /> Refresh</button></div>
    <div className="toolbar"><div className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search organizations" /></div><span className="muted">{filtered.length} organizations</span></div>
    <div className="table-card"><div className="table-scroll"><table><thead><tr><th>Organization</th><th>Domain</th><th>Subscription</th><th>Created</th></tr></thead><tbody>{loading ? <tr><td colSpan="4" className="empty-cell">Loading organizations...</td></tr> : filtered.length === 0 ? <tr><td colSpan="4" className="empty-cell">No organizations found.</td></tr> : filtered.map((org) => <tr key={org._id}><td><div className="name-cell"><span className="table-icon"><Building2 size={17} /></span><strong>{org.organizationName}</strong></div></td><td>{org.domain || '—'}</td><td><span className="status-pill">{org.subscriptionPlan || 'Not set'}</span></td><td>{org.createdAt ? new Date(org.createdAt).toLocaleDateString() : '—'}</td></tr>)}</tbody></table></div></div>
  </div>;
}
