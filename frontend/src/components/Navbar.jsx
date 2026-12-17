import { useState } from 'react';
import { Brain, LogOut, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../config/api';
import authStore from '../store/authStore';

export default function Navbar() {
  const user = authStore((state) => state.user);
  const clearUser = authStore((state) => state.clearUser);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
      clearUser();
      navigate('/login', { replace: true });
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to log out');
    }
  };

  return <header className="topbar">
    <div className="brand"><div className="brand-icon"><Brain size={22} /></div><span>Knowledge<span className="brand-light">AI</span></span></div>
    <div className="profile-wrap">
      <button className="profile-button" onClick={() => setMenuOpen(!menuOpen)}>
        <span className="avatar">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
        <span className="profile-text"><strong>{user?.name}</strong><small>{user?.role}</small></span>
        <ChevronDown size={16} />
      </button>
      {menuOpen && <div className="profile-menu"><div className="profile-email">{user?.email}</div><button onClick={logout}><LogOut size={16} /> Sign out</button></div>}
    </div>
  </header>;
}
