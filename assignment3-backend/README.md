# Backend Development Assignment

## Project Overview
This project implements a backend service that integrates with the News API and provides CRUD operations for articles.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- News API
- Express Validator for data validation
- CORS for cross-origin support

## Setup and Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
3. Create `.env` file with required environment variables:
PORT=5001
MONGODB_URI=mongodb://localhost:27017/assignment3_db
NEWS_API_KEY=your_api_key

4. Start the server:
```bash
npm run dev

API Endpoints
News API Integration

GET /api/news/test - Test News API connection
POST /api/news/save - Save articles from News API to database

CRUD Operations

GET /api/articles - Get all articles
POST /api/articles - Create new article
GET /api/articles/:id - Get specific article
PUT /api/articles/:id - Update article
DELETE /api/articles/:id - Delete article

Project Structure
assignment3-backend/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── articleController.js
│   ├── middleware/
│   │   ├── validateArticle.js
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Article.js
│   ├── routes/
│   │   └── articleRoutes.js
│   ├── services/
│   │   └── newsService.js
│   └── docs/
│       └── swagger.json
├── .env
└── server.js

Features Implemented

1. Third-party API Integration

News API integration for fetching articles
Data validation before saving


2. CRUD Operations

Create: Add new articles
Read: Retrieve articles
Update: Modify existing articles
Delete: Remove articles


3. Error Handling

Global error handler
Validation error handling
API error responses


4. Data Validation

Input validation for article creation
Data sanitization