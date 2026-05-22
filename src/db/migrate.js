const pool = require('./pool');

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS schemes (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        min_age INTEGER,
        max_age INTEGER,
        min_income NUMERIC,
        max_income NUMERIC,
        gender VARCHAR(20),
        occupation VARCHAR(100),
        state VARCHAR(100),
        category VARCHAR(100),
        eligibility_logic TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255),
        age INTEGER,
        income NUMERIC,
        gender VARCHAR(20),
        occupation VARCHAR(100),
        state VARCHAR(100),
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log('✅ Migration successful!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  }
}

migrate();