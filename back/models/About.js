import db from '../config/database.js';

class About {
    // General Content
    static async getContent() {
        const [rows] = await db.execute('SELECT * FROM about_content WHERE id = 1');
        return rows[0] || null;
    }

    static async updateContent(data) {
        const fields = [];
        const values = [];
        const allowedFields = [
            'hero_title', 'hero_subtitle', 'story_title',
            'story_content_1', 'story_content_2',
            'stats_projects', 'stats_clients', 'stats_employees',
            'mission_text', 'vision_text'
        ];

        for (const field of allowedFields) {
            if (data[field] !== undefined) {
                fields.push(`${field} = ?`);
                values.push(data[field]);
            }
        }

        if (fields.length === 0) return true;

        await db.execute(
            `UPDATE about_content SET ${fields.join(', ')} WHERE id = 1`,
            values
        );
        return true;
    }

    // Values
    static async getValues() {
        const [rows] = await db.execute('SELECT * FROM about_values ORDER BY id ASC');
        return rows;
    }

    static async createValue(data) {
        const { icon, title, description } = data;
        const [result] = await db.execute(
            'INSERT INTO about_values (icon, title, description) VALUES (?, ?, ?)',
            [icon, title, description]
        );
        return result.insertId;
    }

    static async updateValue(id, data) {
        const { icon, title, description } = data;
        await db.execute(
            'UPDATE about_values SET icon = ?, title = ?, description = ? WHERE id = ?',
            [icon, title, description, id]
        );
        return true;
    }

    static async deleteValue(id) {
        await db.execute('DELETE FROM about_values WHERE id = ?', [id]);
        return true;
    }

    // Milestones
    static async getMilestones() {
        const [rows] = await db.execute('SELECT * FROM about_milestones ORDER BY year ASC');
        return rows;
    }

    static async createMilestone(data) {
        const { year, title, description } = data;
        const [result] = await db.execute(
            'INSERT INTO about_milestones (year, title, description) VALUES (?, ?, ?)',
            [year, title, description]
        );
        return result.insertId;
    }

    static async updateMilestone(id, data) {
        const { year, title, description } = data;
        await db.execute(
            'UPDATE about_milestones SET year = ?, title = ?, description = ? WHERE id = ?',
            [year, title, description, id]
        );
        return true;
    }

    static async deleteMilestone(id) {
        await db.execute('DELETE FROM about_milestones WHERE id = ?', [id]);
        return true;
    }

    // Comprehensive Fetch for Frontend
    static async getAll() {
        const content = await this.getContent();
        const values = await this.getValues();
        const milestones = await this.getMilestones();
        return { content, values, milestones };
    }
}

export default About;
