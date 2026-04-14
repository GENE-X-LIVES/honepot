const db = require("../db");

// GET all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM customers");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD customer
exports.addCustomer = async (req, res) => {
  const { c_name, gender, age, phone, address } = req.body;

  try {
    await db.query(
      "INSERT INTO customers (c_name, gender, age, phone, address) VALUES (?, ?, ?, ?, ?)",
      [c_name, gender, age, phone, address],
    );

    res.json({ message: "Customer added successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
