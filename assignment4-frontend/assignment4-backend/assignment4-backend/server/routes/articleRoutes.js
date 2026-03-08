// src/routes/articleRoutes.js
import express from 'express';
const router = express.Router();

// Mock database for articles
let articles = [
  {
    id: '1',
    title: 'Getting Started with React',
    description: 'Learn the basics of React development',
    status: 'published',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Advanced Redux Patterns',
    description: 'Explore advanced state management techniques',
    status: 'draft',
    createdAt: new Date().toISOString()
  }
];

// GET all articles
router.get('/articles', async (req, res) => {
  try {
    res.json({
      success: true,
      articles: articles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET single article
router.get('/articles/:id', async (req, res) => {
  try {
    const article = articles.find(a => a.id === req.params.id);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }
    res.json({
      success: true,
      article
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// CREATE article
router.post('/articles', async (req, res) => {
  try {
    const { title, description, status } = req.body;
    
    // Validate input
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    const newArticle = {
      id: Date.now().toString(),
      title,
      description,
      status: status || 'draft',
      createdAt: new Date().toISOString()
    };

    articles.push(newArticle);

    res.status(201).json({
      success: true,
      article: newArticle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE article
router.put('/articles/:id', async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const articleIndex = articles.findIndex(a => a.id === req.params.id);

    if (articleIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Update article
    articles[articleIndex] = {
      ...articles[articleIndex],
      title: title || articles[articleIndex].title,
      description: description || articles[articleIndex].description,
      status: status || articles[articleIndex].status,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      article: articles[articleIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE article
router.delete('/articles/:id', async (req, res) => {
  try {
    const articleIndex = articles.findIndex(a => a.id === req.params.id);

    if (articleIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    articles = articles.filter(a => a.id !== req.params.id);

    res.json({
      success: true,
      message: 'Article deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET API stats
router.get('/stats', async (req, res) => {
  try {
    // For demo purposes, generate some random variations in the stats
    const randomVariation = (base, range) => base + (Math.random() * range - range/2);
    
    const stats = {
      apiCalls: Math.floor(randomVariation(142, 20)),
      successRate: Number(randomVariation(98.2, 1).toFixed(1)),
      responseTime: Math.floor(randomVariation(120, 30)),
      trends: {
        apiCalls: `+${Math.floor(randomVariation(12, 4))}%`,
        successRate: `+${Number(randomVariation(2.3, 0.5).toFixed(1))}%`,
        responseTime: `-${Math.floor(randomVariation(15, 5))}ms`
      }
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;