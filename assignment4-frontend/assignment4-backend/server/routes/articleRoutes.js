import express from 'express';

const router = express.Router();

// Simple endpoint to get articles
router.get('/', (req, res) => {
  res.status(200).json({ 
    success: true,
    articles: [
      { id: 1, title: 'Test Article 1', content: 'This is test content' },
      { id: 2, title: 'Test Article 2', content: 'This is more test content' }
    ]
  });
});

export default router;