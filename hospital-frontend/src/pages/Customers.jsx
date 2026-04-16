import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/customers`)
      .then((res) => {
        setCustomers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-8 pb-20">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Customer Register</h2>
          <p className="text-slate-400 text-sm mt-1">Directory of all registered bank clients</p>
        </div>
        <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-slate-800 transition shadow-xl shadow-slate-200 flex items-center">
          <span className="mr-2 text-xl">+</span> Add New Client
        </button>
      </div>

      <div className="bg-white shadow-2xl rounded-[2.5rem] overflow-hidden border border-slate-100/50">
        <table className="w-full border-collapse">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="p-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest pl-10">Client Name</th>
              <th className="p-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Details</th>
              <th className="p-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact</th>
              <th className="p-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Address</th>
              <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest pr-10">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr><td colSpan="5" className="p-20 text-center text-slate-300 font-medium italic">Retrieving customer database...</td></tr>
            ) : customers.length > 0 ? (
              customers.map((c) => (
                <tr key={c.customer_id} className="hover:bg-blue-50/30 transition group">
                  <td className="p-6 pl-10">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mr-4 text-xl group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                        👤
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-800 tracking-tight leading-none mb-1">{c.c_name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">ID: {c.customer_id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <p className="text-xs font-bold text-slate-600">{c.gender}, {c.age} years</p>
                  </td>
                  <td className="p-6 text-sm text-slate-600">
                    <div className="flex items-center">
                      <span className="text-xs mr-2 opacity-50">📞</span>
                      <span className="font-mono text-xs">{c.phone}</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <p className="text-xs text-slate-500 max-w-[200px] truncate group-hover:whitespace-normal transition-all">{c.address}</p>
                  </td>
                  <td className="p-6 text-center pr-10">
                    <button className="text-slate-400 hover:text-blue-600 p-2 rounded-xl hover:bg-white transition shadow-sm">
                      •••
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="5" className="p-20 text-center text-slate-400">Database is empty.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
