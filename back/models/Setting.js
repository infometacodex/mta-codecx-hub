import db from '../config/database.js';

class Setting {
    static async get() {
        try {
            const [rows] = await db.execute('SELECT * FROM settings WHERE id = 1');
            return rows[0] || null;
        } catch (error) {
            throw new Error('Error fetching settings: ' + error.message);
        }
    }

    static async update(data) {
        const fields = [];
        const values = [];

        const allowedFields = [
            'site_name', 'footer_description_ar', 'address_ar',
            'phone', 'email', 'facebook_url', 'twitter_url',
            'linkedin_url', 'instagram_url'
        ];

        for (const field of allowedFields) {
            if (data[field] !== undefined) {
                fields.push(`${field} = ?`);
                values.push(data[field]);
            }
        }

        if (fields.length === 0) return true;

        try {
            await db.execute(
                `UPDATE settings SET ${fields.join(', ')} WHERE id = 1`,
                values
            );
            return true;
        } catch (error) {
            throw new Error('Error updating settings: ' + error.message);
        }
    }
}

export default Setting;
