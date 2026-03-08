import { handleError, validateResponse, ERROR_TYPES } from '../error/errorHandler';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const createHeaders = () => {
  const headers = new Headers({
    'Content-Type': 'application/json',
  });

  const session = localStorage.getItem('session');
  if (session) {
    try {
      const sessionData = JSON.parse(session);
      
      // Add additional checks
      if (sessionData.token) {
        headers.append('Authorization', `Bearer ${sessionData.token}`);
      }
    } catch (err) {
      console.error('Error parsing session:', err);
    }
  }

  return headers;
};

const handleResponse = async (response) => {
  if (!response.ok) {
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Server response was not JSON");
  }
  return response.json();
};

const apiClient = {
  async get(endpoint) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return await handleResponse(response);
    } catch (err) {
      throw handleError(err, ERROR_TYPES.API_ERROR);
    }
  },
  
  async post(endpoint, data) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: createHeaders(),
        body: JSON.stringify(data),
      });
      return await handleResponse(response);
    } catch (err) {
      throw handleError(err, ERROR_TYPES.API_ERROR);
    }
  },
  
  // Add other methods (put, delete) similarly
async delete(endpoint) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'DELETE',
        headers: createHeaders(),
      });
      return await handleResponse(response);
    } catch (err) {
      throw handleError(err, ERROR_TYPES.API_ERROR);
    }
  }

};

export default apiClient;