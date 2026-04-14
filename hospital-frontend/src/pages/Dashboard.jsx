import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config";
import Card from "../components/Card";

export default function Dashboard() {
  const [stats, setStats] = useState({
    customers: 0,
    officers: 0,
    transactions: 0,
    totalAmount: "₹0",
  });

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/stats`)
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.error("Error fetching stats:", err);
      });
  }, []);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-800">Welcome back 👋</h1>
        <p className="text-slate-400 text-sm mt-1">Here's your banking overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Customers" value={stats.customers.toString()} icon="👥" />
        <Card title="Bank Officers" value={stats.officers.toString()} icon="🏦" />
        <Card title="Transactions" value={stats.transactions.toString()} icon="💸" />
        <Card title="Total Amount" value={stats.totalAmount} icon="📈" />
      </div>
    </div>
  );
}
