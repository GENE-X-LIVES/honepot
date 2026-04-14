const db = require('../db');

async function clearData() {
  try {
    console.log("Starting database cleanup...");
    
    // Disable foreign key checks to allow truncation
    await db.query("SET FOREIGN_KEY_CHECKS = 0");

    const tables = ['receipts', 'transactions', 'customers', 'officers', 'tellers'];
    
    for (const table of tables) {
      console.log(`Truncating table: ${table}...`);
      await db.query(`TRUNCATE TABLE ${table}`);
    }

    // Re-insert default teller
    console.log("Re-inserting default teller (101 / Admin)...");
    await db.query(
      "INSERT INTO tellers (t_id, t_name) VALUES (?, ?)",
      [101, 'Admin']
    );

    // Re-enable foreign key checks
    await db.query("SET FOREIGN_KEY_CHECKS = 1");

    console.log("Cleanup complete! ✅");
    process.exit(0);
  } catch (err) {
    console.error("Error during cleanup:", err.message);
    process.exit(1);
  }
}

clearData();
