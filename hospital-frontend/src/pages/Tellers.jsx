import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Tellers() {
  const [tellers, setTellers] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/tellers`)
      .then((res) => setTellers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-extrabold mb-6 text-slate-800">Tellers</h2>

      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-slate-100">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 text-sm font-semibold text-slate-500">ID</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Name</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {tellers.length > 0 ? (
              tellers.map((t) => (
                <tr key={t.t_id} className="hover:bg-slate-50 transition">
                  <td className="p-4 text-sm text-slate-600">{t.t_id}</td>
                  <td className="p-4 text-sm font-medium text-slate-800">{t.t_name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="p-6 text-center text-slate-400">
                  No tellers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
