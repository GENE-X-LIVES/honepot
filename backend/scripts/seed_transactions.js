require("dotenv").config();
const mysql = require("mysql2/promise");

(async () => {
  const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
  });

  // Seed transactions (3 completed + 3 active)
  const [txCheck] = await db.query("SELECT COUNT(*) as c FROM transactions");
  if (txCheck[0].c === 0) {
    console.log("Creating 6 sample transactions...");
    await db.query(
      `INSERT INTO transactions (customer_id, officer_id, transaction_date, transaction_time, is_completed) VALUES
        (1, 1, '2026-04-10', '10:30:00', TRUE),
        (2, 2, '2026-04-11', '11:00:00', TRUE),
        (3, 3, '2026-04-12', '14:15:00', TRUE),
        (1, 2, '2026-04-13', '09:45:00', FALSE),
        (2, 3, '2026-04-14', '16:00:00', FALSE),
        (3, 1, '2026-04-15', '12:30:00', FALSE)`
    );
    console.log("✅ 6 transactions created (3 completed, 3 active)");

    // Seed receipts for the completed transactions
    console.log("Creating 3 receipts for completed transactions...");
    await db.query(
      `INSERT INTO receipts (transaction_id, receipt_number, amount) VALUES
        (1, 234567, 15000.00),
        (2, 345678, 8500.00),
        (3, 456789, 22000.00)`
    );
    console.log("✅ 3 receipts created (Total: ₹45,500)");
  } else {
    console.log("Transactions already exist, skipping.");
  }

  await db.end();
  process.exit(0);
})();
