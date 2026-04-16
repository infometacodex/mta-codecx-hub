import db from '../config/database.js';

class Job {
  static async create(jobData) {
    const {
      title,
      department,
      location,
      type = 'دوام كامل',
      experience,
      description,
      requirements,
      responsibilities,
      benefits,
      status = 'active'
    } = jobData;

    try {
      const [result] = await db.execute(
        `INSERT INTO jobs (
          title, department, location, type, experience,
          description, requirements, responsibilities, benefits, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          title,
          department,
          location,
          type,
          experience,
          description,
          requirements || null,
          responsibilities || null,
          benefits || null,
          status
        ]
      );
      return result.insertId;
    } catch (error) {
      throw new Error('Error creating job: ' + error.message);
    }
  }

  static async getAll(filters = {}) {
    try {
      let query = `
        SELECT id, title, department, location, type, experience,
               description, requirements, responsibilities, benefits,
               status, created_at, updated_at
        FROM jobs
        WHERE status != 'closed'
      `;

      const params = [];

      if (filters.department) {
        query += ' AND department = ?';
        params.push(filters.department);
      }

      if (filters.location) {
        query += ' AND location = ?';
        params.push(filters.location);
      }

      if (filters.type) {
        query += ' AND type = ?';
        params.push(filters.type);
      }

      query += ' ORDER BY created_at DESC';

      if (filters.limit) {
        query += ' LIMIT ?';
        params.push(parseInt(filters.limit));
      }

      const [rows] = await db.execute(query, params);
      return rows;
    } catch (error) {
      throw new Error('Error fetching jobs: ' + error.message);
    }
  }

  static async findById(id) {
    try {
      const [rows] = await db.execute(
        `SELECT id, title, department, location, type, experience,
                description, requirements, responsibilities, benefits,
                status, created_at, updated_at
         FROM jobs
         WHERE id = ? AND status != 'closed'`,
        [id]
      );

      if (rows.length === 0) return null;
      return rows[0];
    } catch (error) {
      throw new Error('Error fetching job by ID: ' + error.message);
    }
  }

  static async update(id, jobData) {
    const {
      title,
      department,
      location,
      type,
      experience,
      description,
      requirements,
      responsibilities,
      benefits,
      status
    } = jobData;

    try {
      const [result] = await db.execute(
        `UPDATE jobs
         SET title = ?, department = ?, location = ?, type = ?,
             experience = ?, description = ?, requirements = ?,
             responsibilities = ?, benefits = ?, status = ?
         WHERE id = ?`,
        [
          title,
          department,
          location,
          type,
          experience,
          description,
          requirements || null,
          responsibilities || null,
          benefits || null,
          status,
          id
        ]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error updating job: ' + error.message);
    }
  }

  static async delete(id) {
    try {
      const [result] = await db.execute(
        'UPDATE jobs SET status = ? WHERE id = ?',
        ['closed', id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error deleting job: ' + error.message);
    }
  }

  static async getDepartments() {
    try {
      const [rows] = await db.execute(
        `SELECT DISTINCT department, COUNT(*) as count
         FROM jobs
         WHERE status = 'active'
         GROUP BY department
         ORDER BY count DESC`
      );
      return rows;
    } catch (error) {
      throw new Error('Error fetching departments: ' + error.message);
    }
  }

  static async getLocations() {
    try {
      const [rows] = await db.execute(
        `SELECT DISTINCT location, COUNT(*) as count
         FROM jobs
         WHERE status = 'active'
         GROUP BY location
         ORDER BY count DESC`
      );
      return rows;
    } catch (error) {
      throw new Error('Error fetching locations: ' + error.message);
    }
  }
}

export default Job;
