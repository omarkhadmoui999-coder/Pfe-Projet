// src/components/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import { getToken, getRoles } from "../auth/auth";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = getToken();
  const roles = getRoles();

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  if (requiredRole && !roles.includes(requiredRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
