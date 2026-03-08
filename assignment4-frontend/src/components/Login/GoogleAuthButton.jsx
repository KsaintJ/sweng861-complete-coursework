// src/components/Login/GoogleAuthButton.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../../store/slices/authSlice';
import { sessionManager } from '../../services/security/sessionManager';

const GoogleAuthButton = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const initGoogle = () => {
      if (!window.google) return;

      google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleCredentialResponse
      });

      google.accounts.id.renderButton(
        document.getElementById("googleButton"),
        { theme: "filled_black", size: "large", width: "100%" }
      );
    };

    // Load the Google Sign-In script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGoogle;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handleCredentialResponse = async (response) => {
    setLoading(true);
    dispatch(loginStart());

    try {
      // Create mock user for testing
      const user = {
        id: 'google-user-' + Date.now(),
        email: 'google.user@example.com',
        name: 'Google User'
      };

      // Generate token
      const token = `google-auth-${Date.now()}`;
      
      // Create session
      sessionManager.initSession(token, user);
      
      // Update Redux state
      dispatch(loginSuccess({ token, user }));
      
      // Navigate to MFA
      navigate('/mfa', { replace: true });
    } catch (error) {
      console.error('Google auth error:', error);
      dispatch(loginFailure(error.message || 'Authentication failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {loading ? (
        <div className="w-full flex justify-center items-center py-2">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      ) : (
        <div id="googleButton" className="w-full"></div>
      )}
    </div>
  );
};

export default GoogleAuthButton;