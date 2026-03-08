import apiClient from './apiClients';

// Auth endpoints
export const authApi = {
  // Standard login
  standardLogin: (credentials) => apiClient.post('/auth/login', credentials),
  
  // Google OAuth
  googleLogin: (credentials) => apiClient.post('/auth/google', credentials),
  
  // MFA
  generateMFA: (token) => apiClient.post('/auth/generate-mfa', { token }),
  verifyMFA: (code, token) => apiClient.post('/auth/verify-mfa', { code, token }),
  validateSession: () => apiClient.get('/auth/validate-session')
};

// API endpoints for articles
export const articlesApi = {
  getAll: () => apiClient.get('/articles'),
  getById: (id) => apiClient.get(`/articles/${id}`),
  create: (data) => apiClient.post('/articles', data),
  update: (id, data) => apiClient.put(`/articles/${id}`, data),
  delete: (id) => apiClient.delete(`/articles/${id}`)
};