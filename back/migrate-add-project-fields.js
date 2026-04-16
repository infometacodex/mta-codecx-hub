import db from './config/database.js';

async function migrate() {
  const columns = [
    { name: 'content', sql: 'ADD COLUMN content TEXT' },
    { name: 'gallery', sql: 'ADD COLUMN gallery JSON' },
    { name: 'additional_links', sql: 'ADD COLUMN additional_links JSON' },
    { name: 'username', sql: 'ADD COLUMN username VARCHAR(100)' },
    { name: 'password', sql: 'ADD COLUMN password VARCHAR(255)' }
  ];

  for (const col of columns) {
    try {
      await db.execute(`ALTER TABLE projects ${col.sql}`);
      console.log(`✓ Added: ${col.name}`);
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log(`- Already exists: ${col.name}`);
      } else {
        console.error(`Error ${col.name}:`, err.message);
      }
    }
  }
  
  console.log('\n✅ Migration completed!');
  process.exit(0);
}

migrate().catch(err => {
  console.error('Failed:', err);
  process.exit(1);
});
