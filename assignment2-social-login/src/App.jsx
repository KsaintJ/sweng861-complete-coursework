import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login/Login'
import StandardLogin from './components/Login/StandardLogin'
import MFAVerification from './components/MFA/MFAVerification'
import AccountSummary from './components/Dashboard/AccountSummary'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/standard-login" element={<StandardLogin />} />
        <Route path="/mfa" element={<MFAVerification />} />
        <Route path="/account-summary" element={<AccountSummary />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
