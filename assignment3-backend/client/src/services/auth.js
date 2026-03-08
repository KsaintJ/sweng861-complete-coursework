const BASE_URL = 'http://localhost:5000/api'

export const authService = {
  // Standard login
  login: async (email, password) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })
      return await response.json()
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  // Verify MFA code
  verifyMFA: async (code, type) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/verify-mfa`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, type }),
      })
      return await response.json()
    } catch (error) {
      console.error('MFA verification error:', error)
      throw error
    }
  },

  // Social login methods will be added here
  googleLogin: async () => {
    window.location.href = `${BASE_URL}/auth/google`
  },

  appleLogin: async () => {
    window.location.href = `${BASE_URL}/auth/apple`
  },

  linkedinLogin: async () => {
    window.location.href = `${BASE_URL}/auth/linkedin`
  }
}

export default authService
