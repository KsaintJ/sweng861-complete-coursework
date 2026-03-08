// src/services/security/authService.js
import { sessionManager } from './sessionManager';

// Base API URL - use environment variable or default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// Helper function for API requests with proper error handling
async function apiRequest(endpoint, method = 'GET', data = null) {
  const url = `${API_BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    credentials: 'include' // Important for cookies if used
  };

  // Add auth token if available
  const session = sessionManager.getSession();
  if (session && session.token) {
    options.headers['Authorization'] = `Bearer ${session.token}`;
  }

  // Add body data if provided
  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    
    // Try to parse JSON response, fallback to text if that fails
    let responseData;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      try {
        responseData = await response.json();
      } catch (error) {
        responseData = { message: 'Failed to parse JSON response' };
      }
    } else {
      responseData = { message: await response.text() };
    }

    if (!response.ok) {
      console.error(`API request failed: ${response.status} ${response.statusText}`);
      return {
        success: false,
        status: response.status,
        message: responseData.message || `Error: ${response.status}`,
        data: responseData
      };
    }

    return {
      success: true,
      status: response.status,
      data: responseData
    };
  } catch (error) {
    console.error('Network error in API request:', error);
    return {
      success: false,
      message: error.message || 'Network error',
      isNetworkError: true
    };
  }
}

// Auth service with improved error handling and session management
export const authService = {
  /**
   * Login with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {object} Login result with success flag and user data or error
   */
  async login(email, password) {
    const result = await apiRequest('/auth/login', 'POST', { email, password });
    
    if (result.success && result.data.token) {
      sessionManager.initSession(result.data.token, result.data.user);
      return { success: true, user: result.data.user };
    }
    
    return {
      success: false,
      message: result.message || 'Login failed. Please check your credentials.',
      status: result.status
    };
  },

  /**
   * Google OAuth authentication
   * @param {string} credential - Google credential token
   * @returns {object} Authentication result with success flag
   */
  async googleAuth(credential) {
    const result = await apiRequest('/auth/google', 'POST', { credential });
    
    if (result.success && result.data.token) {
      sessionManager.initSession(result.data.token, result.data.user);
      return { success: true, user: result.data.user };
    }
    
    return {
      success: false,
      message: result.message || 'Google authentication failed',
      status: result.status
    };
  },

  /**
   * Verify MFA code
   * @param {string} code - MFA verification code
   * @returns {object} Verification result
   */
  async verifyMFA(code) {
    // First check if user is authenticated but not MFA verified
    if (!sessionManager.isAuthenticated()) {
      return {
        success: false,
        message: 'Not authenticated. Please login first.'
      };
    }

    const result = await apiRequest('/auth/verify-mfa', 'POST', { code });
    
    if (result.success) {
      // Update MFA status in session
      sessionManager.updateMFAStatus(true);
      return { success: true };
    }
    
    return {
      success: false,
      message: result.message || 'MFA verification failed',
      status: result.status
    };
  },

  /**
   * Refresh authentication token
   * @returns {object} Token refresh result
   */
  async refreshToken() {
    const result = await apiRequest('/auth/refresh-token', 'POST');
    
    if (result.success && result.data.token) {
      const session = sessionManager.getSession();
      if (session) {
        // Keep the same user data but update token and expiry
        sessionManager.initSession(result.data.token, session.user);
        return { success: true };
      }
    }
    
    return {
      success: false,
      message: result.message || 'Failed to refresh token',
      status: result.status
    };
  },

  /**
   * Logout the current user
   * @returns {object} Logout result
   */
  async logout() {
    try {
      // Attempt to notify server about logout
      await apiRequest('/auth/logout', 'POST');
    } catch (error) {
      console.warn('Failed to notify server about logout:', error);
    }
    
    // Clear local session regardless of server response
    sessionManager.clearSession();
    return { success: true };
  },

  /**
   * Check if user is authenticated
   * @returns {boolean} Authentication status
   */
  isAuthenticated() {
    return sessionManager.isAuthenticated();
  },
  
  /**
   * Check if MFA is verified
   * @returns {boolean} MFA verification status
   */
  isMFAVerified() {
    return sessionManager.isMFAVerified();
  },

  /**
   * Get current user data
   * @returns {object|null} User data or null if not authenticated
   */
  getCurrentUser() {
    const session = sessionManager.getSession();
    return session ? session.user : null;
  },

  /**
   * Check connection to backend
   * @returns {object} Connection status
   */
  async checkConnection() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });
      
      return {
        success: response.ok,
        status: response.status,
        cors: true,
        message: 'Connection established successfully'
      };
    } catch (error) {
      const isCorsError = error.message.includes('CORS') || 
                          error.message.includes('Cross-Origin');
      
      return {
        success: false,
        cors: !isCorsError,
        message: error.message,
        suggestion: isCorsError ? 
          'CORS issue detected. Check server configuration or update vite.config.js with proxy settings.' :
          'Network error. Check if the backend server is running.'
      };
    }
  }
};