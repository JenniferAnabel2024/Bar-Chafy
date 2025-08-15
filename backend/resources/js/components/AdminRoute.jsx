import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Ruta protegida solo para admin
const AdminRoute = ({ children }) => {
  const { user, isLogged } = useAuth();
  if (!isLogged || !user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default AdminRoute;
