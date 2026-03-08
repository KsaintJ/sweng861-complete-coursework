import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Google OAuth authentication endpoint
router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body;
    
    if (!credential) {
      return res.status(400).json({
        success: false,
        message: 'Missing credential from Google'
      });
    }

    // For testing, just return a success response
    // In production, you would verify the token with Google
    return res.status(200).json({
      success: true,
      token: 'test-token-12345',
      user: {
        id: '12345',
        email: 'test@example.com',
        name: 'Test User'
      }
    });
  } catch (error) {
    console.error('Google auth error:', error);
    return res.status(500).json({
      success: false,
      message: 'Authentication failed: ' + error.message
    });
  }
});

// Standard login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // For testing - just check if credentials match test account
    if (email === 'test@example.com' && password === 'TestPassword123!') {
      return res.status(200).json({
        success: true,
        token: 'test-token-12345',
        user: {
          id: '12345',
          email: 'test@example.com',
          name: 'Test User'
        }
      });
    }
    
    return res.status(401).json({
      success: false,
      hasMessage: true,
      message: 'Invalid email or password'
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Authentication failed: ' + error.message
    });
  }
});

export default router;