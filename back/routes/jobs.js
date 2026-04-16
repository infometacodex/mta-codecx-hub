import express from 'express';
import Job from '../models/Job.js';

const router = express.Router();

// Get all jobs with optional filters
router.get('/', async (req, res) => {
  try {
    const { department, location, type, limit } = req.query;
    const filters = {};

    if (department) filters.department = department;
    if (location) filters.location = location;
    if (type) filters.type = type;
    if (limit) filters.limit = parseInt(limit);

    const jobs = await Job.getAll(filters);

    res.json({
      success: true,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get job by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID'
      });
    }

    const job = await Job.findById(parseInt(id));

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all departments
router.get('/filters/departments', async (req, res) => {
  try {
    const departments = await Job.getDepartments();

    res.json({
      success: true,
      data: departments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all locations
router.get('/filters/locations', async (req, res) => {
  try {
    const locations = await Job.getLocations();

    res.json({
      success: true,
      data: locations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create new job
router.post('/', async (req, res) => {
  try {
    const {
      title,
      department,
      location,
      type,
      experience,
      description,
      requirements,
      responsibilities,
      benefits
    } = req.body;

    // Validation
    if (!title || !department || !location || !experience || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title, department, location, experience, and description are required'
      });
    }

    const jobId = await Job.create({
      title,
      department,
      location,
      type,
      experience,
      description,
      requirements,
      responsibilities,
      benefits
    });

    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      data: { id: jobId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update job
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const jobData = req.body;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID'
      });
    }

    const updated = await Job.update(parseInt(id), jobData);

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.json({
      success: true,
      message: 'Job updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete job
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID'
      });
    }

    const deleted = await Job.delete(parseInt(id));

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
