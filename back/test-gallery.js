import db from './config/database.js';

async function test() {
  try {
    const [rows] = await db.execute('SELECT id, title, gallery FROM projects LIMIT 3');
    console.log('Projects with gallery:');
    rows.forEach(project => {
      console.log(`Project ${project.id}: ${project.title}`);
      console.log('Gallery:', project.gallery);
      console.log('Gallery type:', typeof project.gallery);
      console.log('---');
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
  process.exit(0);
}

test();
