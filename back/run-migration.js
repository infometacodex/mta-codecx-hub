import { execSync } from 'child_process';
import fs from 'fs';

const migration = fs.readFileSync('./migrations/add_project_auth.sql', 'utf8');
console.log('Running migration:', migration.trim());

try {
  execSync(`mysql -u root -p mta_db -e "${migration.trim()}"`, { stdio: 'inherit' });
  console.log('✅ Migration completed successfully!');
} catch (error) {
  console.error('❌ Migration failed:', error.message);
}
