import { describe, it, expect, vi, beforeEach } from 'vitest';
import apiClient from '../apiClients';

// Mock the error handler
vi.mock('../../error/errorHandler', () => ({
  handleError: vi.fn((error) => error),
  ERROR_TYPES: {
    API_ERROR: 'API_ERROR'
  }
}));

describe('API Client', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    global.Headers = vi.fn(() => ({
      append: vi.fn(),
      get: vi.fn().mockReturnValue('application/json')
    }));
    localStorage.clear();
  });

  it('sends requests with correct headers', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({
        'content-type': 'application/json'
      }),
      json: () => Promise.resolve({ data: 'test' })
    });

    await apiClient.get('/test');

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/test'),
      expect.objectContaining({
        method: 'GET'
      })
    );
  });

  it('handles error responses', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      headers: new Headers({
        'content-type': 'application/json'
      }),
      json: () => Promise.resolve({ message: 'Unauthorized' })
    });

    await expect(apiClient.get('/test')).rejects.toThrow();
  });
});