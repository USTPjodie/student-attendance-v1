const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    console.log('Attempting to connect to database...');
    const connection = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'appuser',
      password: 'apppassword',
      database: 'student_attendance'
    });
    
    console.log('Successfully connected to database');
    
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM students');
    console.log('Student count:', rows[0].count);
    
    await connection.end();
    console.log('Connection closed');
  } catch (error) {
    console.error('Database connection error:', error);
  }
}

testConnection();