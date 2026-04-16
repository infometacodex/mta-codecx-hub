import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

dotenv.config();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@mta.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Password123';

  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'mta_db',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
  });

  try {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const [rows] = await pool.execute('SELECT id FROM users WHERE email = ?', [adminEmail]);

    if (rows.length > 0) {
      await pool.execute(
        "UPDATE users SET password = ?, role = 'admin', status = 'active' WHERE email = ?",
        [hashedPassword, adminEmail]
      );
      console.log(`✅ Updated admin password for ${adminEmail}`);
    } else {
      await pool.execute(
        "INSERT INTO users (username, email, password, role, status) VALUES (?, ?, ?, 'admin', 'active')",
        ['admin', adminEmail, hashedPassword]
      );
      console.log(`✅ Created admin user ${adminEmail}`);
    }

    console.log('🔐 Admin password is now set (see ADMIN_PASSWORD env).');
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('❌ Failed to reset admin password:', err?.message || err);
  process.exitCode = 1;
});
