// src/store/slices/authSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { sessionManager } from '../../services/security/sessionManager';

// Initialize state from session if it exists
const session = sessionManager.getSession();
const initialState = {
  isAuthenticated: !!session,
  token: session?.token || null,
  user: session?.user || null,
  mfaVerified: session?.mfaVerified || false,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.loading = false;
      state.error = null;
      // Start with MFA not verified
      state.mfaVerified = false;
    },
    loginFailure: (state, action) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.mfaVerified = false;
      state.loading = false;
      state.error = action.payload;
    },
    verifyMfa: (state) => {
      state.mfaVerified = true;
      console.log('MFA verified in Redux state');
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.mfaVerified = false;
      state.loading = false;
      state.error = null;
    },
    clearAuthErrors: (state) => {
      state.error = null;
    },
    restoreAuthState: (state) => {
      const session = sessionManager.getSession();
      if (session) {
        state.isAuthenticated = true;
        state.token = session.token;
        state.user = session.user;
        state.mfaVerified = session.mfaVerified;
      } else {
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
        state.mfaVerified = false;
      }
      state.loading = false;
      console.log('Auth state restored:', {
        isAuthenticated: state.isAuthenticated,
        mfaVerified: state.mfaVerified
      });
    }
  }
});

export const { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  verifyMfa, 
  logout, 
  clearAuthErrors,
  restoreAuthState
} = authSlice.actions;

// Thunk to initialize auth state
export const initAuth = () => (dispatch) => {
  dispatch(restoreAuthState());
};

export default authSlice.reducer;