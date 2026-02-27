import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import authContext from '../context/auth/authContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(authContext);

  console.log('🛡️ ProtectedRoute - Auth check:', {
    isAuthenticated,
    loading,
    path: window.location.pathname
  });

  if (loading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/signup" />;
};

export default ProtectedRoute;