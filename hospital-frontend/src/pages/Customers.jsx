import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    c_name: "",
    gender: "",
    age: "",
    phone: "",
    address: "",
  });

  // Fetch customers from backend
  const fetchCustomers = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/customers`);
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_BASE_URL}/customers`, formData);

      fetchCustomers(); // Refresh table after insert

      setFormData({
        c_name: "",
        gender: "",
        age: "",
        phone: "",
        address: "",
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Filter customers by search
  const filtered = customers.filter(
    (c) =>
      c.c_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.phone?.toLowerCase().includes(search.toLowerCase()) ||
      c.address?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-extrabold mb-6 text-slate-800">Customers</h2>

      {/* ADD CUSTOMER FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 grid grid-cols-2 gap-4 mb-8"
      >
        <input
          type="text"
          placeholder="Full Name"
          name="c_name"
          value={formData.c_name}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          required
        />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="number"
          placeholder="Age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
        />

        <input
          type="text"
          placeholder="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
        />

        <input
          type="text"
          placeholder="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="p-3 border border-slate-200 rounded-xl col-span-2 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
        />

        <button
          type="submit"
          className="col-span-2 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-[0.98] shadow-lg shadow-emerald-600/20"
        >
          + Add Customer
        </button>
      </form>

      {/* SEARCH BAR */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍 Search customers by name, phone, or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white"
        />
      </div>

      {/* CUSTOMER TABLE */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-slate-100">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">ID</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Name</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Gender</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Age</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Phone</th>
              <th className="p-4 text-left text-sm font-semibold text-slate-500">Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.length > 0 ? (
              filtered.map((c) => (
                <tr key={c.customer_id} className="hover:bg-slate-50 transition">
                  <td className="p-4 text-sm text-slate-600">{c.customer_id}</td>
                  <td className="p-4 text-sm font-medium text-slate-800">{c.c_name}</td>
                  <td className="p-4 text-sm text-slate-600">{c.gender}</td>
                  <td className="p-4 text-sm text-slate-600">{c.age}</td>
                  <td className="p-4 text-sm text-slate-600">{c.phone}</td>
                  <td className="p-4 text-sm text-slate-600">{c.address}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-400">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
