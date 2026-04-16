import db from '../config/database.js';

class Service {
    static async getAll() {
        try {
            const [rows] = await db.execute('SELECT * FROM services ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            throw new Error('Error fetching services: ' + error.message);
        }
    }

    static async create(data) {
        try {
            const { title, description, icon, features, full_content } = data;
            const featuresJson = Array.isArray(features) ? JSON.stringify(features) : features;
            const [result] = await db.execute(
                'INSERT INTO services (title, description, icon, features, full_content) VALUES (?, ?, ?, ?, ?)',
                [title, description, icon || 'Globe', featuresJson, full_content]
            );
            return result.insertId;
        } catch (error) {
            throw new Error('Error creating service: ' + error.message);
        }
    }

    static async update(id, data) {
        try {
            const { title, description, icon, features, full_content } = data;
            const featuresJson = Array.isArray(features) ? JSON.stringify(features) : features;
            await db.execute(
                'UPDATE services SET title = ?, description = ?, icon = ?, features = ?, full_content = ? WHERE id = ?',
                [title, description, icon, featuresJson, full_content, id]
            );
            return true;
        } catch (error) {
            throw new Error('Error updating service: ' + error.message);
        }
    }

    static async delete(id) {
        try {
            await db.execute('DELETE FROM services WHERE id = ?', [id]);
            return true;
        } catch (error) {
            throw new Error('Error deleting service: ' + error.message);
        }
    }
}

export default Service;
