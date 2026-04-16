import db from '../config/database.js';

function safeJsonParse(value, defaultValue) {
  if (value === null || value === undefined) return defaultValue;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return defaultValue;
  }
}

class Project {
  static async create(projectData) {
    const { 
      title, 
      description,
      content,
      category, 
      technologies, 
      image_url, 
      gallery,
      additional_links,
      username,
      password,
      details_url,
      featured = false,
      status = 'active',
      color = 'from-blue-500 to-cyan-500'
    } = projectData;
    
    try {
      const [result] = await db.execute(
        `INSERT INTO projects (
          title, description, content, category, technologies, 
          image_url, gallery, additional_links, username, password, details_url, featured, status, color
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          title, 
          description,
          content || null,
          category, 
          JSON.stringify(technologies), 
          image_url,
          gallery ? JSON.stringify(gallery) : null,
          additional_links ? JSON.stringify(additional_links) : null,
          username,
          password,
          details_url, 
          featured, 
          status,
          color
        ]
      );
      return result.insertId;
    } catch (error) {
      throw new Error('Error creating project: ' + error.message);
    }
  }

  static async getAll(limit = null, offset = 0) {
    try {
      let query = `
        SELECT id, title, description, content, category, technologies, 
               image_url, gallery, additional_links, details_url, featured, color, username, password, created_at
        FROM projects 
        WHERE status = 'active'
        ORDER BY featured DESC, created_at DESC
      `;
      
      if (limit && limit > 0) {
        query += ` LIMIT ${parseInt(limit)} OFFSET ${parseInt(offset)}`;
      }
      
      const [rows] = await db.execute(query);
      
      return rows.map(project => ({
        ...project,
        technologies: safeJsonParse(project.technologies, []),
        gallery: safeJsonParse(project.gallery, []),
        additional_links: safeJsonParse(project.additional_links, [])
      }));
    } catch (error) {
      throw new Error('Error fetching projects: ' + error.message);
    }
  }

  static async getByCategory(category, limit = null) {
    try {
      let query = `
        SELECT id, title, description, content, category, technologies, 
               image_url, gallery, additional_links, details_url, featured, color, username, password, created_at
        FROM projects 
        WHERE status = 'active' AND category = ?
        ORDER BY featured DESC, created_at DESC
      `;
      
      let params = [category];
      
      if (limit) {
        query += ' LIMIT ?';
        params.push(limit);
      }
      
      const [rows] = await db.execute(query, params);
      
      // Parse technologies, gallery, and additional_links from JSON
      return rows.map(project => ({
        ...project,
        technologies: safeJsonParse(project.technologies, []),
        gallery: safeJsonParse(project.gallery, []),
        additional_links: safeJsonParse(project.additional_links, [])
      }));
    } catch (error) {
      throw new Error('Error fetching projects by category: ' + error.message);
    }
  }

  static async findByCredentials(username, password) {
    try {
      const [rows] = await db.execute(
        `SELECT id, title, description, content, category, technologies, 
                image_url, gallery, additional_links, details_url, featured, color, created_at, show_password
         FROM projects 
         WHERE username = ? AND password = ? AND status = 'active'`,
        [username, password]
      );
      
      if (rows.length === 0) return null;
      
      const project = rows[0];
      project.technologies = safeJsonParse(project.technologies, []);
      project.gallery = safeJsonParse(project.gallery, []);
      project.additional_links = safeJsonParse(project.additional_links, []);
      
      return project;
    } catch (error) {
      throw new Error('Error finding project by credentials: ' + error.message);
    }
  }

  static async findById(id) {
    try {
      const [rows] = await db.execute(
        `SELECT id, title, description, content, category, technologies, 
                image_url, gallery, additional_links, username, password, details_url, featured, status, color, created_at, updated_at
         FROM projects 
         WHERE id = ? AND status = 'active'`,
        [id]
      );
      
      if (rows.length === 0) return null;
      
      const project = rows[0];
      project.technologies = safeJsonParse(project.technologies, []);
      project.gallery = safeJsonParse(project.gallery, []);
      project.additional_links = safeJsonParse(project.additional_links, []);
      
      return project;
    } catch (error) {
      throw new Error('Error fetching project by ID: ' + error.message);
    }
  }

  static async getCategories() {
    try {
      const [rows] = await db.execute(
        `SELECT DISTINCT category, COUNT(*) as count
         FROM projects 
         WHERE status = 'active'
         GROUP BY category
         ORDER BY count DESC`
      );
      
      return rows.map(row => ({
        name: row.category,
        count: row.count
      }));
    } catch (error) {
      throw new Error('Error fetching categories: ' + error.message);
    }
  }

  static async getFeatured(limit = 6) {
    try {
      const [rows] = await db.execute(
        `SELECT id, title, description, content, category, technologies, 
               image_url, gallery, additional_links, details_url, color, created_at
         FROM projects 
         WHERE status = 'active' AND featured = true
         ORDER BY created_at DESC
         LIMIT ?`,
        [limit]
      );
      
      return rows.map(project => ({
        ...project,
        technologies: safeJsonParse(project.technologies, []),
        gallery: safeJsonParse(project.gallery, []),
        additional_links: safeJsonParse(project.additional_links, [])
      }));
    } catch (error) {
      throw new Error('Error fetching featured projects: ' + error.message);
    }
  }

  static async update(id, projectData) {
    const { 
      title, 
      description,
      content,
      category, 
      technologies, 
      image_url, 
      gallery,
      additional_links,
      details_url,
      featured,
      status,
      color,
      username,
      password
    } = projectData;
    
    try {
      const [result] = await db.execute(
        `UPDATE projects 
         SET title = ?, description = ?, content = ?, category = ?, technologies = ?, 
             image_url = ?, gallery = ?, additional_links = ?, details_url = ?, featured = ?, status = ?, color = ?, username = ?, password = ?
         WHERE id = ?`,
        [
          title, 
          description,
          content || null,
          category, 
          JSON.stringify(technologies), 
          image_url,
          gallery ? JSON.stringify(gallery) : null,
          additional_links ? JSON.stringify(additional_links) : null,
          details_url, 
          featured, 
          status,
          color || 'from-blue-500 to-cyan-500',
          username || null,
          password || null,
          id
        ]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error updating project: ' + error.message);
    }
  }

  static async delete(id) {
    try {
      const [result] = await db.execute(
        'UPDATE projects SET status = ? WHERE id = ?',
        ['deleted', id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error deleting project: ' + error.message);
    }
  }
}

export default Project;
