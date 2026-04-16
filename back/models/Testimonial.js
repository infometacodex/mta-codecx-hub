import db from '../config/database.js';

class Testimonial {
    static async getAll() {
        try {
            const [rows] = await db.execute('SELECT * FROM testimonials ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            throw new Error('Error fetching testimonials: ' + error.message);
        }
    }

    static async create(data) {
        try {
            const { name, role, content, rating } = data;
            const [result] = await db.execute(
                'INSERT INTO testimonials (name, role, content, rating) VALUES (?, ?, ?, ?)',
                [name, role, content, rating || 5]
            );
            return result.insertId;
        } catch (error) {
            throw new Error('Error creating testimonial: ' + error.message);
        }
    }

    static async update(id, data) {
        try {
            const { name, role, content, rating } = data;
            await db.execute(
                'UPDATE testimonials SET name = ?, role = ?, content = ?, rating = ? WHERE id = ?',
                [name, role, content, rating, id]
            );
            return true;
        } catch (error) {
            throw new Error('Error updating testimonial: ' + error.message);
        }
    }

    static async delete(id) {
        try {
            await db.execute('DELETE FROM testimonials WHERE id = ?', [id]);
            return true;
        } catch (error) {
            throw new Error('Error deleting testimonial: ' + error.message);
        }
    }
}

export default Testimonial;
