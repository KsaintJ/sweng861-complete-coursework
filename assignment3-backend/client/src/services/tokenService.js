const TokenService = {
  // Store token securely
  setToken: (token, type = 'access') => {
    try {
      const encodedToken = btoa(token)
      sessionStorage.setItem(`${type}_token`, encodedToken)
      return true
    } catch (error) {
      console.error('Error storing token:', error)
      return false
    }
  },

  // Get token
  getToken: (type = 'access') => {
    try {
      const encodedToken = sessionStorage.getItem(`${type}_token`)
      if (!encodedToken) return null
      return atob(encodedToken)
    } catch (error) {
      console.error('Error retrieving token:', error)
      return null
    }
  },

  // Remove token
  removeToken: (type = 'access') => {
    try {
      sessionStorage.removeItem(`${type}_token`)
      return true
    } catch (error) {
      console.error('Error removing token:', error)
      return false
    }
  },

  // Clear all tokens
  clearTokens: () => {
    try {
      sessionStorage.clear()
      return true
    } catch (error) {
      console.error('Error clearing tokens:', error)
      return false
    }
  }
}

export default TokenService
