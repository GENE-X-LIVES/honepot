import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { title: "Dashboard", path: "/", icon: "📊" },
    { title: "Accounts", path: "/accounts", icon: "💳" },
    { title: "Customers", path: "/customers", icon: "👥" },
    { title: "Transactions", path: "/transactions", icon: "💸" },
    { title: "Bank Tellers", path: "/tellers", icon: "👨‍💻" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col transition-all duration-300 relative z-40 shadow-2xl">
      <div className="p-8 pb-4">
        <div className="flex items-center space-x-3 text-emerald-400 font-black text-2xl tracking-tighter">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
            B
          </div>
          <span>BANK<span className="text-white">FLOW</span></span>
        </div>
        <p className="text-slate-500 text-[10px] mt-4 font-bold tracking-[0.2em] uppercase pl-1">Navigation</p>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1.5">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl transition duration-200 group relative overflow-hidden ${
              location.pathname === item.path
                ? "bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-900/40"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {location.pathname === item.path && (
              <div className="absolute left-0 top-0 w-1 h-full bg-emerald-300"></div>
            )}
            <span className="text-xl group-hover:scale-110 transition shrink-0">{item.icon}</span>
            <span className="text-sm font-medium tracking-wide">{item.title}</span>
          </Link>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
          <p className="text-xs text-slate-400 leading-relaxed">
            Manage your daily transactions and customer records efficiently.
          </p>
        </div>
      </div>
    </aside>
  );
}
