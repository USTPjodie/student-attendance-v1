const mysql = require('mysql2/promise');

// Database connection configuration
const connectionConfig = {
  host: 'attendance_db',
  port: 3306,
  user: 'appuser',
  password: 'apppassword',
  database: 'student_attendance',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '+08:00', // Use Philippine time for consistency
  charset: 'utf8mb4_unicode_ci',
  connectTimeout: 30000, // 30 seconds timeout
};

async function testConnection() {
  try {
    console.log('Attempting to connect to database with config:', {
      host: connectionConfig.host,
      port: connectionConfig.port,
      user: connectionConfig.user,
      database: connectionConfig.database
    });
    
    const pool = mysql.createPool(connectionConfig);
    
    console.log('Getting connection from pool...');
    const connection = await pool.getConnection();
    
    console.log('Successfully connected to database');
    
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM students');
    console.log('Student count:', rows[0].count);
    
    connection.release();
    await pool.end();
    console.log('Connection closed');
  } catch (error) {
    console.error('Database connection error:', error);
  }
}

testConnection();