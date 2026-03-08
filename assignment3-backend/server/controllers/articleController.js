import Article from '../models/Article.js';

const articleController = {
    // Create a new article
    create: async (req, res) => {
        try {
            const article = new Article(req.body);
            await article.save();
            res.status(201).json({ success: true, data: article });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    },

    // Get all articles
    getAll: async (req, res) => {
        try {
            const articles = await Article.find({}).sort({ publishedAt: -1 });
            res.json({ success: true, data: articles });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // Get one article by ID
    getOne: async (req, res) => {
        try {
            const article = await Article.findById(req.params.id);
            if (!article) {
                return res.status(404).json({ success: false, error: 'Article not found' });
            }
            res.json({ success: true, data: article });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // Update article
    update: async (req, res) => {
        try {
            const article = await Article.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true
            });
            if (!article) {
                return res.status(404).json({ success: false, error: 'Article not found' });
            }
            res.json({ success: true, data: article });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    },

    // Delete article
    delete: async (req, res) => {
        try {
            const article = await Article.findByIdAndDelete(req.params.id);
            if (!article) {
                return res.status(404).json({ success: false, error: 'Article not found' });
            }
            res.json({ success: true, data: {} });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    }
};

export default articleController;