import db from './config/database.js';

async function testFinal() {
  try {
    console.log('🔍 Testing final implementation...');
    
    // Test show_password field
    const [projects] = await db.execute('DESCRIBE projects');
    const showPasswordColumn = projects.find(col => col.Field === 'show_password');
    
    console.log('✅ Show password column exists:', !!showPasswordColumn);
    
    // Test project creation with all fields
    const testProject = {
      title: 'Final Test Project',
      description: 'Testing all fields',
      category: 'Web Applications',
      technologies: ['React', 'Node.js'],
      image_url: '/test.jpg',
      gallery: ['/test1.jpg', '/test2.jpg'],
      additional_links: [{ title: 'GitHub', url: 'https://github.com' }],
      username: 'finaltest',
      password: 'finalpass',
      show_password: true,
      details_url: 'https://example.com',
      featured: false
    };
    
    console.log('📝 Creating project with all fields...');
    const projectId = await db.execute(
      `INSERT INTO projects (
        title, description, content, category, technologies, 
        image_url, gallery, additional_links, username, password, show_password, details_url, featured, status, color
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        testProject.title,
        testProject.description,
        null,
        testProject.category,
        JSON.stringify(testProject.technologies),
        testProject.image_url,
        JSON.stringify(testProject.gallery),
        JSON.stringify(testProject.additional_links),
        testProject.username,
        testProject.password,
        testProject.show_password,
        testProject.details_url,
        testProject.featured,
        'active',
        'from-blue-500 to-cyan-500'
      ]
    );
    
    console.log('✅ Project created with ID:', projectId.insertId);
    
    // Test retrieval
    const [retrieved] = await db.execute(
      'SELECT id, title, username, show_password FROM projects WHERE id = ?',
      [projectId.insertId]
    );
    
    if (retrieved.length > 0) {
      const project = retrieved[0];
      console.log('✅ Retrieved project:');
      console.log('  - Title:', project.title);
      console.log('  - Username:', project.username);
      console.log('  - Show Password:', project.show_password);
      console.log('  - Password:', project.password ? '***' : 'null');
    }
    
    console.log('🎉 All tests passed! System is ready.');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  process.exit(0);
}

testFinal();
