import { Link, useLocation } from 'react-router-dom';
import authStore from '../store/authStore';
import menuConfig from '../config/menuConfig';

export default function Sidebar() {
  const user = authStore((state) => state.user);
  const location = useLocation();
  const items = menuConfig[user?.role] || [];
  return <aside className="sidebar">
    <p className="sidebar-label">WORKSPACE</p>
    <nav>{items.map((item) => {
      const Icon = item.icon;
      const active = location.pathname === item.path;
      return <Link key={item.path} to={item.path} className={`nav-link ${active ? 'active' : ''}`}><Icon size={19} /><span>{item.name}</span></Link>;
    })}</nav>
    <div className="sidebar-bottom"><div className="secure-dot" /> Secure organization workspace</div>
  </aside>;
}
