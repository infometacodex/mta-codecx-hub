import db from './config/database.js';

async function testAPI() {
  try {
    console.log('🔍 Testing API data structure...');
    
    // Test the exact data structure that frontend sends
    const testData = {
      title: 'Test Project',
      description: 'Test Description',
      category: 'Web Applications',
      technologies: ['React', 'Node.js'],
      image_url: '/test.jpg',
      gallery: ['/test1.jpg', '/test2.jpg'],
      additional_links: [{ title: 'GitHub', url: 'https://github.com' }],
      username: 'testuser',
      password: 'testpass',
      show_password: false,
      details_url: 'https://example.com',
      featured: false,
      color: 'from-blue-500 to-cyan-500'
    };
    
    console.log('📝 Testing database insert with all fields...');
    
    // Check if show_password column exists
    const [columns] = await db.execute('DESCRIBE projects');
    const showPasswordColumn = columns.find(col => col.Field === 'show_password');
    
    console.log('✅ Show password column exists:', !!showPasswordColumn);
    if (!showPasswordColumn) {
      console.log('❌ Need to run migration for show_password column');
      return;
    }
    
    // Test insert without show_password first
    const [result] = await db.execute(
      `INSERT INTO projects (
        title, description, content, category, technologies, 
        image_url, gallery, additional_links, username, password, details_url, featured, status, color
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        testData.title,
        testData.description,
        null,
        testData.category,
        JSON.stringify(testData.technologies),
        testData.image_url,
        JSON.stringify(testData.gallery),
        JSON.stringify(testData.additional_links),
        testData.username,
        testData.password,
        testData.details_url,
        testData.featured,
        'active',
        testData.color
      ]
    );
    
    console.log('✅ Insert successful without show_password:', result.insertId);
    
    // Clean up
    await db.execute('DELETE FROM projects WHERE id = ?', [result.insertId]);
    
    console.log('✅ Test completed successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Stack:', error.stack);
  }
  process.exit(0);
}

testAPI();
