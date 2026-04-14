const db = require("../db");

// GET receipts with full details
exports.getReceipts = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        r.receipt_number,
        r.amount,
        t.transaction_id,
        c.c_name,
        o.officer_name,
        t.transaction_date
      FROM receipts r
      JOIN transactions t ON r.transaction_id = t.transaction_id
      JOIN customers c ON t.customer_id = c.customer_id
      JOIN officers o ON t.officer_id = o.officer_id
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD receipt
exports.addReceipt = async (req, res) => {
  const { transaction_id, receipt_number, amount } = req.body;

  try {
    await db.query(
      `INSERT INTO receipts (transaction_id, receipt_number, amount)
       VALUES (?, ?, ?)`,
      [transaction_id, receipt_number, amount],
    );

    res.json({ message: "Receipt created successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
