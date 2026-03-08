// src/components/MFA/index.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { verifyMfa, logout } from '../../store/slices/authSlice';
import { sessionManager } from '../../services/security/sessionManager';

const MFA = () => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const codeGenerated = useRef(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);

  useEffect(() => {
    // Check if already verified and redirect if needed
    if (auth.isAuthenticated && auth.mfaVerified) {
      navigate('/dashboard', { replace: true });
      return;
    }

    // Check if authenticated at all
    if (!auth.isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }
    
    // Generate code only once
    if (!codeGenerated.current) {
      const demoCode = Math.floor(100000 + Math.random() * 900000).toString();
      setVerificationCode(demoCode);
      codeGenerated.current = true;
      console.log('MFA Component initialized with code');
    }
  }, [auth.isAuthenticated, auth.mfaVerified, navigate]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (code === verificationCode) {
        // Update session storage
        sessionManager.updateMFAStatus(true);
        
        // Update Redux state and ensure it completes
        await new Promise(resolve => {
          dispatch(verifyMfa());
          setTimeout(resolve, 100); // Small delay to ensure state updates
        });
        
        console.log('MFA verification successful');
        navigate('/dashboard', { replace: true });
      } else {
        throw new Error('Invalid verification code');
      }
    } catch (err) {
      console.error('MFA verification error:', err);
      setError(err.message || 'Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturnToLogin = () => {
    // Clear session
    sessionManager.clearSession();
    
    // Dispatch logout
    dispatch(logout());
    
    // Return to login
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-center mb-6">Enter MFA Code</h2>
        <p className="text-gray-600 text-center mb-8">
          Your verification code is: {verificationCode}
        </p>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        <form onSubmit={handleVerify}>
          <div className="mb-6">
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter MFA code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              maxLength={6}
              pattern="[0-9]{6}"
              inputMode="numeric"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading || !code}
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50"
          >
            {isLoading ? 'Verifying...' : 'Verify'}
          </button>
        </form>
        
        <button
          onClick={handleReturnToLogin}
          className="w-full text-center text-blue-500 hover:text-blue-600 mt-4"
        >
          Return to login
        </button>
      </div>
    </div>
  );
};

export default MFA;