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

  // Transactions table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS transactions (
      transaction_id INT PRIMARY KEY AUTO_INCREMENT,
      customer_id INT NOT NULL,
      officer_id INT NOT NULL,
      transaction_date DATE NOT NULL,
      transaction_time TIME NOT NULL,
      is_completed BOOLEAN DEFAULT FALSE,
      FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
      FOREIGN KEY (officer_id) REFERENCES officers(officer_id)
    )
  `);

  // Receipts table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS receipts (
      receipt_id INT PRIMARY KEY AUTO_INCREMENT,
      transaction_id INT NOT NULL,
      receipt_number INT NOT NULL,
      amount DECIMAL(10,2) NOT NULL,
      FOREIGN KEY (transaction_id) REFERENCES transactions(transaction_id)
    )
  `);

  // Seed default teller
  const [existing] = await connection.query("SELECT * FROM tellers WHERE t_id = 101");
  if (existing.length === 0) {
    console.log("Inserting default teller (101 / Admin)...");
    await connection.query("INSERT INTO tellers (t_id, t_name) VALUES (?, ?)", [101, "Admin"]);
  } else {
    console.log("Default teller already exists.");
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

  console.log("\n✅ Database initialized successfully!");
  console.log("   Login credentials: ID = 101, Name = Admin");
  process.exit(0);
}

initDatabase().catch((err) => {
  console.error("❌ Error initializing database:", err.message);
  process.exit(1);
});
