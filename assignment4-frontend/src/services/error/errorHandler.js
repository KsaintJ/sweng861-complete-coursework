// Centralized error types
export const ERROR_TYPES = {
    AUTH_FAILED: 'AUTH_FAILED',
    NETWORK_ERROR: 'NETWORK_ERROR',
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    MFA_ERROR: 'MFA_ERROR',
    SERVER_ERROR: 'SERVER_ERROR',
    GOOGLE_AUTH_ERROR: 'GOOGLE_AUTH_ERROR',
    API_ERROR: 'API_ERROR'
  };
  
  // User-friendly error messages
  const ERROR_MESSAGES = {
    [ERROR_TYPES.AUTH_FAILED]: 'Authentication failed. Please try again.',
    [ERROR_TYPES.NETWORK_ERROR]: 'Network error. Please check your connection.',
    [ERROR_TYPES.VALIDATION_ERROR]: 'Please check your input and try again.',
    [ERROR_TYPES.MFA_ERROR]: 'MFA verification failed. Please try again.',
    [ERROR_TYPES.SERVER_ERROR]: 'Server error. Please try again later.',
    [ERROR_TYPES.GOOGLE_AUTH_ERROR]: 'Google authentication failed. Please try again.',
    [ERROR_TYPES.API_ERROR]: 'Failed to complete the request. Please try again.'
  };
  
  export class AppError extends Error {
    constructor(type, message, originalError = null) {
      super(message || ERROR_MESSAGES[type]);
      this.type = type;
      this.timestamp = new Date().toISOString();
      this.originalError = originalError;
    }
  }
  
  export const handleError = (error, type = ERROR_TYPES.SERVER_ERROR) => {
    // If it's already an AppError, return it
    if (error instanceof AppError) {
      return error;
    }
  
    // Check for network errors
    if (!window.navigator.onLine) {
      return new AppError(ERROR_TYPES.NETWORK_ERROR);
    }
  
    // Create a new AppError
    return new AppError(
      type,
      error.message || ERROR_MESSAGES[type],
      error
    );
  };
  
  export const validateResponse = async (response) => {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new AppError(
        ERROR_TYPES.API_ERROR,
        errorData.message || `Request failed with status ${response.status}`
      );
    }
    return response;
  };
  
  // Helper for form validation errors
  export const createValidationError = (fieldErrors) => {
    return new AppError(
      ERROR_TYPES.VALIDATION_ERROR,
      'Validation failed',
      fieldErrors
    );
  };