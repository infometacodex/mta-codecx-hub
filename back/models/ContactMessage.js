import db from '../config/database.js';

class ContactMessage {
  static async create(messageData) {
    const { name, email, phone, subject, message } = messageData;
    
    try {
      const [result] = await db.execute(
        `INSERT INTO contact_messages (name, email, phone, subject, message)
         VALUES (?, ?, ?, ?, ?)`,
        [name, email, phone || null, subject, message]
      );
      return result.insertId;
    } catch (error) {
      throw new Error('Error creating contact message: ' + error.message);
    }
  }

  static async getAll(filters = {}) {
    try {
      let query = `
        SELECT id, name, email, phone, subject, message, status, created_at
        FROM contact_messages
        WHERE 1=1
      `;
      
      const params = [];
      
      if (filters.status) {
        query += ' AND status = ?';
        params.push(filters.status);
      }
      
      query += ' ORDER BY created_at DESC';
      
      if (filters.limit) {
        query += ' LIMIT ?';
        params.push(parseInt(filters.limit));
      }
      
      const [rows] = await db.execute(query, params);
      return rows;
    } catch (error) {
      throw new Error('Error fetching contact messages: ' + error.message);
    }
  }

  static async findById(id) {
    try {
      const [rows] = await db.execute(
        `SELECT id, name, email, phone, subject, message, status, created_at
         FROM contact_messages
         WHERE id = ?`,
        [id]
      );
      
      if (rows.length === 0) return null;
      return rows[0];
    } catch (error) {
      throw new Error('Error fetching contact message: ' + error.message);
    }
  }

  static async updateStatus(id, status) {
    try {
      const [result] = await db.execute(
        'UPDATE contact_messages SET status = ? WHERE id = ?',
        [status, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error updating contact message status: ' + error.message);
    }
  }

  static async delete(id) {
    try {
      const [result] = await db.execute(
        'DELETE FROM contact_messages WHERE id = ?',
        [id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error deleting contact message: ' + error.message);
    }
  }

  static async getStats() {
    try {
      const [rows] = await db.execute(
        `SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new_count,
          SUM(CASE WHEN status = 'read' THEN 1 ELSE 0 END) as read_count,
          SUM(CASE WHEN status = 'replied' THEN 1 ELSE 0 END) as replied_count
         FROM contact_messages`
      );
      return rows[0];
    } catch (error) {
      throw new Error('Error fetching contact message stats: ' + error.message);
    }
  }
}

export default ContactMessage;
