import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, token, authLoading } = useContext(AuthContext);

  if (!token) return <Navigate to="/login" replace />;
  if (authLoading) return <p className="muted center">Checking access...</p>;
  if (adminOnly && user?.role !== "admin") return <Navigate to="/" replace />;

  return children;
};

export default ProtectedRoute;
