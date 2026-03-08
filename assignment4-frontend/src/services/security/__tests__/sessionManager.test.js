import { describe, it, expect, beforeEach } from 'vitest';
import { sessionManager } from '../sessionManager';

describe('SessionManager', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initializes a session correctly', () => {
    const token = 'test-token';
    const user = { id: 1, name: 'Test User' };
    
    const session = sessionManager.initSession(token, user);
    
    expect(session.token).toBe(token);
    expect(session.user).toEqual(user);
    expect(session.mfaVerified).toBe(false);
  });

  it('manages MFA status correctly', () => {
    const session = sessionManager.initSession('token', { id: 1 });
    expect(session.mfaVerified).toBe(false);
    
    sessionManager.updateMFAStatus(true);
    const updatedSession = sessionManager.getSession();
    expect(updatedSession.mfaVerified).toBe(true);
  });

  it('clears session properly', () => {
    sessionManager.initSession('token', { id: 1 });
    sessionManager.clearSession();
    expect(sessionManager.getSession()).toBeNull();
  });
});