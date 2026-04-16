import express from 'express';
import Project from '../models/Project.js';

const router = express.Router();

// Get all projects with optional pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const category = req.query.category;
    const offset = (page - 1) * limit;
    
    let projects;
    if (category && category !== 'all') {
      projects = await Project.getByCategory(category, limit);
    } else {
      projects = await Project.getAll(limit, offset);
    }
    
    // Get total count for pagination
    const allProjects = await Project.getAll();
    const totalCount = allProjects.length;
    const totalPages = Math.ceil(totalCount / parseInt(limit));
    
    res.json({
      success: true,
      data: {
        projects,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalCount,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get project by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID'
      });
    }
    
    const project = await Project.findById(parseInt(id));
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get projects by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 12 } = req.query;
    
    if (!category) {
      return res.status(400).json({
        success: false,
        message: 'Category is required'
      });
    }
    
    const projects = await Project.getByCategory(category, parseInt(limit));
    
    res.json({
      success: true,
      data: {
        category,
        projects,
        count: projects.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all categories with counts
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Project.getCategories();
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get featured projects
router.get('/featured/list', async (req, res) => {
  try {
    const { limit = 6 } = req.query;
    const projects = await Project.getFeatured(parseInt(limit));
    
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Authenticate project access
router.post('/auth', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }
    
    const project = await Project.findByCredentials(username, password);
    
    if (!project) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }
    
    res.json({
      success: true,
      message: 'Authentication successful',
      data: project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create new project (protected route - would need auth middleware)
router.post('/', async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      technologies,
      image_url,
      gallery,
      additional_links,
      username,
      password,
      details_url,
      featured = false
    } = req.body;
    
    // Validation
    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, and category are required'
      });
    }
    
    if (!Array.isArray(technologies)) {
      return res.status(400).json({
        success: false,
        message: 'Technologies must be an array'
      });
    }
    
    const projectId = await Project.create({
      title,
      description,
      category,
      technologies,
      image_url,
      gallery,
      additional_links,
      username,
      password,
      details_url,
      featured
    });
    
    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: { id: projectId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update project (protected route)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const projectData = req.body;
    
    console.log('UPDATE request received for ID:', id);
    console.log('Project data received:', JSON.stringify(projectData, null, 2));
    console.log('Image URL in request:', projectData.image_url);
    
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID'
      });
    }
    
    const updated = await Project.update(parseInt(id), projectData);
    
    console.log('Update result:', updated);
    
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Project updated successfully'
    });
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete project (protected route)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID'
      });
    }
    
    const deleted = await Project.delete(parseInt(id));
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
