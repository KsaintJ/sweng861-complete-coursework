import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaApple, FaLinkedin } from 'react-icons/fa'
import GoogleAuthButton from './GoogleAuthButton'

const Login = () => {
  const navigate = useNavigate()

  const handleStandardLogin = () => {
    navigate('/standard-login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8 bg-gray-800 rounded-lg shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">Sign in</h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Choose your login method
          </p>
        </div>
        <div className="mt-8 space-y-4">
          <button
            onClick={handleStandardLogin}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            Standard Login
          </button>

          <GoogleAuthButton />

          <button
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-600 rounded-md shadow-sm text-sm font-medium text-white bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            <FaApple className="h-5 w-5" />
            <span>Sign in with Apple</span>
          </button>

          <button
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-600 rounded-md shadow-sm text-sm font-medium text-white bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            <FaLinkedin className="h-5 w-5 text-blue-500" />
            <span>Sign in with LinkedIn</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
