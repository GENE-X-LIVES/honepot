import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const linkClass = (path) =>
    `block px-4 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium ${
      location.pathname === path
        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
        : "hover:bg-slate-800 text-gray-400 hover:text-white"
    }`;

  return (
    <div className="w-64 h-screen bg-slate-950 text-white p-6 flex flex-col">
      <div className="mb-10">
        <h1 className="text-2xl font-extrabold tracking-tight">
          <span className="text-emerald-400">Bank</span>Flow
        </h1>
        <p className="text-xs text-slate-500 mt-1">Management System</p>
      </div>

      <nav className="space-y-1.5 flex-1">
        <Link to="/" className={linkClass("/")}>
          📊 Dashboard
        </Link>

        <Link to="/customers" className={linkClass("/customers")}>
          👥 Customers
        </Link>

        <Link to="/officers" className={linkClass("/officers")}>
          🏦 Officers
        </Link>

        <Link to="/transactions" className={linkClass("/transactions")}>
          💸 Transactions
        </Link>

        <Link to="/receipts" className={linkClass("/receipts")}>
          🧾 Receipts
        </Link>

        <Link to="/branches" className={linkClass("/branches")}>
          🏢 Branches
        </Link>

        <Link to="/tellers" className={linkClass("/tellers")}>
          🔑 Tellers
        </Link>
      </nav>

      <div className="pt-4 border-t border-slate-800">
        <p className="text-xs text-slate-600">© 2026 BankFlow</p>
      </div>
    </div>
  );
}
