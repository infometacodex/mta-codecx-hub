import db from './config/database.js';

// Test categories endpoint
async function testCategories() {
  try {
    console.log('Testing categories...');
    
    // Test the exact query from getCategories method
    const [rows] = await db.execute(
      `SELECT DISTINCT category, COUNT(*) as count
       FROM projects 
       WHERE status = 'active'
       GROUP BY category
       ORDER BY count DESC`
    );
    
    console.log('Categories found:', rows);
    
    // Test all projects
    const [allProjects] = await db.execute('SELECT category FROM projects WHERE status = "active"');
    console.log('All project categories:', allProjects);
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    process.exit();
  }
}

testCategories();
