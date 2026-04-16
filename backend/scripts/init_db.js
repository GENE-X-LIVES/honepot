const mysql = require("mysql2/promise");
require("dotenv").config();

async function initDatabase() {
  // First connect without specifying a database to create it
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
  });

  const dbName = process.env.DB_NAME || "banking_db";

  console.log(`Creating database "${dbName}" if it doesn't exist...`);
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
  await connection.query(`USE \`${dbName}\``);

  console.log("Creating tables...");

  // Tellers table (login/auth)
  await connection.query(`
    CREATE TABLE IF NOT EXISTS tellers (
      t_id INT PRIMARY KEY AUTO_INCREMENT,
      t_name VARCHAR(100) NOT NULL
    )
  `);

  // Branches table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS branches (
      branch_id INT PRIMARY KEY AUTO_INCREMENT,
      branch_name VARCHAR(100) NOT NULL
    )
  `);

  // Customers table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS customers (
      customer_id INT PRIMARY KEY AUTO_INCREMENT,
      c_name VARCHAR(100) NOT NULL,
      gender VARCHAR(10),
      age INT,
      phone VARCHAR(20),
      address VARCHAR(255)
    )
  `);

  // Officers table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS officers (
      officer_id INT PRIMARY KEY AUTO_INCREMENT,
      officer_name VARCHAR(100) NOT NULL,
      designation VARCHAR(100),
      phone VARCHAR(20),
      branch_id INT,
      FOREIGN KEY (branch_id) REFERENCES branches(branch_id)
    )
  `);

  // DROP old tables if migrating
  await connection.query("SET FOREIGN_KEY_CHECKS = 0");
  await connection.query("DROP TABLE IF EXISTS receipts");
  await connection.query("DROP TABLE IF EXISTS transactions");
  await connection.query("SET FOREIGN_KEY_CHECKS = 1");

  // Accounts table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS accounts (
      account_id INT PRIMARY KEY AUTO_INCREMENT,
      customer_id INT NOT NULL,
      account_type VARCHAR(50) NOT NULL,
      balance DECIMAL(15,2) DEFAULT 0.00,
      status VARCHAR(20) DEFAULT 'Active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
    )
  `);

  // Transactions table (updated for banking)
  await connection.query(`
    CREATE TABLE IF NOT EXISTS transactions (
      transaction_id INT PRIMARY KEY AUTO_INCREMENT,
      account_id INT NOT NULL,
      teller_id INT NOT NULL,
      type ENUM('Deposit', 'Withdrawal', 'Transfer') NOT NULL,
      amount DECIMAL(15,2) NOT NULL,
      transaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      description VARCHAR(255),
      FOREIGN KEY (account_id) REFERENCES accounts(account_id),
      FOREIGN KEY (teller_id) REFERENCES tellers(t_id)
    )
  `);

  // Seed tellers
  const tellersToSeed = [
    [101, "Admin"],
    [102, "Priya Sharma"],
    [103, "Rahul Verma"],
    [104, "Suman Singh"],
  ];

  for (const [id, name] of tellersToSeed) {
    const [existing] = await connection.query("SELECT * FROM tellers WHERE t_id = ?", [id]);
    if (existing.length === 0) {
      console.log(`Inserting teller (${id} / ${name})...`);
      await connection.query("INSERT INTO tellers (t_id, t_name) VALUES (?, ?)", [id, name]);
    }
  }

  // Seed some branches
  const [branchCheck] = await connection.query("SELECT COUNT(*) as count FROM branches");
  if (branchCheck[0].count === 0) {
    console.log("Seeding sample branches...");
    await connection.query("INSERT INTO branches (branch_name) VALUES (?), (?), (?)", [
      "Main Branch",
      "Downtown Branch",
      "Airport Road Branch",
    ]);
  }

  // Seed some officers
  const [officerCheck] = await connection.query("SELECT COUNT(*) as count FROM officers");
  if (officerCheck[0].count === 0) {
    console.log("Seeding sample officers...");
    await connection.query(
      "INSERT INTO officers (officer_name, designation, phone, branch_id) VALUES (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?)",
      [
        "Rajesh Kumar", "Branch Manager", "9876543210", 1,
        "Priya Sharma", "Loan Officer", "9876543211", 2,
        "Amit Verma", "Clerk", "9876543212", 3,
      ]
    );
  }

  // Seed some customers
  const [customerCheck] = await connection.query("SELECT COUNT(*) as count FROM customers");
  if (customerCheck[0].count === 0) {
    console.log("Seeding sample customers...");
    await connection.query(
      "INSERT INTO customers (c_name, gender, age, phone, address) VALUES (?, ?, ?, ?, ?), (?, ?, ?, ?, ?), (?, ?, ?, ?, ?)",
      [
        "Anita Desai", "Female", 34, "9988776655", "12 MG Road, Mumbai",
        "Vikram Singh", "Male", 45, "9988776656", "45 Park Street, Delhi",
        "Neha Patel", "Female", 28, "9988776657", "78 Lake View, Bangalore",
      ]
    );
  }

  // Seed some accounts
  const [acCheck] = await connection.query("SELECT COUNT(*) as count FROM accounts");
  if (acCheck[0].count === 0) {
    console.log("Seeding sample accounts...");
    await connection.query(
      "INSERT INTO accounts (customer_id, account_type, balance) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?)",
      [1, "Savings", 25000.5, 2, "Current", 150000.0, 3, "Savings", 500.0]
    );
  }

  // Seed some transactions
  const [trCheck] = await connection.query("SELECT COUNT(*) as count FROM transactions");
  if (trCheck[0].count === 0) {
    console.log("Seeding sample transactions...");
    await connection.query(
      "INSERT INTO transactions (account_id, teller_id, type, amount, description) VALUES (?, ?, ?, ?, ?), (?, ?, ?, ?, ?)",
      [1, 101, "Deposit", 5000, "Initial salary deposit", 2, 102, "Withdrawal", 2000, "ATM Withdrawal"]
    );
  }

  console.log("\n✅ Database initialized successfully!");
  console.log("   Login credentials: ID = 101, Name = Admin");
  process.exit(0);
}

initDatabase().catch((err) => {
  console.error("❌ Error initializing database:", err.message);
  process.exit(1);
});
