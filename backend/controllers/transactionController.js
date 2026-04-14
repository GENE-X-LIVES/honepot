const db = require("../db");

// GET all active transactions
exports.getTransactions = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        t.transaction_id,
        t.transaction_date,
        t.transaction_time,
        c.c_name,
        o.officer_name
      FROM transactions t
      JOIN customers c ON t.customer_id = c.customer_id
      JOIN officers o ON t.officer_id = o.officer_id
      WHERE t.is_completed = FALSE
      ORDER BY t.transaction_id DESC
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD transaction
exports.addTransaction = async (req, res) => {
  const { customer_id, officer_id, transaction_date, transaction_time } =
    req.body;

  try {
    await db.query(
      `INSERT INTO transactions 
       (customer_id, officer_id, transaction_date, transaction_time)
       VALUES (?, ?, ?, ?)`,
      [customer_id, officer_id, transaction_date, transaction_time],
    );

    res.json({ message: "Transaction created successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// MARK transaction as completed
exports.deleteTransaction = async (req, res) => {
  const { id } = req.params;

  try {
    // Soft delete: keep the record but hide it from the UI by marking as completed
    await db.query(`UPDATE transactions SET is_completed = TRUE WHERE transaction_id = ?`, [id]);
    
    res.json({ message: "Transaction marked as completed ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
