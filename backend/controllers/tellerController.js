const db = require("../db");

exports.getTellers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT t_id, t_name FROM tellers");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
