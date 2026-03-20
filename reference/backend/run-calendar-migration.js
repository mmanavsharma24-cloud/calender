const db = require('../../backend/config/database');
const fs = require('fs');
const path = require('path');

async function runMigration() {
  try {
    console.log('Starting calendar migration...');
    
    const migrationFile = path.join(__dirname, 'migrations', 'create_calendar_table.sql');
    const sql = fs.readFileSync(migrationFile, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = sql.split(';').filter(stmt => stmt.trim());
    
    for (const statement of statements) {
      if (statement.trim()) {
        console.log('Executing:', statement.substring(0, 50) + '...');
        await db.query(statement);
      }
    }
    
    console.log('✓ Calendar migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Migration failed:', error.message);
    process.exit(1);
  }
}

runMigration();
