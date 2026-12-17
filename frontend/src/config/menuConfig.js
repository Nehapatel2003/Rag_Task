import { LayoutDashboard, Building2, Users, Database, FileText, MessageSquare } from 'lucide-react';

const menuConfig = {
  'Super Admin': [
    { name: 'Dashboard', path: '/superadmin/dashboard', icon: LayoutDashboard },
    { name: 'Organizations', path: '/superadmin/organizations', icon: Building2 }
  ],
  'Organization Admin': [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Knowledge Bases', path: '/admin/knowledge-bases', icon: Database },
    { name: 'Documents', path: '/admin/documents', icon: FileText }
  ],
  'Knowledge Manager': [
    { name: 'Dashboard', path: '/knowledge-manager/dashboard', icon: LayoutDashboard },
    { name: 'Documents', path: '/knowledge-manager/documents', icon: FileText }
  ],
  Employee: [
    { name: 'Dashboard', path: '/employee/dashboard', icon: LayoutDashboard },
    { name: 'AI Assistant', path: '/employee/chatbot', icon: MessageSquare }
  ]
};
export default menuConfig;
