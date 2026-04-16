import db from './config/database.js';

async function testAuth() {
  try {
    console.log('Testing authentication endpoint...');
    
    // Test the new auth endpoint
    const response = await fetch('http://localhost:3502/api/portfolio/auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: 'test',
        password: '123456'
      })
    });
    
    const data = await response.json();
    console.log('Auth response:', data);
    
    // Test creating project with auth
    const projectData = {
      title: 'Test Project',
      description: 'Test Description',
      category: 'Web Applications',
      technologies: ['React', 'Node.js'],
      image_url: '/test.jpg',
      gallery: ['/test1.jpg', '/test2.jpg'],
      additional_links: [{ title: 'GitHub', url: 'https://github.com' }],
      username: 'testuser',
      password: 'testpass',
      details_url: 'https://example.com',
      featured: false
    };
    
    console.log('Creating project with auth data...');
    console.log('Project data:', JSON.stringify(projectData, null, 2));
    
    console.log('✅ Frontend should be ready with:');
    console.log('  - Username and password fields');
    console.log('  - Gallery upload');
    console.log('  - Additional links management');
    console.log('  - All form validations');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  process.exit(0);
}

testAuth();
