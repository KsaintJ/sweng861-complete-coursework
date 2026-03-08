import { describe, it, expect, vi, beforeEach } from 'vitest';
import apiClient from '../apiClients';

describe('Login API Integration', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    localStorage.clear();
  });

  it('handles standard login request', async () => {
    const mockResponse = {
      token: 'test-token',
      user: { id: 1, email: 'test@example.com' }
    };

    global.fetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({
        'content-type': 'application/json'
      }),
      json: () => Promise.resolve(mockResponse)
    });

    const response = await apiClient.post('/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });

    expect(response).toEqual(mockResponse);
  });

  it('handles Google OAuth authentication', async () => {
    const mockGoogleResponse = {
      token: 'google-token',
      user: { id: 1, email: 'test@gmail.com' }
    };

    global.fetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({
        'content-type': 'application/json'
      }),
      json: () => Promise.resolve(mockGoogleResponse)
    });

    const response = await apiClient.post('/auth/google', {
      token: 'google-credential'
    });

    expect(response).toEqual(mockGoogleResponse);
  });
});