import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar';
import Sidebar from '../Sidebar';
export default function DashboardLayout() {
  return <div className="app-shell"><Navbar /><div className="layout-body"><Sidebar /><main className="page-area"><Outlet /></main></div></div>;
}
