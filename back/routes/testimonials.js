import express from 'express';
import Testimonial from '../models/Testimonial.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Get all testimonials - Public
router.get('/', async (req, res) => {
    try {
        const data = await Testimonial.getAll();
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Admin routes
router.post('/', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        const id = await Testimonial.create(req.body);
        res.status(201).json({ success: true, message: 'Testimonial created', id });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.put('/:id', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await Testimonial.update(req.params.id, req.body);
        res.json({ success: true, message: 'Testimonial updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await Testimonial.delete(req.params.id);
        res.json({ success: true, message: 'Testimonial deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
