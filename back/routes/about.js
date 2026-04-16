import express from 'express';
import About from '../models/About.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Public: Get all about page data
router.get('/', async (req, res) => {
    try {
        const data = await About.getAll();
        res.json({ success: true, data });
    } catch (error) {
        console.error('Fetch About Data Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// Admin: Update general content
router.put('/content', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await About.updateContent(req.body);
        res.json({ success: true, message: 'About content updated' });
    } catch (error) {
        console.error('Update About Content Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// Values CRUD
router.post('/values', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        const id = await About.createValue(req.body);
        res.json({ success: true, message: 'Value added', data: { id, ...req.body } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.put('/values/:id', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await About.updateValue(req.params.id, req.body);
        res.json({ success: true, message: 'Value updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.delete('/values/:id', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await About.deleteValue(req.params.id);
        res.json({ success: true, message: 'Value deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Milestones CRUD
router.post('/milestones', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        const id = await About.createMilestone(req.body);
        res.json({ success: true, message: 'Milestone added', data: { id, ...req.body } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.put('/milestones/:id', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await About.updateMilestone(req.params.id, req.body);
        res.json({ success: true, message: 'Milestone updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.delete('/milestones/:id', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await About.deleteMilestone(req.params.id);
        res.json({ success: true, message: 'Milestone deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
