import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  // Map route to page title
  const getPageTitle = () => {
    const titles = {
      "/": "Dashboard",
      "/customers": "Customers",
      "/officers": "Bank Officers",
      "/transactions": "Transactions",
      "/receipts": "Receipts",
      "/branches": "Branches",
      "/tellers": "Tellers",
    };
    return titles[location.pathname] || "BankFlow";
  };

  return (
    <div className="bg-white shadow-sm border-b border-slate-100 px-6 py-4 flex justify-between items-center">
      <h2 className="text-lg font-bold text-slate-800">{getPageTitle()}</h2>
      <Link
        to="/tellers"
        className="text-sm text-slate-500 hover:text-emerald-600 transition font-medium"
      >
        Teller Panel →
      </Link>
    </div>
  );
}
