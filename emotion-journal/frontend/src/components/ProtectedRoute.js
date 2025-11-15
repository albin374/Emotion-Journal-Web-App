import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    // User is not authenticated
    return <Navigate to="/login" replace />;
  }
  
  // User is authenticated
  return children;
};

export default ProtectedRoute;