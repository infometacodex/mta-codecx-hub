import User from './models/User.js';
import db from './config/database.js';

const userData = {
    username: 'admin',
    email: 'admin@example.com',
    password: 'password123'
};

async function createTestUser() {
    try {
        const existingUser = await User.findByEmail(userData.email);
        if (existingUser) {
            console.log('User already exists');
            process.exit(0);
        }

        const userId = await User.create(userData);
        console.log(`✅ Test user created successfully with ID: ${userId}`);
        console.log(`📧 Email: ${userData.email}`);
        console.log(`🔑 Password: ${userData.password}`);
        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating user:', error.message);
        process.exit(1);
    }
}

createTestUser();
