// src/components/Navbar/index.jsx
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { sessionManager } from '../../services/security/sessionManager';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, mfaVerified } = useSelector(state => state.auth);
  
  const handleLogout = () => {
    // Clear session storage
    sessionManager.clearSession();
    
    // Update Redux state
    dispatch(logout());
    
    // Navigate to home
    navigate('/', { replace: true });
  };

  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-xl font-bold">
            Assignment 4
          </Link>
          
          {isAuthenticated && mfaVerified && (
            <div className="space-x-6">
              <Link to="/" className="hover:text-gray-300">
                Home
              </Link>
              <Link to="/dashboard" className="hover:text-gray-300">
                Dashboard
              </Link>
              <Link to="/api-manager" className="hover:text-gray-300">
                API Manager
              </Link>
            </div>
          )}
        </div>
        
        {/* Only show logout if authenticated and MFA verified */}
        {isAuthenticated && mfaVerified && (
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        )}
        
        {/* Show login button if not authenticated and not already on login page */}
        {!isAuthenticated && !location.pathname.includes('login') && (
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;