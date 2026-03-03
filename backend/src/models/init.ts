import pool from "../config/db";

export async function initializeDatabase() {
  try {
    console.log("Checking database");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS companies (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        number_of_shareholders INT NOT NULL,
        total_capital NUMERIC(15,2) NOT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
          CHECK (status IN ('DRAFT','COMPLETED')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS shareholders (
        id SERIAL PRIMARY KEY,
        company_id INT REFERENCES companies(id) ON DELETE CASCADE,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        nationality VARCHAR(100) NOT NULL
      );
    `);

    console.log("Database initialized successfully ");
  } catch (error) {
    console.error("Database initialization failed", error);
  }
}