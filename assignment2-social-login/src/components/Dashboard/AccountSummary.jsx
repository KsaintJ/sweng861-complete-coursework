import React from 'react'
import { useNavigate } from 'react-router-dom'

const AccountSummary = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    // TODO: Implement logout logic
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <nav className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-white text-xl font-bold">Account Summary</h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-gray-700 border-dashed rounded-lg h-96 p-4">
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-4">Welcome to Your Dashboard</h2>
              <p className="text-gray-300">
                You have successfully logged in and completed MFA verification.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AccountSummary
