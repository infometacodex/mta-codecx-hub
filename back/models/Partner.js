import db from '../config/database.js';

class Partner {
    static async getAll() {
        try {
            const [rows] = await db.execute('SELECT * FROM partners ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            console.error('Partner.getAll Model Error:', error);
            throw new Error('Error fetching partners: ' + error.message);
        }
    }

    static async create(data) {
        try {
            const { name, logo_url } = data;
            const [result] = await db.execute(
                'INSERT INTO partners (name, logo_url) VALUES (?, ?)',
                [name, logo_url || '']
            );
            return result.insertId;
        } catch (error) {
            console.error('Partner.create Model Error:', error);
            throw new Error('Error creating partner: ' + error.message);
        }
    }

    static async update(id, data) {
        try {
            const { name, logo_url } = data;
            console.log('Partner.update Model - ID:', id, 'Data:', data);
            await db.execute(
                'UPDATE partners SET name = ?, logo_url = ? WHERE id = ?',
                [name, logo_url, id]
            );
            return true;
        } catch (error) {
            console.error('Partner.update Model Error:', error);
            throw new Error('Error updating partner: ' + error.message);
        }
    }

    static async delete(id) {
        try {
            await db.execute('DELETE FROM partners WHERE id = ?', [id]);
            return true;
        } catch (error) {
            console.error('Partner.delete Model Error:', error);
            throw new Error('Error deleting partner: ' + error.message);
        }
    }
}

export default Partner;
