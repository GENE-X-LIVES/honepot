import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Receipts() {
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [receipts, setReceipts] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/receipts`)
      .then((res) => setReceipts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-extrabold mb-6 text-slate-800">Receipts</h2>

      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-slate-100">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 text-sm font-semibold text-slate-500">Transaction ID</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Receipt No</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Customer</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Amount</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Date</th>
              <th className="p-4 text-sm font-semibold text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {receipts.length > 0 ? (
              receipts.map((r, index) => (
                <tr key={index} className="hover:bg-slate-50 transition">
                  <td className="p-4 text-sm text-slate-600">{r.transaction_id}</td>
                  <td className="p-4 text-sm font-mono text-slate-800">{r.receipt_number}</td>
                  <td className="p-4 text-sm font-medium text-slate-800">{r.c_name}</td>
                  <td className="p-4 text-sm font-semibold text-emerald-600">₹{r.amount}</td>
                  <td className="p-4 text-sm text-slate-600">{new Date(r.transaction_date).toLocaleDateString()}</td>
                  <td className="p-4">
                    <button
                      onClick={() => setSelectedReceipt(r)}
                      className="bg-slate-800 px-4 py-2 rounded-lg text-white text-xs font-semibold hover:bg-slate-700 transition"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-400">
                  No receipts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* RECEIPT MODAL */}
      {selectedReceipt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white w-[500px] rounded-2xl shadow-2xl p-8 relative">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-2xl transition"
            >
              ×
            </button>

            <div className="text-center mb-6 border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-extrabold text-slate-800">
                <span className="text-emerald-600">Bank</span>Flow
              </h2>
              <p className="text-sm text-slate-400 mt-1">Transaction Receipt</p>
            </div>

            <div className="space-y-4 text-slate-600">
              <div className="flex justify-between">
                <strong>Customer:</strong>
                <span>{selectedReceipt.c_name}</span>
              </div>
              <div className="flex justify-between">
                <strong>Officer:</strong>
                <span>{selectedReceipt.officer_name}</span>
              </div>
              <div className="flex justify-between">
                <strong>Transaction ID:</strong>
                <span>{selectedReceipt.transaction_id}</span>
              </div>
              <div className="flex justify-between">
                <strong>Receipt Number:</strong>
                <span className="font-mono">{selectedReceipt.receipt_number}</span>
              </div>
              <div className="flex justify-between">
                <strong>Date:</strong>
                <span>{new Date(selectedReceipt.transaction_date).toLocaleDateString()}</span>
              </div>

              <hr className="my-6 border-slate-100" />

              <div className="flex justify-between text-xl font-extrabold text-slate-900 bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                <span>Total Amount:</span>
                <span className="text-emerald-600">₹{selectedReceipt.amount}</span>
              </div>
            </div>

            <button
              className="mt-8 w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition active:scale-[0.98]"
              onClick={() => window.print()}
            >
              🖨️ Print Receipt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
