import express from 'express';
import Project from '../models/Project.js';

const router = express.Router();

// Middleware to check if user is admin (simplified for now)
const adminAuth = (req, res, next) => {
  // For now, we'll use a simple check. In production, use proper auth middleware
  const { email } = req.body;
  if (email === 'admin@mta.com') {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: 'Access denied. Admin access required.'
    });
  }
};

// Get all categories for admin
router.get('/categories', adminAuth, async (req, res) => {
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

// Create new category
router.post('/categories', adminAuth, async (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required'
      });
    }
    
    // For now, we'll add a project with this category to create it
    // In a real system, you'd have a separate categories table
    const tempProject = {
      title: `مشروع جديد في قسم ${name}`,
      description: description || `مشروع تم إنشاؤه في قسم ${name}`,
      category: name,
      technologies: ['React', 'Node.js'],
      image_url: '/images/placeholder.jpg',
      details_url: `/projects/category/${name}`,
      featured: false
    };
    
    const projectId = await Project.create(tempProject);
    
    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: { id: projectId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update category
router.put('/categories/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required'
      });
    }
    
    // Get projects in this category and update them
    const projects = await Project.getByCategory(id);
    
    for (const project of projects) {
      await Project.update(project.id, {
        ...project,
        category: name
      });
    }
    
    res.json({
      success: true,
      message: 'Category updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete category
router.delete('/categories/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get projects in this category and mark them as deleted
    const projects = await Project.getByCategory(id);
    
    for (const project of projects) {
      await Project.delete(project.id);
    }
    
    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all projects for admin
router.get('/projects', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, category, search } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    
    let projects;
    if (category && category !== 'all') {
      projects = await Project.getByCategory(category, parseInt(limit));
    } else {
      projects = await Project.getAll(parseInt(limit), offset);
    }
    
    // Filter by search term if provided
    if (search) {
      projects = projects.filter(project => 
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    res.json({
      success: true,
      data: {
        projects,
        pagination: {
          currentPage: parseInt(page),
          limit: parseInt(limit),
          total: projects.length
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

// Create new project
router.post('/projects', adminAuth, async (req, res) => {
  try {
    const projectData = req.body;
    const projectId = await Project.create(projectData);
    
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

// Update project
router.put('/projects/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const projectData = req.body;
    const updated = await Project.update(parseInt(id), projectData);
    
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
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete project
router.delete('/projects/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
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

// Get dashboard stats
router.get('/dashboard/stats', adminAuth, async (req, res) => {
  try {
    const categories = await Project.getCategories();
    const allProjects = await Project.getAll();
    const featuredProjects = await Project.getFeatured();
    
    const stats = {
      totalProjects: allProjects.length,
      totalCategories: categories.length,
      featuredProjects: featuredProjects.length,
      projectsByCategory: categories.reduce((acc, cat) => {
        acc[cat.name] = cat.count;
        return acc;
      }, {})
    };
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all users (for admin)
router.get('/users', adminAuth, async (req, res) => {
  try {
    // This would need a User model, for now returning mock data
    const users = [
      {
        id: 1,
        username: 'admin',
        email: 'admin@mta.com',
        created_at: new Date().toISOString()
      },
      {
        id: 2,
        username: 'user1',
        email: 'user1@example.com',
        created_at: new Date().toISOString()
      }
    ];
    
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all testimonials (for admin)
router.get('/testimonials', adminAuth, async (req, res) => {
  try {
    // Mock testimonials data
    const testimonials = [
      {
        id: 1,
        client_name: 'شركة النجاح',
        project: 'تطبيق الموبايل',
        rating: 5,
        comment: 'خدمة ممتازة وتنفيذ سريع',
        date: new Date().toISOString()
      },
      {
        id: 2,
        client_name: 'شركة التقنية',
        project: 'نظام إدارة',
        rating: 4,
        comment: 'عمل احترافي وجودة عالية',
        date: new Date().toISOString()
      }
    ];
    
    res.json({
      success: true,
      data: testimonials
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create new testimonial
router.post('/testimonials', adminAuth, async (req, res) => {
  try {
    const { client_name, project, rating, comment } = req.body;
    
    if (!client_name || !project || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }
    
    // In a real system, you'd save to database
    const newTestimonial = {
      id: Date.now(),
      client_name,
      project,
      rating: parseInt(rating),
      comment,
      date: new Date().toISOString()
    };
    
    res.status(201).json({
      success: true,
      message: 'Testimonial created successfully',
      data: newTestimonial
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all services (for admin)
router.get('/services', adminAuth, async (req, res) => {
  try {
    // Mock services data
    const services = [
      {
        id: 1,
        title: 'تطوير المواقع',
        description: 'تطوير مواقع ويب حديثة وتفاعلية',
        icon: '🌐',
        featured: true
      },
      {
        id: 2,
        title: 'تطبيقات الموبايل',
        description: 'تطوير تطبيقات موبايل أندرويد و iOS',
        icon: '📱',
        featured: true
      },
      {
        id: 3,
        title: 'أنظمة إدارة',
        description: 'أنظمة إدارة متكاملة للشركات',
        icon: '⚙️',
        featured: false
      },
      {
        id: 4,
        title: 'الذكاء الاصطناعي',
        description: 'حلول ذكاء اصطناعي مخصصة',
        icon: '🤖',
        featured: false
      }
    ];
    
    res.json({
      success: true,
      data: services
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create new service
router.post('/services', adminAuth, async (req, res) => {
  try {
    const { title, description, icon, featured } = req.body;
    
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }
    
    // In a real system, you'd save to database
    const newService = {
      id: Date.now(),
      title,
      description,
      icon: icon || '🔧',
      featured: featured || false
    };
    
    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      data: newService
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all partners (for admin)
router.get('/partners', adminAuth, async (req, res) => {
  try {
    // Mock partners data
    const partners = [
      {
        id: 1,
        name: 'شريك التقنية',
        logo: '/images/partners/tech-partner.jpg',
        website: 'https://example.com',
        description: 'شريك تقني رائد في السوق'
      },
      {
        id: 2,
        name: 'شريك الأعمال',
        logo: '/images/partners/business-partner.jpg',
        website: 'https://example.com',
        description: 'متخصص في حلول الأعمال'
      }
    ];
    
    res.json({
      success: true,
      data: partners
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create new partner
router.post('/partners', adminAuth, async (req, res) => {
  try {
    const { name, logo, website, description } = req.body;
    
    if (!name || !website) {
      return res.status(400).json({
        success: false,
        message: 'Name and website are required'
      });
    }
    
    // In a real system, you'd save to database
    const newPartner = {
      id: Date.now(),
      name,
      logo: logo || '/images/partners/default.jpg',
      website,
      description: description || ''
    };
    
    res.status(201).json({
      success: true,
      message: 'Partner created successfully',
      data: newPartner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get site settings (for admin)
router.get('/settings', adminAuth, async (req, res) => {
  try {
    // Mock settings data
    const settings = {
      site_name: 'MTA Codecx',
      site_description: 'شركة رائدة في تطوير البرمجيات',
      contact_email: 'info@mta-codecx.com',
      contact_phone: '+966 50 123 4567',
      social_media: {
        facebook: 'https://facebook.com/mta-codecx',
        twitter: 'https://twitter.com/mta-codecx',
        linkedin: 'https://linkedin.com/company/mta-codecx',
        instagram: 'https://instagram.com/mta-codecx'
      },
      seo: {
        meta_title: 'MTA Codecx - تطوير البرمجيات',
        meta_description: 'MTA Codecx شركة متخصصة في تطوير البرمجيات وتطبيقات الويب والموبايل',
        meta_keywords: 'تطوير, برمجيات, تطبيقات, ويب, موبايل, ذكاء اصطناعي'
      }
    };
    
    res.json({
      success: true,
      data: settings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update site settings
router.put('/settings', adminAuth, async (req, res) => {
  try {
    const settingsData = req.body;
    
    // In a real system, you'd save to database
    res.json({
      success: true,
      message: 'Settings updated successfully',
      data: settingsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get about page content (for admin)
router.get('/about', adminAuth, async (req, res) => {
  try {
    // Mock about data
    const about = {
      company_name: 'MTA Codecx',
      company_description: 'MTA Codecx هي شركة رائدة في مجال تطوير البرمجيات والحلول التقنية. تأسست في عام 2020 ومنذ ذلك ونحن نقدم حلولاً مبتكرة تلبي احتياجات عملائنا المتنوعة.',
      company_vision: 'أن نكون الشريك التقني الموثوق للشركات في المنطقة ونقدم حلولاً تتميز بالجودة والابتكار.',
      company_mission: 'تقديم خدمات برمجيات وحلول تقنية عالية الجودة تساعد عملائنا على تحقيق أهدافهم التجارية.',
      company_values: [
        'الجودة في كل شيء نفعله',
        'الابتكار والحلول المبتكرة',
        'الشراكة الناجحة مع العملاء',
        'النمو المستمر والتعلم'
      ],
      team: [
        {
          name: 'أحمد محمد',
          position: 'المدير التنفيذي',
          bio: 'خبير في تطوير الحلول التقنية مع أكثر من 10 سنوات خبرة'
        },
        {
          name: 'محمد علي',
          position: 'قائد فريق التطوير',
          bio: 'متخصص في تطوير تطبيقات الويب والموبايل'
        },
        {
          name: 'فاطمة أحمد',
          position: 'مصممة واجهات المستخدم',
          bio: 'خبيرة في تصميم واجهات المستخدم وتجربة المستخدم'
        }
      ],
      achievements: [
        {
          year: 2023,
          title: 'أفضل شركة برمجيات',
          description: 'حصلنا على جائزة أفضل شركة برمجيات في المنطقة'
        },
        {
          year: 2022,
          title: '100 مشروع مكتمل',
          description: 'تجاوزنا إنجاز أكثر من 100 مشروع ناجح'
        }
      ]
    };
    
    res.json({
      success: true,
      data: about
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update about page content
router.put('/about', adminAuth, async (req, res) => {
  try {
    const aboutData = req.body;
    
    // In a real system, you'd save to database
    res.json({
      success: true,
      message: 'About page updated successfully',
      data: aboutData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
