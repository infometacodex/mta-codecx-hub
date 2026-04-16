# MTA CodecX Backend API

Backend API for MTA CodecX project with MySQL database and authentication system.

## Features

- User authentication (register, login, dashboard)
- Portfolio management system
- Project categories and filtering
- Technology management
- RESTful API design

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/dashboard` - User dashboard (protected)
- `GET /api/auth/profile` - User profile (protected)

### Portfolio
- `GET /api/portfolio` - Get all projects (with pagination)
- `GET /api/portfolio/:id` - Get single project by ID
- `GET /api/portfolio/category/:category` - Get projects by category
- `GET /api/portfolio/categories/list` - Get all categories with counts
- `GET /api/portfolio/featured/list` - Get featured projects
- `POST /api/portfolio` - Create new project
- `PUT /api/portfolio/:id` - Update project
- `DELETE /api/portfolio/:id` - Delete project

## Database Schema

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email
- `password` - Hashed password
- `created_at`, `updated_at` - Timestamps

### Projects Table
- `id` - Primary key
- `title` - Project title
- `description` - Project description
- `category` - Project category
- `technologies` - JSON array of technologies
- `image_url` - Project image URL
- `details_url` - Project details URL
- `featured` - Featured project flag
- `status` - Project status (active, inactive, deleted)
- `created_at`, `updated_at` - Timestamps

### Project Images Table
- `id` - Primary key
- `project_id` - Foreign key to projects
- `image_url` - Image URL
- `alt_text` - Alt text for image
- `is_primary` - Primary image flag

### Project Technologies Table
- `id` - Primary key
- `project_id` - Foreign key to projects
- `technology_name` - Technology name
- `technology_category` - Technology category

## Sample Data

The database includes sample projects:
- نظام تحليل البيانات (Artificial Intelligence)
- تطبيق توصيل الطعام (Mobile Applications)
- منصة التجارة الإلكترونية (Web Applications)
- نظام إدارة المستشفيات (Management Systems)
- تطبيق تعليمي تفاعلي (Mobile Applications)
- محرك توصيات الذكاء الاصطناعي (Artificial Intelligence)
- نظام إدارة المشاريع (Management Systems)
- بوابة حكومية إلكترونية (Web Applications)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mta_db
DB_PORT=3306
JWT_SECRET=your_jwt_secret
PORT=3502
```

3. Import database schema:
```bash
mysql -u root -p < database/schema.sql
```

4. Start the server:
```bash
npm run dev
```

## API Usage Examples

### Get all projects
```bash
GET /api/portfolio?page=1&limit=12
```

### Get projects by category
```bash
GET /api/portfolio/category/Web%20Applications
```

### Get project details
```bash
GET /api/portfolio/1
```

### Get categories
```bash
GET /api/portfolio/categories/list
```

## Technology Stack

- Node.js with ES Modules
- Express.js
- MySQL with mysql2
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled
- Helmet for security
