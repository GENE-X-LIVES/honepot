import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    customer_id: "",
    officer_id: "",
    transaction_date: "",
    transaction_time: "",
  });

  const fetchTransactions = async () => {
    const res = await axios.get(`${API_BASE_URL}/transactions`);
    setTransactions(res.data);
  };

  const fetchCustomers = async () => {
    const res = await axios.get(`${API_BASE_URL}/customers`);
    setCustomers(res.data);
  };

  const fetchOfficers = async () => {
    const res = await axios.get(`${API_BASE_URL}/officers`);
    setOfficers(res.data);
  };

  useEffect(() => {
    fetchTransactions();
    fetchCustomers();
    fetchOfficers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(`${API_BASE_URL}/transactions`, formData);

    fetchTransactions();

    setFormData({
      customer_id: "",
      officer_id: "",
      transaction_date: "",
      transaction_time: "",
    });
  };

  const handleGenerateReceipt = async (transactionId) => {
    const amount = prompt("Enter transaction amount (₹):", "1000");
    if (!amount) return;

    const receiptNumber = Math.floor(100000 + Math.random() * 900000); // 6-digit

    try {
      await axios.post(`${API_BASE_URL}/receipts`, {
        transaction_id: transactionId,
        receipt_number: receiptNumber,
        amount: parseFloat(amount),
      });
      alert(`Receipt #${receiptNumber} generated successfully! ✅`);
    } catch (err) {
      console.error(err);
      alert("Error generating receipt: " + (err.response?.data?.error || err.message));
    }
  };

  const handleComplete = async (transactionId) => {
    try {
      await axios.delete(`${API_BASE_URL}/transactions/${transactionId}`);
      fetchTransactions();
    } catch (err) {
      console.error(err);
      alert("Error completing transaction: " + (err.response?.data?.error || err.message));
    }
  };

  const filtered = transactions.filter(
    (t) =>
      t.c_name?.toLowerCase().includes(search.toLowerCase()) ||
      t.officer_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-extrabold mb-6 text-slate-800">New Transaction</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 grid grid-cols-2 gap-4 mb-8"
      >
        <select
          name="customer_id"
          value={formData.customer_id}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        >
          <option value="">Select Customer</option>
          {customers.map((c) => (
            <option key={c.customer_id} value={c.customer_id}>
              {c.c_name}
            </option>
          ))}
        </select>

        <select
          name="officer_id"
          value={formData.officer_id}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        >
          <option value="">Select Officer</option>
          {officers.map((o) => (
            <option key={o.officer_id} value={o.officer_id}>
              {o.officer_name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="transaction_date"
          value={formData.transaction_date}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        />

        <input
          type="time"
          name="transaction_time"
          value={formData.transaction_time}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        />

        <button
          type="submit"
          className="col-span-2 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-[0.98] shadow-lg shadow-emerald-600/20"
        >
          + Create Transaction
        </button>
      </form>

      {/* SEARCH BAR */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍 Search transactions by customer or officer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white"
        />
      </div>

      {/* TABLE */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-slate-100">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Customer</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Officer</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Date</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Time</th>
              <th className="p-4 text-center text-sm font-semibold text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.length > 0 ? (
              filtered.map((t) => (
                <tr key={t.transaction_id} className="hover:bg-slate-50 transition">
                  <td className="p-4 text-sm font-medium text-slate-800">{t.c_name}</td>
                  <td className="p-4 text-sm text-slate-600">{t.officer_name}</td>
                  <td className="p-4 text-sm text-slate-600">{t.transaction_date}</td>
                  <td className="p-4 text-sm text-slate-600">{t.transaction_time}</td>
                  <td className="p-4 text-center flex justify-center gap-2">
                    <button
                      onClick={() => handleGenerateReceipt(t.transaction_id)}
                      className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700 transition"
                    >
                      🧾 Receipt
                    </button>
                    <button
                      onClick={() => handleComplete(t.transaction_id)}
                      className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-600 transition"
                    >
                      ✓ Complete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-400">
                  No active transactions.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
