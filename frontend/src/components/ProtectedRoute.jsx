import { Navigate, Outlet } from "react-router-dom";
import authStore from "../store/authStore";

export default function ProtectedRoute({ allowedRoles }) {
  const user = authStore((state) => state.user);
  const isAuthenticated = authStore((state) => state.isAuthenticated);
  const isLoading = authStore((state) => state.isLoading);

  if (isLoading)
    return (
      <div className="screen-center">
        <div className="loader" />
        <p>Checking your login...</p>
      </div>
    );
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role))
    return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}
