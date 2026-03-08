# Social Login Implementation

A modern web application implementing social media authentication with MFA verification.

## Features
- Multiple authentication methods:
  - Standard Login with MFA
  - Google OAuth Integration with MFA verification
  - Apple Sign-In (placeholder)
  - LinkedIn Sign-In (placeholder)
- Multi-Factor Authentication (MFA)
- Adaptive theme (automatically matches system preferences)
- Secure token handling
- Error management

## Technologies Used
- React + Vite for frontend development
- React Router for navigation and protected routes
- Tailwind CSS for responsive and adaptive styling
- Google OAuth 2.0 for authentication
- Session Storage for secure token management

## Setup Instructions
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install

3. Configure environment variables:
   - Copy .env.example to .env
   - Add your Google OAuth credentials

npm run dev

Security Features

OAuth 2.0 implementation
Multi-Factor Authentication
Secure token storage using sessionStorage
Error handling with user feedback
Loading states for better UX
Input validation and sanitization

Testing

Test credentials in TEST_CASES.md
Screenshots available in /screenshots

Project Structure
src/
  ├── components/
  │   ├── Login/
  │   ├── MFA/
  │   └── Dashboard/
  ├── services/
  └── utils/