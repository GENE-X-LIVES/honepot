const db = require("../db");

exports.getStats = async (req, res) => {
  try {
    const [[{ "COUNT(*)": customers }]] = await db.query(
      "SELECT COUNT(*) FROM customers",
    );
    const [[{ "COUNT(*)": officers }]] = await db.query(
      "SELECT COUNT(*) FROM officers",
    );
    const [[{ "COUNT(*)": transactions }]] = await db.query(
      "SELECT COUNT(*) FROM transactions",
    );

    // Real total from receipts
    const [[{ total }]] = await db.query(
      "SELECT COALESCE(SUM(amount), 0) as total FROM receipts",
    );

    res.json({
      customers,
      officers,
      transactions,
      totalAmount: `₹${Number(total).toLocaleString("en-IN")}`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
