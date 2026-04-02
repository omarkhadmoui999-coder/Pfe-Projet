// src/components/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import { getToken, getRoles } from "../auth/auth";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = getToken();

  let roles = [];

  try {
    roles = getRoles() || [];
  } catch {
    roles = [];
  }

  // 🔥 FALLBACK (IMPORTANT)
  if (roles.length === 0) {
    const localRole = localStorage.getItem("role");
    if (localRole) {
      roles = [localRole];
    }
  }

  // Not logged in
  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  // Role check
  if (requiredRole && !roles.includes(requiredRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
