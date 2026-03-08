// src/components/Login/StandardLogin.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../../store/slices/authSlice';
import { sessionManager } from '../../services/security/sessionManager';

const StandardLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDemoInfo, setShowDemoInfo] = useState(false);
  
  // Demo credentials
  const demoCredentials = {
    email: 'demo@example.com',
    password: 'password123'
  };
  
  // Check authentication state
  useEffect(() => {
    // If already authenticated and MFA verified, go to dashboard
    if (auth.isAuthenticated && auth.mfaVerified) {
      navigate('/dashboard', { replace: true });
    }
    // If authenticated but not MFA verified, go to MFA page
    else if (auth.isAuthenticated && !auth.mfaVerified) {
      navigate('/mfa', { replace: true });
    }
    
    // Log auth state for debugging
    console.log('StandardLogin - Auth state:', {
      isAuthenticated: auth.isAuthenticated,
      mfaVerified: auth.mfaVerified
    });
  }, [auth.isAuthenticated, auth.mfaVerified, navigate]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    console.log('Login attempt:', email);
    
    try {
      // Start login process
      dispatch(loginStart());
      
      // Check credentials (using demo creds for this example)
      if (email === demoCredentials.email && password === demoCredentials.password) {
        // Create mock user
        const user = {
          id: '1',
          email: email,
          name: 'Demo User'
        };
        
        // Generate token
        const token = `demo-token-${Date.now()}`;
        
        // Create session in storage
        const session = sessionManager.initSession(token, user);
        console.log('Session created:', session);
        
        // Update Redux state
        dispatch(loginSuccess({ token, user }));
        
        // Add small delay to ensure state updates
        setTimeout(() => {
          console.log('Redirecting to MFA');
          navigate('/mfa', { replace: true });
        }, 100);
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Login failed. Please try again.');
      dispatch(loginFailure(err.message || 'Authentication failed'));
    } finally {
      setLoading(false);
    }
  };
  
  const useDemoCredentials = () => {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8 bg-gray-800 rounded-lg shadow-xl">
        <div>
          <h1 className="text-center text-3xl font-extrabold text-white">Standard Login</h1>
          <p className="mt-2 text-center text-sm text-gray-400">
            Enter your credentials to continue
          </p>
        </div>
        
        {/* Demo Info */}
        <div className="rounded-md bg-blue-900 bg-opacity-20 p-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium text-blue-300">Demo Credentials</h3>
            <button 
              type="button"
              onClick={() => setShowDemoInfo(!showDemoInfo)}
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              {showDemoInfo ? 'Hide' : 'Show'}
            </button>
          </div>
          
          {showDemoInfo && (
            <div className="mt-2 text-xs text-gray-300">
              <p>Email: {demoCredentials.email}</p>
              <p>Password: {demoCredentials.password}</p>
            </div>
          )}
          
          <div className="mt-3">
            <button
              type="button"
              onClick={useDemoCredentials}
              className="w-full inline-flex justify-center items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Use Demo Credentials
            </button>
          </div>
        </div>
        
        {error && (
          <div className="rounded-md bg-red-50 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-500">{error}</p>
              </div>
            </div>
          </div>
        )}
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-700 placeholder-gray-500 text-white rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm bg-gray-700"
                placeholder="Email address"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-700 placeholder-gray-500 text-white rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm bg-gray-700"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 rounded bg-gray-700"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-blue-400 hover:text-blue-300">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                loading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </div>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-800 text-gray-400">Or</span>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/login"
              className="w-full inline-flex justify-center py-2 px-4 border border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Back to login options
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StandardLogin;