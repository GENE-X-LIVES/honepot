import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const [formData, setFormData] = useState({
    account_id: "",
    type: location.state?.type || "Deposit",
    amount: "",
    description: "",
    target_account_id: "",
  });

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/transactions`);
      setTransactions(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const fetchAccounts = async () => {
    const res = await axios.get(`${API_BASE_URL}/accounts`);
    setAccounts(res.data);
  };

  useEffect(() => {
    fetchTransactions();
    fetchAccounts();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/transactions`, formData);
      alert("Transaction successful! ✅");
      fetchTransactions();
      setFormData({
        account_id: "",
        type: location.state?.type || "Deposit",
        amount: "",
        description: "",
        target_account_id: "",
      });
    } catch (err) {
      alert("Error: " + (err.response?.data?.error || err.message));
    }
  };

  const filtered = transactions.filter(
    (t) =>
      t.customer_name?.toLowerCase().includes(search.toLowerCase()) ||
      t.description?.toLowerCase().includes(search.toLowerCase()) ||
      t.type?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">Financial Transactions</h2>
        <p className="text-slate-400 text-sm mt-1">Process new deposits, withdrawals or transfers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FORM */}
        <div className="lg:col-span-1 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 h-fit sticky top-24">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
            New Entry
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Account</label>
              <select
                name="account_id"
                value={formData.account_id}
                onChange={handleChange}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition font-medium"
                required
              >
                <option value="">Select Account</option>
                {accounts.map((a) => (
                  <option key={a.account_id} value={a.account_id}>
                    {a.customer_name} (#{a.account_id} - {a.account_type})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition font-medium"
                >
                  <option value="Deposit">Deposit</option>
                  <option value="Withdrawal">Withdrawal</option>
                  <option value="Transfer">Transfer</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition font-medium"
                  required
                />
              </div>
            </div>

            {formData.type === "Transfer" && (
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Target Account</label>
                <select
                  name="target_account_id"
                  value={formData.target_account_id}
                  onChange={handleChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition font-medium"
                  required
                >
                  <option value="">Select Target Account</option>
                  {accounts.filter(a => a.account_id !== parseInt(formData.account_id)).map((a) => (
                    <option key={a.account_id} value={a.account_id}>
                      {a.customer_name} (#{a.account_id} - {a.account_type})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Description</label>
              <textarea
                name="description"
                placeholder="Enter transaction details..."
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition font-medium min-h-[100px]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 active:scale-[0.98]"
            >
              Post Transaction
            </button>
          </form>
        </div>

        {/* LIST */}
        <div className="lg:col-span-2">
          <div className="mb-6 bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center">
            <span className="ml-3 text-slate-400">🔍</span>
            <input
              type="text"
              placeholder="Search history by customer or type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-2 outline-none bg-transparent text-sm font-medium"
            />
          </div>

          <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-slate-100">
            <table className="w-full border-collapse">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="p-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer / Account</th>
                  <th className="p-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                  <th className="p-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                  <th className="p-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Teller</th>
                  <th className="p-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr><td colSpan="5" className="p-20 text-center text-slate-300 font-medium italic">Synchronizing with ledger...</td></tr>
                ) : filtered.length > 0 ? (
                  filtered.map((t) => (
                    <tr key={t.transaction_id} className="hover:bg-slate-50/50 transition duration-150">
                      <td className="p-5">
                        <p className="text-sm font-bold text-slate-800">{t.customer_name}</p>
                        <p className="text-[10px] font-mono text-slate-400">ACC #{t.account_id}</p>
                      </td>
                      <td className="p-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                          t.type === 'Deposit' ? 'bg-emerald-100 text-emerald-700' : 
                          t.type === 'Withdrawal' ? 'bg-rose-100 text-rose-700' : 
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {t.type}
                        </span>
                      </td>
                      <td className={`p-5 text-sm font-black ${
                        t.type === 'Deposit' ? 'text-emerald-600' : 'text-rose-600'
                      }`}>
                        {t.type === 'Deposit' ? '+' : '-'}₹{Number(t.amount).toLocaleString("en-IN")}
                      </td>
                      <td className="p-5">
                        <p className="text-xs font-semibold text-slate-600 truncate max-w-[80px]">{t.teller_name}</p>
                      </td>
                      <td className="p-5">
                        <p className="text-xs text-slate-400 font-medium whitespace-nowrap">
                          {new Date(t.transaction_date).toLocaleDateString()}
                        </p>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-20 text-center text-slate-400 italic">
                      No matching records in archives.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
