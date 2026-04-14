import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Officers() {
  const [officers, setOfficers] = useState([]);
  const [branches, setBranches] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    officer_name: "",
    designation: "",
    phone: "",
    branch_id: "",
  });

  const fetchOfficers = async () => {
    const res = await axios.get(`${API_BASE_URL}/officers`);
    setOfficers(res.data);
  };

  const fetchBranches = async () => {
    const res = await axios.get(`${API_BASE_URL}/branches`);
    setBranches(res.data);
  };

  useEffect(() => {
    fetchOfficers();
    fetchBranches();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(`${API_BASE_URL}/officers`, formData);

    fetchOfficers();

    setFormData({
      officer_name: "",
      designation: "",
      phone: "",
      branch_id: "",
    });
  };

  const filtered = officers.filter(
    (o) =>
      o.officer_name?.toLowerCase().includes(search.toLowerCase()) ||
      o.designation?.toLowerCase().includes(search.toLowerCase()) ||
      o.branch_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-extrabold mb-6 text-slate-800">Bank Officers</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 grid grid-cols-2 gap-4 mb-8"
      >
        <input
          type="text"
          placeholder="Officer Name"
          name="officer_name"
          value={formData.officer_name}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        />

        <input
          type="text"
          placeholder="Designation (e.g. Manager, Clerk)"
          name="designation"
          value={formData.designation}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
        />

        <input
          type="text"
          placeholder="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
        />

        <select
          name="branch_id"
          value={formData.branch_id}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        >
          <option value="">Select Branch</option>
          {branches.map((b) => (
            <option key={b.branch_id} value={b.branch_id}>
              {b.branch_name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="col-span-2 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-[0.98] shadow-lg shadow-emerald-600/20"
        >
          + Add Officer
        </button>
      </form>

      {/* SEARCH BAR */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍 Search officers by name, designation, or branch..."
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
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Name</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Designation</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Phone</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Branch</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.length > 0 ? (
              filtered.map((o) => (
                <tr key={o.officer_id} className="hover:bg-slate-50 transition">
                  <td className="p-4 text-sm font-medium text-slate-800">{o.officer_name}</td>
                  <td className="p-4 text-sm text-slate-600">{o.designation}</td>
                  <td className="p-4 text-sm text-slate-600">{o.phone}</td>
                  <td className="p-4 text-sm text-slate-600">{o.branch_name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-6 text-center text-slate-400">
                  No officers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
