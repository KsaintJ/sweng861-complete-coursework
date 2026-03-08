# Frontend Development - Assignment 4

## 1. Project Overview

### Introduction
This project implements a modern web application featuring social media login integration and secure API functionality. Built as part of SWENG 861, it demonstrates comprehensive error handling, secure authentication, and robust testing.

### Key Features
- Multiple Authentication Methods
  - Standard Email/Password Login
  - Google OAuth Integration
  - Multi-Factor Authentication (MFA)
- Comprehensive Error Handling
  - Input Validation
  - Network Error Detection
  - Authentication Error Management
- Security Implementation
  - Protected Routes
  - Session Management
  - Secure Error Messaging

## 2. Technical Implementation

### Technology Stack
- Frontend Framework: React with Vite
- State Management: Redux Toolkit
- Styling: Tailwind CSS
- Testing: Vitest & React Testing Library
- Authentication: Custom + Google OAuth

### Component Architecture
```
src/
├── components/
│   ├── Login/
│   │   ├── StandardLogin.jsx
│   │   ├── GoogleAuthButton.jsx
│   │   └── index.jsx
│   ├── MFA/
│   └── common/
└── services/
    ├── api/
    ├── security/
    └── validation/
```

## 3. Authentication Flow

### Standard Login
1. Email/Password Validation
2. Server Authentication
3. MFA Verification
4. Protected Route Access

### Google OAuth
1. Google Sign-in Integration
2. Token Verification
3. MFA Implementation
4. Session Management

## 4. Error Handling Implementation

### Client-Side Validation
- Email Format Verification
- Password Requirements
- Empty Field Detection
- Real-time Error Feedback

### Network Error Management
- Server Connectivity Checks
- Offline Detection
- Timeout Handling
- User-Friendly Messages

### Authentication Errors
- Invalid Credentials
- MFA Verification
- Session Expiration
- Access Control

## 5. Testing Coverage

### Test Statistics
- Total Test Files: 8
- Total Tests: 18
- All Tests Passing
- Key Areas Covered:
  - Components
  - Authentication
  - Error Handling
  - API Integration

### Testing Approach
1. Unit Testing
   - Individual Components
   - Service Functions
   - Utility Methods

2. Integration Testing
   - Authentication Flow
   - API Interactions
   - Error Scenarios

## 6. Visual Documentation

### Authentication Flow
![Login Page](./docs/screenshots/auth-flow/1-login-page.png)
*Main login interface with authentication options*

![Standard Login](./docs/screenshots/auth-flow/2-standard-login.png)
*Email/password login form*

![Google OAuth](./docs/screenshots/auth-flow/3-google-oauth.png)
*Google authentication integration*

### Error Handling
![Invalid Credentials](./docs/screenshots/error-handling/invalid-credentials.png)
*Error display for invalid login attempts*

![Network Error](./docs/screenshots/error-handling/network-error.png)
*Network connectivity error handling*

![Validation Error](./docs/screenshots/error-handling/email-validation.png)
*Input validation error display*

### Feature Implementation
![Protected Route](./docs/screenshots/features/protected-route.png)
*Protected route access control*

![API Integration](./docs/screenshots/features/api-integration.png)
*API interaction interface*

## 7. Setup and Installation

### Prerequisites
- Node.js v16+
- npm or yarn
- Backend server (from Assignment 3)

### Installation Steps
```bash
# Clone repository
git clone [repository-url]

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Start development server
npm run dev
```

## 8. Testing

### Running Tests
```bash
# Run all tests
npm test

# Generate coverage report
npm test -- --coverage
```

## 9. Future Improvements
- Enhanced Error Tracking
- Accessibility Improvements
- Internationalization Support
- Real-time Updates