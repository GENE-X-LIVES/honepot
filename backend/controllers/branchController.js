const db = require("../db");

exports.getBranches = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM branches");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createBranch = async (req, res) => {
  const { branch_name } = req.body;
  try {
    const [result] = await db.query(
      "INSERT INTO branches (branch_name) VALUES (?)",
      [branch_name]
    );
    res.json({ branch_id: result.insertId, branch_name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
