# Frontend Development Assignment 4

## Overview
A modern web application implementing secure authentication and API integration, featuring comprehensive error handling and thorough testing coverage.

## Features

### Authentication
- Standard Email/Password Login
- Google OAuth Integration
- Multi-Factor Authentication (MFA)
- Session Management

### Error Handling
- Client-Side Validation
- Network Error Detection
- Authentication Error Management
- User-Friendly Error Messages

### Security
- Protected Routes
- Secure Session Management
- Input Validation
- Safe Error Messaging

## Technology Stack
- React + Vite
- Redux Toolkit
- Tailwind CSS
- Vitest + React Testing Library
- Google OAuth

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Backend server (Assignment 3)
- Google OAuth credentials

### Installation
```bash
# Clone repository
git clone [repository-url]
cd assignment4-frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Start development
npm run dev
```

### Testing
```bash
# Run tests
npm test
```

## Documentation
- [Implementation Details](./DOCUMENTATION.md)
- [Screenshots](./docs/screenshots/)

## Project Structure
```
src/
├── components/      # React components
├── services/        # API and utilities
├── store/          # Redux state
└── tests/          # Test files
```

## Test Coverage
- 18 Tests Passing
- 8 Test Files
- Areas Covered:
  - Components
  - Authentication
  - Error Handling
  - API Integration

## Author
Kender Saint Juste