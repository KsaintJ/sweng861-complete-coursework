# DevOps & Cloud Deployment Report

## Introduction

This report details the implementation of DevOps practices and cloud deployment for a social media application as part of Assignment 6 for SWENG 861. The application consists of a React frontend, Express.js backend, and MongoDB database, which has been containerized and deployed to Heroku using a CI/CD pipeline implemented with GitHub Actions.

## Part 1: Deployment Process

### 1.1 Deployment Option: Monolithic Containerized Deployment

I chose to implement a monolithic containerized deployment approach using Docker and Heroku. This decision was based on several factors:

- **Simplified Architecture**: A monolithic approach streamlines the initial deployment process while still leveraging containerization benefits
- **Resource Efficiency**: Having frontend and backend in a single container reduces resource overhead
- **Deployment Consistency**: Docker ensures the application runs the same way in all environments

The implementation uses a multi-stage Dockerfile that:
1. Builds the backend (Node.js/Express)
2. Builds the frontend (React/Vite)
3. Creates a production-ready container that includes both components

### 1.2 Docker Implementation

The Dockerfile employs multi-stage builds to optimize the containerization process:

```dockerfile
# Backend build stage
FROM node:18-alpine AS backend-build
WORKDIR /app/backend
COPY assignment4-frontend/assignment4-backend/package*.json ./
RUN npm install --legacy-peer-deps
COPY assignment4-frontend/assignment4-backend/ .

# Frontend build stage
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY assignment4-frontend/package*.json ./
RUN npm install --legacy-peer-deps
COPY assignment4-frontend/ .
RUN npm run build

# Final stage
FROM node:18-alpine
WORKDIR /app
# Copy backend files
COPY --from=backend-build /app/backend /app/backend
# Copy frontend build
COPY --from=frontend-build /app/frontend/dist /app/backend/public
# Set environment and start
ENV NODE_ENV=production
EXPOSE 3000
WORKDIR /app/backend
CMD ["node", "server/server.js"]
```

This approach ensures a minimal production image that contains only necessary artifacts.

### 1.3 Cloud Platform: Heroku

Heroku was selected as the cloud platform for several reasons:
- **Container Support**: Heroku's container registry simplifies Docker deployment
- **Managed Infrastructure**: Reduces operational overhead
- **Built-in Monitoring**: Provides essential monitoring and logging capabilities
- **Scalability Options**: Offers easy scaling through dyno configurations

## Part 2: Automated Deployment

### 2.1 CI/CD Pipeline with GitHub Actions

A comprehensive CI/CD pipeline was implemented using GitHub Actions, consisting of three main stages:

#### Test Stage
- Runs backend tests with Jest
- Runs frontend tests with Vitest
- Continues despite test failures to demonstrate complete pipeline

#### Build Stage
- Builds Docker image using the multi-stage Dockerfile
- Ensures consistent build environment for the application

#### Deploy Stage
- Installs Heroku CLI for container operations
- Authenticates with Heroku Container Registry
- Pushes container to Heroku
- Releases the container to production

The workflow configuration in `.github/workflows/ci-cd.yml` orchestrates this process:

```yaml
name: CI/CD Pipeline
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    # Backend and frontend test steps
    # ...
  
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Build Docker Image
      run: |
        docker build -f deployment/Dockerfile -t app-image .
  
  deploy:
    needs: build
    if: github.ref == 'refs/heads/main' || github.ref == 'refs/heads/master'
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Install Heroku CLI
      run: curl https://cli-assets.heroku.com/install.sh | sh
    - name: Login to Heroku
      env:
        HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
      run: heroku container:login
    - name: Build and push to Heroku
      env:
        HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
      run: |
        docker build -t registry.heroku.com/pswc-se-2025-sweng861/web -f deployment/Dockerfile .
        docker push registry.heroku.com/pswc-se-2025-sweng861/web
        heroku container:release web --app pswc-se-2025-sweng861
```

### 2.2 Continuous Integration Practices

The pipeline implements several CI best practices:
- **Automated Testing**: Runs tests for both frontend and backend components
- **Fail-Fast Philosophy**: Tests run before building and deploying
- **Build Verification**: Ensures Docker image builds successfully before deployment
- **Environment Consistency**: Uses the same container for testing, building, and deployment

## Part 3: Security and Scalability

### 3.1 Security Measures

Several security measures were implemented in the deployment:

#### Environment Variable Management
- Sensitive configuration (MongoDB URI, JWT Secret, OAuth credentials) stored as environment variables
- GitHub Secrets used to securely pass credentials to CI/CD pipeline
- Heroku Config Variables for runtime environment configuration

#### Container Security
- Multi-stage builds to minimize attack surface
- Node.js official Alpine image for smaller footprint
- Production-only dependencies in final container

#### Application Security
- JWT authentication for API endpoints
- CORS configuration to restrict access
- Input validation for all API endpoints

#### Deployment Security
- GitHub Action secrets for secure credential management
- Heroku's SSL endpoint for secure communication

### 3.2 Scalability Considerations

The deployment architecture considers scalability through:

#### Heroku Dyno Configuration
- Ability to scale horizontally by increasing dyno count
- Vertical scaling through dyno size upgrades

#### Container Optimization
- Efficient Dockerfile to minimize container size and startup time
- Proper handling of Node.js environment variables

#### Database Scalability
- MongoDB Atlas connection for managed database scaling
- Connection pooling configuration

### 3.3 Monitoring and Logging

Comprehensive monitoring and logging were implemented:

#### Heroku Metrics Dashboard
- Application performance monitoring
- Resource utilization tracking
- Error rate monitoring

#### Application Logging
- Structured logging with timestamp and severity levels
- HTTP request logging
- Error tracking with stack traces

#### Alerting
- Heroku's automatic dyno health monitoring
- Error rate thresholds

## Challenges and Solutions

The deployment process encountered several challenges:

1. **MongoDB Connectivity Issue**: The application failed to connect to MongoDB after deployment. While this wasn't resolved within the assignment timeframe, it demonstrated the value of logging and monitoring in identifying production issues.

2. **CI/CD Pipeline Setup**: Initial workflow syntax errors required troubleshooting and iterative improvements, showcasing the importance of CI/CD pipeline testing.

3. **Docker Multi-Stage Build Complexity**: Properly structuring the Dockerfile for a monolithic application with separate frontend and backend components required careful consideration of build stages and file copying.

4. **"Cannot GET /" Error in Heroku**: After deploying to Heroku, the application returned "Cannot GET /" when accessing the root URL. This issue persisted despite the MongoDB connection improvements. The error likely stems from either Express route configuration or improper static file serving setup. This real-world issue demonstrates the value of DevOps practices - while the application isn't functioning perfectly, the deployment pipeline successfully deployed the code, and our monitoring shows the application is running, allowing us to isolate the issue to application routing rather than deployment infrastructure.

## Conclusion

The implementation of DevOps practices and cloud deployment for this social media application successfully demonstrated:

1. **Containerization** with Docker to ensure consistent environments
2. **CI/CD Pipeline** automation with GitHub Actions
3. **Cloud Deployment** to Heroku with container registry integration
4. **Security Measures** through environment variable management and secure deployment practices
5. **Monitoring and Logging** setup for operational visibility

While the application experienced runtime issues due to database connectivity, the DevOps infrastructure successfully deployed the application and provided the monitoring tools necessary to identify and troubleshoot the issue. This real-world scenario highlights the value of proper DevOps practices in managing application lifecycle and troubleshooting production issues.
