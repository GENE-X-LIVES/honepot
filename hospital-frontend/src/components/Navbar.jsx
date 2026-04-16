import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { teller, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <span className="text-xl font-extrabold tracking-tight text-blue-600">
          CORE<span className="text-slate-800">BANK</span>
        </span>
        <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
          Enterprise
        </span>
      </div>

      <div className="flex items-center space-x-6">
        <div className="text-right">
          <p className="text-xs text-slate-400 font-medium">Logged in as</p>
          <p className="text-sm font-bold text-slate-800">{teller?.name || 'Teller'}</p>
        </div>
        
        <div className="h-8 w-[1px] bg-slate-100"></div>

        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 text-slate-500 hover:text-red-500 transition group"
        >
          <span className="text-sm font-semibold group-hover:block hidden md:block">Sign Out</span>
          <div className="bg-slate-50 group-hover:bg-red-50 p-2 rounded-xl transition">
            <svg
              className="w-5 h-5 group-hover:text-red-600 transition"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </div>
        </button>
      </div>
    </nav>
  );
}
