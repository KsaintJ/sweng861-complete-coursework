import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import LoadingSpinner from '../common/LoadingSpinner'
import MFAService from '../../services/mfaService'
import ErrorHandler, { MFAError } from '../../services/errorHandler'
import TokenService from '../../services/tokenService'

const MFAVerification = () => {
  const [verificationCode, setVerificationCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { type = 'google', email = '', token = '' } = location.state || {}

  useEffect(() => {
    // Store the authentication token
    if (token) {
      TokenService.setToken(token)
    }
  }, [token])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!verificationCode) {
        throw new MFAError('Please enter a verification code')
      }

      const result = await MFAService.verifyCode(verificationCode, type)
      
      if (result.success) {
        // Store MFA verification token if provided
        if (result.token) {
          TokenService.setToken(result.token, 'mfa')
        }
        navigate('/account-summary')
      }
    } catch (error) {
      const handledError = ErrorHandler.handleError(error)
      setError(handledError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8 bg-gray-800 rounded-lg shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Two-Factor Authentication
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            {`Enter the verification code sent to ${email || 'your email'}`}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="verification-code" className="sr-only">
              Verification Code
            </label>
            <input
              id="verification-code"
              name="code"
              type="text"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-600 placeholder-gray-500 text-white bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white focus:border-white sm:text-sm"
              placeholder="Enter verification code"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              disabled={loading}
            />
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <LoadingSpinner size="small" /> : 'Verify'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MFAVerification
