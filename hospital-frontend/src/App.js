import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Accounts from "./pages/Accounts";
import Transactions from "./pages/Transactions";
import Login from "./pages/Login";
import Tellers from "./pages/Tellers";

const Layout = ({ children }) => {
  const { teller, loading } = useAuth();

  if (loading) return null;
  if (!teller) return <Navigate to="/login" replace />;

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={<Layout><Dashboard /></Layout>}
          />
          <Route
            path="/customers"
            element={<Layout><Customers /></Layout>}
          />
          <Route
            path="/accounts"
            element={<Layout><Accounts /></Layout>}
          />
          <Route
            path="/transactions"
            element={<Layout><Transactions /></Layout>}
          />
          <Route
            path="/tellers"
            element={<Layout><Tellers /></Layout>}
          />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
