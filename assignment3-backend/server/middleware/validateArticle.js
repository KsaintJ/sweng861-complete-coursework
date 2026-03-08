import { body, validationResult } from 'express-validator';

export const validateArticle = [
    // Validate required fields
    body('title').notEmpty().trim().withMessage('Title is required'),
    body('url').notEmpty().isURL().withMessage('Valid URL is required'),
    body('publishedAt').notEmpty().isISO8601().withMessage('Valid date is required'),

    // Optional fields validation
    body('description').optional().trim(),
    body('content').optional().trim(),
    body('author').optional().trim(),
    body('source.name').optional().trim(),
    body('source.id').optional().trim(),

    // Middleware to check validation results
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }
        next();
    }
];