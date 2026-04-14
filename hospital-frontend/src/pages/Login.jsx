import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";

export default function Login({ setIsLoggedIn }) {
  const [formData, setFormData] = useState({
    t_id: "",
    t_name: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API_BASE_URL}/auth/login`,
        formData,
      );

      if (res.data.success) {
        localStorage.setItem("isLoggedIn", "true");
        setIsLoggedIn(true);
        navigate("/");
      }
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900">
      <form
        onSubmit={handleSubmit}
        className="bg-white/95 backdrop-blur-sm p-10 rounded-2xl shadow-2xl w-[420px]"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800">
            <span className="text-emerald-600">Bank</span>Flow
          </h1>
          <p className="text-sm text-slate-400 mt-2">Teller Login Portal</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1.5">Teller ID</label>
            <input
              type="number"
              placeholder="Enter your teller ID"
              name="t_id"
              value={formData.t_id}
              onChange={handleChange}
              className="w-full p-3.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1.5">Teller Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              name="t_name"
              value={formData.t_name}
              onChange={handleChange}
              className="w-full p-3.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-emerald-600 text-white py-3.5 rounded-xl font-bold hover:bg-emerald-700 transition-all duration-200 active:scale-[0.98] shadow-lg shadow-emerald-600/30"
        >
          Sign In
        </button>

        <p className="text-center text-xs text-slate-400 mt-6">
          Default: ID <strong>101</strong> / Name <strong>Admin</strong>
        </p>
      </form>
    </div>
  );
}
