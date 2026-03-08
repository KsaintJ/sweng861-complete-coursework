import express from 'express';
import articleController from '../controllers/articleController.js';
import { validateArticle } from '../middleware/validateArticle.js';

const router = express.Router();

// CRUD Routes with validation
router.post('/', validateArticle, articleController.create);
router.get('/', articleController.getAll);
router.get('/:id', articleController.getOne);
router.put('/:id', validateArticle, articleController.update);
router.delete('/:id', articleController.delete);

export default router;