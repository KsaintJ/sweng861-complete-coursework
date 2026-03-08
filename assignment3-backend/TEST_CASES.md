# API Test Cases and Documentation

## Prerequisites
- Server running on port 5001
- MongoDB running
- Valid News API key in .env file

## News API Integration Tests

### 1. GET /api/news/test
**Purpose**: Test connection to News API
- Method: GET
- URL: `http://localhost:5001/api/news/test`
- Expected Response: 200 OK
{
    "success": true,
    "data": [array of news articles]
}

2. POST /api/news/save
Purpose: Save news articles to database

Method: POST
URL: http://localhost:5001/api/news/save
Expected Response: 200 OK
{
    "success": true,
    "message": "Articles saved successfully",
    "count": [number of saved articles]
}

CRUD Operation Tests

1. Create Article (POST /api/articles)
Purpose: Create a new article

Method: POST
URL: http://localhost:5001/api/articles
Body:
{
    "title": "Test Article",
    "description": "Test Description",
    "content": "Test Content",
    "url": "https://example.com/article",
    "publishedAt": "2025-02-02T12:00:00Z",
    "source": {
        "name": "Test Source"
    }
}
Expected Response: 201 Created

2. Get ALL Articles (GET /api/articles)
Purpose: Retrieve all articles

Method: GET
URL: http://localhost:5001/api/articles
Expected Response: 200 OK

3. Get Single Article (GET /api/articles/:id)
Purpose: Retrieve specific article

Method: GET
URL: http://localhost:5001/api/articles/:id
Expected Response: 200 OK

4. Update Article (PUT /api/articles/:id)
Purpose: Update an existing article

Method: PUT
URL: http://localhost:5001/api/articles/:id
Body: (fields to update)
Expected Response: 200 OK

5. Delete Article (DELETE /api/articles/:id)
Purpose: Delete an article

Method: DELETE
URL: http://localhost:5001/api/articles/:id
Expected Response: 200 OK

Error Cases

Invalid article data: 400 Bad Request
Article not found: 404 Not Found
Server error: 500 Internal Server Error