import db from './config/database.js';

async function addContentColumn() {
  try {
    await db.execute(`
      ALTER TABLE projects 
      ADD COLUMN IF NOT EXISTS content LONGTEXT DEFAULT NULL AFTER description
    `);
    console.log('✅ Content column added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addContentColumn();
