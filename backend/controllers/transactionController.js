const db = require("../db");

// GET all transactions
exports.getTransactions = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        t.*,
        a.account_type,
        c.c_name as customer_name,
        tl.t_name as teller_name
      FROM transactions t
      JOIN accounts a ON t.account_id = a.account_id
      JOIN customers c ON a.customer_id = c.customer_id
      JOIN tellers tl ON t.teller_id = tl.t_id
      ORDER BY t.transaction_date DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD transaction
exports.addTransaction = async (req, res) => {
  const { account_id, type, amount, description, target_account_id } = req.body;
  const teller_id = req.userData.userId; // From JWT middleware

  const connection = await db.getConnection();
  await connection.beginTransaction();

  try {
    // 1. Check account balance if withdrawal or transfer
    if (type === "Withdrawal" || type === "Transfer") {
      const [acc] = await connection.query("SELECT balance FROM accounts WHERE account_id = ?", [account_id]);
      if (acc[0].balance < amount) {
        throw new Error("Insufficient balance ❌");
      }
    }

    if (type === "Transfer") {
      if (!target_account_id) throw new Error("Target account is required for transfers");
      
      const [targetAcc] = await connection.query("SELECT account_id FROM accounts WHERE account_id = ?", [target_account_id]);
      if (targetAcc.length === 0) throw new Error("Target account not found");

      // Sender Transaction
      await connection.query(
        `INSERT INTO transactions (account_id, teller_id, type, amount, description) VALUES (?, ?, ?, ?, ?)`,
        [account_id, teller_id, "Transfer", amount, `Transfer to Acc #${target_account_id}: ${description}`.trim()]
      );
      await connection.query("UPDATE accounts SET balance = balance - ? WHERE account_id = ?", [amount, account_id]);

      // Receiver Transaction
      await connection.query(
        `INSERT INTO transactions (account_id, teller_id, type, amount, description) VALUES (?, ?, ?, ?, ?)`,
        [target_account_id, teller_id, "Deposit", amount, `Transfer from Acc #${account_id}: ${description}`.trim()]
      );
      await connection.query("UPDATE accounts SET balance = balance + ? WHERE account_id = ?", [amount, target_account_id]);

    } else {
      // Normal Deposit or Withdrawal
      await connection.query(
        `INSERT INTO transactions (account_id, teller_id, type, amount, description) VALUES (?, ?, ?, ?, ?)`,
        [account_id, teller_id, type, amount, description]
      );
      let balanceChange = (type === "Deposit") ? amount : -amount;
      await connection.query(
        "UPDATE accounts SET balance = balance + ? WHERE account_id = ?",
        [balanceChange, account_id]
      );
    }

    await connection.commit();
    res.json({ message: "Transaction successful ✅" });
  } catch (err) {
    await connection.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    connection.release();
  }
};
