import db from './config/database.js';

async function addSampleGallery() {
  try {
    // Get all projects that don't have gallery
    const [projects] = await db.execute(
      'SELECT id, title FROM projects WHERE gallery IS NULL OR gallery = "null"'
    );
    
    console.log(`Found ${projects.length} projects without gallery`);
    
    for (const project of projects) {
      // Add sample gallery images
      const sampleGallery = [
        `/uploads/gallery-${project.id}-1.jpg`,
        `/uploads/gallery-${project.id}-2.jpg`,
        `/uploads/gallery-${project.id}-3.jpg`
      ];
      
      await db.execute(
        'UPDATE projects SET gallery = ? WHERE id = ?',
        [JSON.stringify(sampleGallery), project.id]
      );
      
      console.log(`Added gallery to project: ${project.title}`);
    }
    
    console.log('Done!');
  } catch (error) {
    console.error('Error:', error.message);
  }
  process.exit(0);
}

addSampleGallery();
