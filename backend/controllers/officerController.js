const db = require("../db");

// GET all officers
exports.getAllOfficers = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT o.*, b.branch_name 
       FROM officers o
       LEFT JOIN branches b 
       ON o.branch_id = b.branch_id`,
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD officer
exports.addOfficer = async (req, res) => {
  const { officer_name, designation, phone, branch_id } = req.body;

  try {
    await db.query(
      `INSERT INTO officers (officer_name, designation, phone, branch_id)
       VALUES (?, ?, ?, ?)`,
      [officer_name, designation, phone, branch_id],
    );

    res.json({ message: "Officer added successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
