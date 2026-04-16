-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS mta_db;
USE mta_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  technologies JSON,
  image_url VARCHAR(500),
  details_url VARCHAR(500),
  color VARCHAR(100) DEFAULT 'from-blue-500 to-cyan-500',
  featured BOOLEAN DEFAULT FALSE,
  status ENUM('active', 'inactive', 'deleted') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_status (status),
  INDEX idx_featured (featured)
);

-- Create project_images table for multiple images per project
CREATE TABLE IF NOT EXISTS project_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(200),
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- Create project_technologies table for better technology management
CREATE TABLE IF NOT EXISTS project_technologies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NOT NULL,
  technology_name VARCHAR(50) NOT NULL,
  technology_category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  UNIQUE KEY unique_project_tech (project_id, technology_name)
);

-- Create tasks table (for future use)
CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- Insert sample projects with clear categories
INSERT INTO projects (title, description, category, technologies, image_url, details_url, featured) VALUES 
('نظام تحليل البيانات', 'نظام متقدم لتحليل البيانات باستخدام تقنيات الذكاء الاصطناعي وتعلم الآلة', 'Artificial Intelligence', 
'["Python", "TensorFlow", "Power BI", "Pandas", "NumPy"]', 
'/images/data-analysis.jpg', '/projects/data-analysis', TRUE),

('تطبيق توصيل الطعام', 'تطبيق موبايل حديث لتوصيل الطعام مع واجهة مستخدم سلسة وميزات تتبع مباشرة', 'Mobile Applications', 
'["React Native", "Firebase", "Maps API", "Node.js"]', 
'/images/food-delivery.jpg', '/projects/food-delivery', TRUE),

('منصة التجارة الإلكترونية', 'منصة تجارة إلكترونية متكاملة مع نظام دفع آمن وإدارة المخزون', 'Web Applications', 
'["React", "Node.js", "MongoDB", "Stripe API"]', 
'/images/ecommerce.jpg', '/projects/ecommerce', TRUE),

('نظام إدارة المستشفيات', 'نظام شامل لإدارة المستشفيات يشمل المرضى والأطباق والمواعيد', 'Management Systems', 
'["Angular", "Spring Boot", "MySQL", "Docker"]', 
'/images/hospital-management.jpg', '/projects/hospital-management', FALSE),

('تطبيق تعليمي تفاعلي', 'تطبيق موبايل للتعليم التفاعلي مع دروس فيديو واختبارات', 'Mobile Applications', 
'["Flutter", "Firebase", "YouTube API", "Dart"]', 
'/images/educational-app.jpg', '/projects/educational-app', FALSE),

('محرك توصيات الذكاء الاصطناعي', 'محرك ذكاء اصطناعي للتنبؤات والتوصيات بناءً على سلوك المستخدم', 'Artificial Intelligence', 
'["Python", "Scikit-learn", "TensorFlow", "Redis"]', 
'/images/ai-recommendation.jpg', '/projects/ai-recommendation', FALSE),

('نظام إدارة المشاريع', 'نظام متقدم لإدارة المشاريع مع تتبع المهام والتقارير', 'Management Systems', 
'["Vue.js", "Express.js", "PostgreSQL", "Socket.io"]', 
'/images/project-management.jpg', '/projects/project-management', TRUE),

('بوابة حكومية إلكترونية', 'بوابة حكومية متكاملة لتقديم الخدمات للمواطنين', 'Web Applications', 
'["React", "Next.js", "TypeScript", "PostgreSQL"]', 
'/images/government-portal.jpg', '/projects/government-portal', FALSE),

('تطبيق تواصل اجتماعي', 'تطبيق موبايل للتواصل الاجتماعي مع ميزات الدردشة ومشاركة المحتوى', 'Mobile Applications', 
'["React Native", "Socket.io", "MongoDB", "Redux"]', 
'/images/social-app.jpg', '/projects/social-app', FALSE),

('نظام ذكاء أعمال', 'نظام متكامل لذكاء الأعمال وتحليل البيانات المالية', 'Artificial Intelligence', 
'["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"]', 
'/images/business-intelligence.jpg', '/projects/business-intelligence', FALSE),

('منصة تعليم عبر الإنترنت', 'منصة تعليمية عبر الإنترنت مع فصول افتراضية ونظام اختبارات', 'Web Applications', 
'["Angular", "Node.js", "MySQL", "WebRTC"]', 
'/images/online-learning.jpg', '/projects/online-learning', FALSE),

('نظام إدارة الموارد البشرية', 'نظام متقدم لإدارة الموارد البشرية والموظفين', 'Management Systems', 
'["React", "Spring Boot", "PostgreSQL", "JWT"]', 
'/images/hr-management.jpg', '/projects/hr-management', FALSE);

-- Insert sample project images
INSERT INTO project_images (project_id, image_url, alt_text, is_primary) VALUES 
(1, '/images/data-analysis-1.jpg', 'واجهة نظام تحليل البيانات', TRUE),
(1, '/images/data-analysis-2.jpg', 'رسوم بيانية للتحليل', FALSE),
(2, '/images/food-delivery-1.jpg', 'واجهة تطبيق توصيل الطعام', TRUE),
(2, '/images/food-delivery-2.jpg', 'تتبع الطلب', FALSE),
(3, '/images/ecommerce-1.jpg', 'صفحة المنتجات', TRUE),
(3, '/images/ecommerce-2.jpg', 'سلة التسوق', FALSE),
(4, '/images/hospital-management-1.jpg', 'واجهة نظام المستشفيات', TRUE),
(4, '/images/hospital-management-2.jpg', 'صفحة المرضى', FALSE),
(5, '/images/educational-app-1.jpg', 'واجهة التطبيق التعليمي', TRUE),
(5, '/images/educational-app-2.jpg', 'صفحة الدروس', FALSE),
(6, '/images/ai-recommendation-1.jpg', 'واجهة محرك التوصيات', TRUE),
(6, '/images/ai-recommendation-2.jpg', 'لوحة التحكم', FALSE),
(7, '/images/project-management-1.jpg', 'لوحة المشاريع', TRUE),
(7, '/images/project-management-2.jpg', 'تفاصيل المشروع', FALSE),
(8, '/images/government-portal-1.jpg', 'الصفحة الرئيسية للبوابة', TRUE),
(8, '/images/government-portal-2.jpg', 'صفحة الخدمات', FALSE),
(9, '/images/social-app-1.jpg', 'واجهة التطبيق الاجتماعي', TRUE),
(9, '/images/social-app-2.jpg', 'صفحة الدردشة', FALSE),
(10, '/images/business-intelligence-1.jpg', 'لوحة الذكاء الأعمال', TRUE),
(10, '/images/business-intelligence-2.jpg', 'تقارير التحليل', FALSE),
(11, '/images/online-learning-1.jpg', 'صفحة المنصات التعليمية', TRUE),
(11, '/images/online-learning-2.jpg', 'الفصول الافتراضية', FALSE),
(12, '/images/hr-management-1.jpg', 'واجهة إدارة الموارد', TRUE),
(12, '/images/hr-management-2.jpg', 'صفحة الموظفين', FALSE);

-- Insert sample technologies
INSERT INTO project_technologies (project_id, technology_name, technology_category) VALUES 
(1, 'Python', 'Programming Language'),
(1, 'TensorFlow', 'AI/ML Framework'),
(1, 'Power BI', 'Visualization'),
(1, 'Pandas', 'Data Processing'),
(1, 'NumPy', 'Data Processing'),

(2, 'React Native', 'Mobile Framework'),
(2, 'Firebase', 'Backend'),
(2, 'Maps API', 'API'),
(2, 'Node.js', 'Runtime'),

(3, 'React', 'Frontend Framework'),
(3, 'Node.js', 'Runtime'),
(3, 'MongoDB', 'Database'),
(3, 'Stripe API', 'Payment'),

(4, 'Angular', 'Frontend Framework'),
(4, 'Spring Boot', 'Backend Framework'),
(4, 'MySQL', 'Database'),
(4, 'Docker', 'DevOps'),

(5, 'Flutter', 'Mobile Framework'),
(5, 'Firebase', 'Backend'),
(5, 'YouTube API', 'API'),
(5, 'Dart', 'Programming Language'),

(6, 'Python', 'Programming Language'),
(6, 'Scikit-learn', 'AI/ML Framework'),
(6, 'TensorFlow', 'AI/ML Framework'),
(6, 'Redis', 'Database'),

(7, 'Vue.js', 'Frontend Framework'),
(7, 'Express.js', 'Backend Framework'),
(7, 'PostgreSQL', 'Database'),
(7, 'Socket.io', 'Real-time'),

(8, 'React', 'Frontend Framework'),
(8, 'Next.js', 'Frontend Framework'),
(8, 'TypeScript', 'Programming Language'),
(8, 'PostgreSQL', 'Database'),

(9, 'React Native', 'Mobile Framework'),
(9, 'Socket.io', 'Real-time'),
(9, 'MongoDB', 'Database'),
(9, 'Redux', 'State Management'),

(10, 'Python', 'Programming Language'),
(10, 'Pandas', 'Data Processing'),
(10, 'NumPy', 'Data Processing'),
(10, 'Matplotlib', 'Visualization'),
(10, 'Scikit-learn', 'AI/ML Framework'),

(11, 'Angular', 'Frontend Framework'),
(11, 'Node.js', 'Runtime'),
(11, 'MySQL', 'Database'),
(11, 'WebRTC', 'Real-time'),

(12, 'React', 'Frontend Framework'),
(12, 'Spring Boot', 'Backend Framework'),
(12, 'PostgreSQL', 'Database'),
(12, 'JWT', 'Authentication');
