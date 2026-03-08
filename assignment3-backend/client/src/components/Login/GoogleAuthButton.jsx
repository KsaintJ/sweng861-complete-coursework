import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FcGoogle } from 'react-icons/fc'

const GoogleAuthButton = () => {
  const navigate = useNavigate()

  useEffect(() => {
    // Load Google Identity Services
    const loadGoogleScript = () => {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }
    loadGoogleScript()
  }, [])

  const handleGoogleSignIn = () => {
    // Initialize Google Sign In
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      scope: 'email profile',
      callback: (response) => {
        if (response.access_token) {
          console.log('Google sign-in successful:', response)
          navigate('/mfa', { 
            state: { 
              type: 'google',
              token: response.access_token
            } 
          })
        }
      },
    })

    client.requestAccessToken()
  }

  return (
    <button
      onClick={handleGoogleSignIn}
      className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-600 rounded-md shadow-sm text-sm font-medium text-white bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
    >
      <FcGoogle className="h-5 w-5" />
      <span>Sign in with Google</span>
    </button>
  )
}

export default GoogleAuthButton
