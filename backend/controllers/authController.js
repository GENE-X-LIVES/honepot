const db = require("../db");

exports.login = async (req, res) => {
  const { t_id, t_name } = req.body;
  console.log("Login attempt:", { t_id, t_name });

  try {
    const [rows] = await db.query(
      "SELECT * FROM tellers WHERE t_id = ? AND t_name = ?",
      [t_id, t_name],
    );
    console.log("Found rows:", rows.length);

    if (rows.length > 0) {
      res.json({ success: true, message: "Login successful ✅" });
    } else {
      res
        .status(401)
        .json({ success: false, message: "Invalid credentials ❌" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
