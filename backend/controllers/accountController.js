const db = require("../db");

exports.getAccounts = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT a.*, c.c_name as customer_name 
      FROM accounts a 
      JOIN customers c ON a.customer_id = c.customer_id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAccountById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query(`
      SELECT a.*, c.c_name as customer_name 
      FROM accounts a 
      JOIN customers c ON a.customer_id = c.customer_id
      WHERE a.account_id = ?
    `, [id]);
    if (rows.length === 0) return res.status(404).json({ message: "Account not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createAccount = async (req, res) => {
  const { customer_id, account_type, balance } = req.body;
  try {
    const [result] = await db.query(
      "INSERT INTO accounts (customer_id, account_type, balance) VALUES (?, ?, ?)",
      [customer_id, account_type, balance || 0]
    );
    res.status(201).json({ id: result.insertId, message: "Account created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
