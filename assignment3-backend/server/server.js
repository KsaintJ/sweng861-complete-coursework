// Imports
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import newsService from './services/newsService.js';
import articleRoutes from './routes/articleRoutes.js';
import errorHandler from './middleware/errorHandler.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// Config
dotenv.config();
const app = express();
const port = process.env.PORT || 5001;

// Rate limiting configuration
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
        success: false,
        error: 'Too many requests from this IP, please try again after 15 minutes'
    }
});

// Security middleware (should only appear once)
app.use(helmet());
app.use(limiter);

// Parsing middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/articles', articleRoutes);

// Basic test route
app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend is working!' });
});

// News API routes
app.get('/api/news/test', async (req, res) => {
    try {
        const articles = await newsService.getTopHeadlines();
        res.json({ success: true, data: articles });
    } catch (error) {
        console.error('Error in news test route:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch news'
        });
    }
});

app.post('/api/news/save', async (req, res) => {
    try {
        const articles = await newsService.getTopHeadlines();
        const savedArticles = await newsService.saveArticlesToDB(articles);
        res.json({
            success: true,
            message: 'Articles saved successfully',
            count: savedArticles.length
        });
    } catch (error) {
        console.error('Error in save articles route:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to save articles'
        });
    }
});

// Error handler middleware
app.use(errorHandler);

// Connect to database and start server
connectDB();
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});