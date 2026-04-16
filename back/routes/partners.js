import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import Partner from '../models/Partner.js';
import authMiddleware from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Multer configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Ensure the path is absolute
        const dest = path.resolve(__dirname, '../uploads/partners');
        console.log('Multer Destination:', dest);
        cb(null, dest);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'partner-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|gif|svg|webp/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error("Error: File upload only supports images!"));
    }
});

// Get all partners - Public
router.get('/', async (req, res) => {
    try {
        const data = await Partner.getAll();
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Admin routes
router.post('/', authMiddleware, upload.single('logo'), async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });

        const { name } = req.body;
        const logo_url = req.file ? `/uploads/partners/${req.file.filename}` : '';

        const id = await Partner.create({ name, logo_url });
        res.status(201).json({ success: true, message: 'Partner created', id });
    } catch (error) {
        console.error('Create Partner Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

router.put('/:id', authMiddleware, upload.single('logo'), async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });

        console.log('--- Partner Update Debug ---');
        console.log('ID Params:', req.params.id);
        console.log('Body:', req.body);
        console.log('File:', req.file);

        const { name } = req.body;
        let logo_url = req.body.logo_url;

        if (req.file) {
            logo_url = `/uploads/partners/${req.file.filename}`;
        }

        if (!name) {
            return res.status(400).json({ success: false, message: 'Name is required' });
        }

        await Partner.update(req.params.id, { name, logo_url });
        res.json({ success: true, message: 'Partner updated' });
    } catch (error) {
        console.error('Update Partner Route Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Forbidden' });
        await Partner.delete(req.params.id);
        res.json({ success: true, message: 'Partner deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
