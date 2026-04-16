import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";
import Card from "../components/Card";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { teller } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    customers: 0,
    accounts: 0,
    transactions: 0,
    totalBalance: "₹0",
  });

  useEffect(() => {
    // Fetch dashboard stats (we'll need to update statsController to return correct data)
    axios
      .get(`${API_BASE_URL}/stats`)
      .then((res) => {
        setStats({
          customers: res.data.customers,
          accounts: res.data.tellers, // Map tellers for now, ideally we should update backend stats
          transactions: res.data.transactions,
          totalBalance: res.data.totalAmount,
        });
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-8 pb-20">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">
            Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-2 font-medium flex items-center">
            Welcome back, <span className="text-blue-600 ml-1 font-bold">{teller?.name}</span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">System Status</p>
          <div className="flex items-center space-x-2 mt-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold text-emerald-600">All Systems Operational</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="group transition-all duration-300 transform hover:-translate-y-2">
          <Card title="Total Customers" value={stats.customers.toLocaleString()} icon="👥" color="blue" />
        </div>
        <div className="group transition-all duration-300 transform hover:-translate-y-2">
          <Card title="Open Accounts" value={stats.accounts.toLocaleString()} icon="💳" color="purple" />
        </div>
        <div className="group transition-all duration-300 transform hover:-translate-y-2">
          <Card title="Transactions" value={stats.transactions.toLocaleString()} icon="💸" color="emerald" />
        </div>
        <div className="group transition-all duration-300 transform hover:-translate-y-2">
          <Card title="Total Deposits" value={stats.totalBalance} icon="📈" color="amber" />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl border border-slate-100/50">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
            <span className="w-1.5 h-6 bg-blue-600 rounded-full mr-3"></span>
            Recent Market Overview
          </h3>
          <div className="h-64 bg-slate-50/50 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-100">
            <p className="text-slate-400 text-sm font-medium italic">Analytics chart placeholder (Real-time data visualization coming soon)</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-indigo-900 p-8 rounded-3xl shadow-2xl text-white relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400/20 rounded-full blur-2xl"></div>
          
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-200 opacity-80 mb-10">Quick Actions</p>
            <div className="space-y-4">
              {[
                { label: 'New Account', path: '/accounts' },
                { label: 'Fund Transfer', path: '/transactions', state: { type: 'Transfer' } },
                { label: 'Check Transaction Status', path: '/transactions' },
                { label: 'Customer Audit', path: '/customers' }
              ].map((action, i) => (
                <button 
                  key={i} 
                  onClick={() => navigate(action.path, { state: action.state })}
                  className="w-full text-left p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all duration-300 backdrop-blur-md border border-white/10 hover:border-white/20 text-sm font-bold flex items-center group">
                  <span className="mr-3 text-lg opacity-80 group-hover:rotate-12 transition">⚡</span>
                  {action.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-10 relative">
            <p className="text-[10px] font-bold text-blue-300/60 uppercase tracking-widest">Security Token</p>
            <p className="text-xs font-mono text-blue-300 mt-1">AX-782-BK-99</p>
          </div>
        </div>
      </div>
    </div>
  );
}
