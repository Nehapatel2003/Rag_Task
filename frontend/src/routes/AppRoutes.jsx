import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../components/layouts/DashboardLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Organizations from '../pages/Organizations';
import Users from '../pages/Users';
import KnowledgeBases from '../pages/KnowledgeBases';
import Documents from '../pages/Documents';
import Chatbot from '../pages/Chatbot';
import authStore from '../store/authStore';

function HomeRedirect() {
  const user = authStore((state) => state.user);
  if (!user) return <Navigate to="/login" replace />;
  const paths = { 'Super Admin': '/superadmin/dashboard', 'Organization Admin': '/admin/dashboard', 'Knowledge Manager': '/knowledge-manager/dashboard', Employee: '/employee/dashboard' };
  return <Navigate to={paths[user.role] || '/login'} replace />;
}
function Unauthorized() { return <div className="screen-center"><h2>Access not allowed</h2><p>Your role cannot open this page.</p><a className="button primary" href="/">Go to dashboard</a></div>; }

export default function AppRoutes() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/unauthorized" element={<Unauthorized />} />

    <Route element={<ProtectedRoute allowedRoles={['Super Admin']} />}><Route path="/superadmin" element={<DashboardLayout />}><Route path="dashboard" element={<Dashboard />} /><Route path="organizations" element={<Organizations />} /></Route></Route>
    <Route element={<ProtectedRoute allowedRoles={['Organization Admin']} />}><Route path="/admin" element={<DashboardLayout />}><Route path="dashboard" element={<Dashboard />} /><Route path="users" element={<Users />} /><Route path="knowledge-bases" element={<KnowledgeBases />} /><Route path="documents" element={<Documents />} /></Route></Route>
    <Route element={<ProtectedRoute allowedRoles={['Knowledge Manager']} />}><Route path="/knowledge-manager" element={<DashboardLayout />}><Route path="dashboard" element={<Dashboard />} /><Route path="documents" element={<Documents />} /></Route></Route>
    <Route element={<ProtectedRoute allowedRoles={['Employee']} />}><Route path="/employee" element={<DashboardLayout />}><Route path="dashboard" element={<Dashboard />} /><Route path="chatbot" element={<Chatbot />} /></Route></Route>
    <Route path="*" element={<HomeRedirect />} />
  </Routes></BrowserRouter>;
}
