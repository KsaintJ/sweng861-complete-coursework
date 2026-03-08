// src/components/PrivateRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * PrivateRoute component to protect routes that require authentication
 * @param {Object} props - Component props
 * @param {React.ComponentType} props.component - The component to render if authorized
 * @param {boolean} props.requiresMfa - Whether MFA verification is required
 * @returns {React.ReactElement} The rendered component or redirect
 */
const PrivateRoute = ({ component: Component, requiresMfa = false, ...rest }) => {
  const { isAuthenticated, isMfaVerified } = useSelector(state => state.auth);

  // Check if the user is authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If MFA is required, check if it's verified
  if (requiresMfa && !isMfaVerified) {
    return <Navigate to="/mfa" replace />;
  }

  // If all checks pass, render the protected component
  return <Component {...rest} />;
};

export default PrivateRoute;
