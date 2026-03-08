// src/components/PrivateRoute/index.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ component: Component }) => {
  const auth = useSelector(state => state.auth);
  
  // Check if the user is authenticated and MFA verified
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!auth.mfaVerified) {
    return <Navigate to="/mfa" replace />;
  }
  
  // If authenticated and verified, render the component
  return <Component />;
};

export default PrivateRoute;