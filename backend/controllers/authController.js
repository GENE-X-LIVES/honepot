const db = require("../db");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  const { t_id, t_name } = req.body;
  
  try {
    const [rows] = await db.query(
      "SELECT * FROM tellers WHERE t_id = ? AND t_name = ?",
      [t_id, t_name],
    );

    if (rows.length > 0) {
      const teller = rows[0];
      const token = jwt.sign(
        { id: teller.t_id, name: teller.t_name },
        process.env.JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({ 
        success: true, 
        message: "Login successful ✅",
        token,
        teller: { id: teller.t_id, name: teller.t_name }
      });
    } else {
      res
        .status(401)
        .json({ success: false, message: "Invalid credentials ❌" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
