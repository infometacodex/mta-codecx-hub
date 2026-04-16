import express from 'express';
import User from '../models/User.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// All user management routes are protected
router.use(authMiddleware);

// Get all users
router.get('/', async (req, res) => {
    try {
        const users = await User.getAll();
        res.json({
            success: true,
            users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Create user
router.post('/', async (req, res) => {
    try {
        const { username, email, password, role, status } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username, email, and password are required'
            });
        }

        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'A user with this email already exists'
            });
        }

        const userId = await User.create({ username, email, password, role, status });
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            userId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update user
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        await User.update(id, updateData);
        res.json({
            success: true,
            message: 'User updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Delete user
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await User.delete(id);
        res.json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Toggle status
router.patch('/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        const newStatus = user.status === 'active' ? 'inactive' : 'active';

        await User.update(id, { status: newStatus });
        res.json({
            success: true,
            message: `User ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`,
            status: newStatus
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
