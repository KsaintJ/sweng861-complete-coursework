import { GOOGLE_CONFIG } from '../config/google'

class GoogleAuthService {
  async initialize() {
    return new Promise((resolve) => {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.onload = () => resolve()
      document.body.appendChild(script)
    })
  }

  async signIn() {
    try {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CONFIG.client_id,
        scope: 'email profile',
        callback: (response) => {
          if (response.error) {
            throw new Error(response.error)
          }
          return response
        },
      })

      return new Promise((resolve) => {
        client.requestAccessToken()
      })
    } catch (error) {
      console.error('Error during Google sign in:', error)
      throw error
    }
  }
}

export default new GoogleAuthService()
