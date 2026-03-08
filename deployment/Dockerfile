# Backend Dockerfile
FROM node:18-alpine AS backend-build
WORKDIR /app/backend
COPY assignment4-frontend/assignment4-backend/package*.json ./
RUN npm install --legacy-peer-deps
COPY assignment4-frontend/assignment4-backend/ .

# Frontend Dockerfile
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
COPY --from=backend-build /app/backend ./backend
WORKDIR /app/backend
RUN npm install --only=production --legacy-peer-deps

# Copy frontend build
COPY --from=frontend-build /app/frontend/dist ./frontend/dist

# Expose port and set environment
EXPOSE 3000
ENV NODE_ENV=production

# Start command
CMD ["node", "server/server.js"]
