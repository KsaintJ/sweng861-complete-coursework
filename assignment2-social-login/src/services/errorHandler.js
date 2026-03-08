// Custom error types
export class AuthenticationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'AuthenticationError'
  }
}

export class MFAError extends Error {
  constructor(message) {
    super(message)
    this.name = 'MFAError'
  }
}

// Error handler service
const ErrorHandler = {
  handleError: (error) => {
    console.error('Error:', error)
    
    if (error instanceof AuthenticationError) {
      return {
        message: error.message,
        type: 'auth_error'
      }
    }
    
    if (error instanceof MFAError) {
      return {
        message: error.message,
        type: 'mfa_error'
      }
    }
    
    return {
      message: 'An unexpected error occurred. Please try again.',
      type: 'general_error'
    }
  }
}

export default ErrorHandler
