import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Branches() {
  const [branches, setBranches] = useState([]);
  const [branchName, setBranchName] = useState("");

  const fetchBranches = () => {
    axios
      .get(`${API_BASE_URL}/branches`)
      .then((res) => setBranches(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!branchName.trim()) return;

    try {
      await axios.post(`${API_BASE_URL}/branches`, {
        branch_name: branchName,
      });
      setBranchName("");
      fetchBranches();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-extrabold mb-6 text-slate-800">Branches</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 flex gap-4 mb-8"
      >
        <input
          type="text"
          placeholder="Branch Name (e.g. Downtown Branch)"
          value={branchName}
          onChange={(e) => setBranchName(e.target.value)}
          className="p-3 border border-slate-200 rounded-xl flex-1 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        />
        <button
          type="submit"
          className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-[0.98] shadow-lg shadow-emerald-600/20"
        >
          + Add Branch
        </button>
      </form>

      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-slate-100">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 text-sm font-semibold text-slate-500">ID</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Branch Name</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {branches.length > 0 ? (
              branches.map((b) => (
                <tr key={b.branch_id} className="hover:bg-slate-50 transition">
                  <td className="p-4 text-sm text-slate-600">{b.branch_id}</td>
                  <td className="p-4 text-sm font-medium text-slate-800">{b.branch_name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="p-6 text-center text-slate-400">
                  No branches found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
