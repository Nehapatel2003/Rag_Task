import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";

import DashboardLayout from "../components/layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";
import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Organizations from "../pages/Organizations";
import Users from "../pages/Users";
import KnowledgeBases from "../pages/KnowledgeBases";
import Documents from "../pages/Documents";
import Chatbot from "../pages/Chatbot";

// UNAUTHORIZED PAGE
function Unauthorized() {
  return (
    <div className="screen-center">
      <h2>Access not allowed</h2>
      <p>Your role cannot open this page.</p>
      <Link className="button primary" to="/">
        Go to Home
      </Link>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route element={<ProtectedRoute allowedRoles={["Super Admin"]} />}>
          <Route path="/superadmin" element={<DashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="organizations" element={<Organizations />} />
          </Route>
        </Route>

        {/* ORGANIZATION ADMIN ROUTES */}
        <Route
          element={<ProtectedRoute allowedRoles={["Organization Admin"]} />}
        >
          <Route path="/admin" element={<DashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="knowledge-bases" element={<KnowledgeBases />} />
            <Route path="documents" element={<Documents />} />
          </Route>
        </Route>

        {/* KNOWLEDGE MANAGER ROUTES */}
        <Route
          element={<ProtectedRoute allowedRoles={["Knowledge Manager"]} />}
        >
          <Route path="/knowledge-manager" element={<DashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="documents" element={<Documents />} />
          </Route>
        </Route>

        {/* EMPLOYEE ROUTES */}
        <Route element={<ProtectedRoute allowedRoles={["Employee"]} />}>
          <Route path="/employee" element={<DashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="chatbot" element={<Chatbot />} />
          </Route>
        </Route>

        {/* UNKNOWN ROUTES */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
