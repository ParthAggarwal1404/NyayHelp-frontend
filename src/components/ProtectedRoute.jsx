import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function ProtectedRoute({ children, role }) {
  const location = useLocation();
  const { token, user } = useAuthStore();

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role && user.role !== role) {
    const redirect = user.role === "LAWYER" ? "/lawyer/dashboard" : "/client/dashboard";
    return <Navigate to={redirect} replace />;
  }

  return children;
}
