import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// role: "patient" | "doctor" | undefined (any logged-in user)
const ProtectedRoute = ({ children, role }) => {
  const { auth } = useAuth();

  if (!auth) return <Navigate to="/" replace />;
  if (role && auth.role !== role) return <Navigate to="/" replace />;

  return children;
};

export default ProtectedRoute;
