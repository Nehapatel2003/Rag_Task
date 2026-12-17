import { useEffect, useState } from 'react';
import { Brain, Building2, Users, UserRound, Database, FileText, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../config/api';
import authStore from '../store/authStore';

export default function Dashboard() {
  const user = authStore((state) => state.user);
  const [analytics, setAnalytics] = useState(null);
  const [organizationCount, setOrganizationCount] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        if (user?.role === 'Organization Admin') {
          const response = await api.get('/api/analytics');
          setAnalytics(response.data.analytics);
        } else if (user?.role === 'Super Admin') {
          const response = await api.get('/api/organizations');
          setOrganizationCount(response.data.organizations?.length || 0);
        }
      } catch (error) { toast.error(error.response?.data?.message || 'Could not load dashboard data'); }
      finally { setLoading(false); }
    };
    if (user) load();
  }, [user]);

  const cardsByRole = {
    'Super Admin': [{ label: 'Organizations', value: organizationCount ?? '—', icon: Building2, path: '/superadmin/organizations', hint: 'Registered organizations' }],
    'Organization Admin': [
      { label: 'Total users', value: analytics?.totalUsers ?? '—', icon: Users, path: '/admin/users', hint: 'In your organization' },
      { label: 'Employees', value: analytics?.totalEmployees ?? '—', icon: UserRound, path: '/admin/users', hint: 'Employee accounts' },
      { label: 'Knowledge bases', value: analytics?.totalKnowledgeBases ?? '—', icon: Database, path: '/admin/knowledge-bases', hint: 'Knowledge collections' },
      { label: 'Departments', value: analytics?.totalDepartments ?? '—', icon: Building2, path: '/admin/dashboard', hint: 'Tracked by backend' }
    ],
    'Knowledge Manager': [{ label: 'Documents', value: 'Manage', icon: FileText, path: '/knowledge-manager/documents', hint: 'Upload and manage knowledge files' }],
    Employee: [{ label: 'AI Assistant', value: 'Ask', icon: MessageSquare, path: '/employee/chatbot', hint: 'Get answers from company knowledge' }]
  };
  const cards = cardsByRole[user?.role] || [];
  return <div className="page-content">
    <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Good to see you, {user?.name?.split(' ')[0] || 'there'}.</h1><p>Here is your {user?.role?.toLowerCase()} workspace at a glance.</p></div><span className="role-pill">{user?.role}</span></div>
    {loading && <p className="muted">Loading dashboard data...</p>}
    <div className="stats-grid">{cards.map((card) => { const Icon = card.icon; return <Link to={card.path} className="stat-card" key={card.label}><div className="stat-top"><span className="stat-icon"><Icon size={21} /></span><ArrowUpRight size={18} className="stat-arrow" /></div><div className="stat-value">{card.value}</div><h3>{card.label}</h3><p>{card.hint}</p></Link>; })}</div>
    <section className="welcome-panel"><div className="welcome-symbol"><Brain size={28} /></div><div><h2>Your knowledge workspace</h2><p>{user?.role === 'Employee' ? 'Ask questions in the AI Assistant and get answers grounded in your organization documents.' : 'Use the navigation to manage your organization knowledge and resources.'}</p></div>{user?.role === 'Employee' && <Link to="/employee/chatbot" className="button primary">Open AI Assistant <ArrowUpRight size={16} /></Link>}</section>
  </div>;
}
