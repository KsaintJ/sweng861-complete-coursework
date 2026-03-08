// src/services/security/sessionManager.js
const SESSION_DURATION = 30 * 60 * 1000; // 30 minutes
const MFA_TIMEOUT = 5 * 60 * 1000; // 5 minutes

class SessionManager {
  initSession(token, user) {
    const session = {
      token,
      user,
      sessionExpiry: Date.now() + SESSION_DURATION,
      mfaExpiry: Date.now() + MFA_TIMEOUT,
      mfaVerified: false
    };

    localStorage.setItem('session', JSON.stringify(session));
    console.log('Session initialized:', session);
    return session;
  }

  getSession() {
    const sessionStr = localStorage.getItem('session');
    if (!sessionStr) return null;

    try {
      const session = JSON.parse(sessionStr);
      
      // Check if session is expired
      if (Date.now() >= session.sessionExpiry) {
        console.log('Session expired');
        this.clearSession();
        return null;
      }
      
      // Check if MFA is expired but don't clear session
      if (session.mfaVerified && Date.now() >= session.mfaExpiry) {
        console.log('MFA verification expired');
        session.mfaVerified = false;
        localStorage.setItem('session', JSON.stringify(session));
      }
      
      return session;
    } catch (error) {
      console.error('Error parsing session:', error);
      this.clearSession();
      return null;
    }
  }

  updateMFAStatus(verified = true) {
    const session = this.getSession();
    if (!session) {
      console.error('Cannot update MFA status: No session found');
      return false;
    }

    session.mfaVerified = verified;
    if (verified) {
      session.mfaExpiry = Date.now() + MFA_TIMEOUT;
    } else {
      session.mfaExpiry = null;
    }
    
    localStorage.setItem('session', JSON.stringify(session));
    console.log('MFA status updated:', verified);
    return true;
  }

  clearSession() {
    localStorage.removeItem('session');
    console.log('Session cleared');
  }
  
  // Helper methods for easier checking
  isAuthenticated() {
    const session = this.getSession();
    return !!session;
  }
  
  isMFAVerified() {
    const session = this.getSession();
    return session && session.mfaVerified;
  }
}

export const sessionManager = new SessionManager();