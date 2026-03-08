// src/App.jsx
import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { restoreAuthState } from './store/slices/authSlice';
import Navbar from './components/Navbar';
import Login from './components/Login';
import StandardLogin from './components/Login/StandardLogin';
import MFA from './components/MFA';
import Dashboard from './components/Dashboard';
import ApiManager from './components/ApiManager';
import Home from './components/Home';

const App = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, mfaVerified } = useSelector(state => state.auth);

  // Restore authentication state when app loads
  useEffect(() => {
    console.log('App mounted, restoring auth state');
    dispatch(restoreAuthState());
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          
          {/* Auth Routes with Redirects */}
          <Route 
            path="/login" 
            element={
              isAuthenticated && mfaVerified ? 
                <Navigate to="/dashboard" replace /> : 
                <Login />
            } 
          />
          
          <Route 
            path="/standard-login" 
            element={
              isAuthenticated && mfaVerified ? 
                <Navigate to="/dashboard" replace /> : 
                <StandardLogin />
            } 
          />
          
          <Route 
            path="/mfa" 
            element={
              !isAuthenticated ? 
                <Navigate to="/login" replace /> : 
                isAuthenticated && mfaVerified ? 
                  <Navigate to="/dashboard" replace /> : 
                  <MFA />
            } 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              !isAuthenticated ? 
                <Navigate to="/login" replace /> : 
                !mfaVerified ? 
                  <Navigate to="/mfa" replace /> : 
                  <Dashboard />
            } 
          />
          
          <Route 
            path="/api-manager" 
            element={
              !isAuthenticated ? 
                <Navigate to="/login" replace /> : 
                !mfaVerified ? 
                  <Navigate to="/mfa" replace /> : 
                  <ApiManager />
            } 
          />
          
          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;