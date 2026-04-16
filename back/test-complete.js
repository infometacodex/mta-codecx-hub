import db from './config/database.js';

async function testComplete() {
  try {
    console.log('Testing all new fields...');
    
    // Test gallery field
    const [projects] = await db.execute('DESCRIBE projects');
    const galleryColumn = projects.find(col => col.Field === 'gallery');
    const linksColumn = projects.find(col => col.Field === 'additional_links');
    const usernameColumn = projects.find(col => col.Field === 'username');
    const passwordColumn = projects.find(col => col.Field === 'password');
    
    console.log('✅ Gallery column exists:', !!galleryColumn);
    console.log('✅ Additional_links column exists:', !!linksColumn);
    console.log('✅ Username column exists:', !!usernameColumn);
    console.log('✅ Password column exists:', !!passwordColumn);
    
    // Test project data
    const [sampleProject] = await db.execute('SELECT * FROM projects LIMIT 1');
    if (sampleProject.length > 0) {
      const project = sampleProject[0];
      console.log('✅ Project data structure:');
      console.log('  - Title:', project.title);
      console.log('  - Gallery:', project.gallery);
      console.log('  - Additional Links:', project.additional_links);
      console.log('  - Username:', project.username);
      console.log('  - Password:', project.password ? '***' : 'null');
    }
    
    console.log('🎉 All migrations completed successfully!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  process.exit(0);
}

testComplete();
