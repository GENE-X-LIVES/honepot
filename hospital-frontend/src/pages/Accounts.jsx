import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customer_id: "",
    account_type: "Savings",
    balance: "",
  });

  const fetchAccounts = () => {
    axios
      .get(`${API_BASE_URL}/accounts`)
      .then((res) => {
        setAccounts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const fetchCustomers = () => {
    axios.get(`${API_BASE_URL}/customers`).then(res => setCustomers(res.data));
  };

  useEffect(() => {
    fetchAccounts();
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/accounts`, formData);
      alert("Account created successfully! ✅");
      fetchAccounts();
      setShowForm(false);
      setFormData({ customer_id: "", account_type: "Savings", balance: "" });
    } catch (err) {
      alert("Error: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800">Bank Accounts</h2>
          <p className="text-slate-400 text-sm mt-1">Manage all customer accounts</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
        >
          {showForm ? "Cancel" : "+ Open New Account"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <select name="customer_id" value={formData.customer_id} onChange={handleChange} required className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">Select Customer</option>
            {customers.map(c => (
              <option key={c.customer_id} value={c.customer_id}>{c.c_name} (ID: {c.customer_id})</option>
            ))}
          </select>
          <select name="account_type" value={formData.account_type} onChange={handleChange} required className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="Savings">Savings</option>
            <option value="Current">Current</option>
            <option value="Salary">Salary</option>
          </select>
          <input type="number" name="balance" placeholder="Initial Deposit (₹)" value={formData.balance} onChange={handleChange} className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" required />
          <button type="submit" className="bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
            Create Account
          </button>
        </form>
      )}

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-100">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 text-sm font-semibold text-slate-500">Account ID</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Customer</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Type</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Balance</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr><td colSpan="5" className="p-10 text-center text-slate-400">Loading accounts...</td></tr>
            ) : accounts.length > 0 ? (
              accounts.map((a) => (
                <tr key={a.account_id} className="hover:bg-slate-50 transition group">
                  <td className="p-4 text-sm text-slate-600 font-mono">#{a.account_id}</td>
                  <td className="p-4 text-sm font-medium text-slate-800">{a.customer_name}</td>
                  <td className="p-4 text-sm text-slate-600">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${a.account_type === 'Savings' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {a.account_type}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-bold text-slate-900">
                    ₹{Number(a.balance).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-4 text-sm">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="5" className="p-10 text-center text-slate-400">No accounts found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
