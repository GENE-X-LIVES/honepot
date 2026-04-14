import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Officers from "./pages/Officers";
import Transactions from "./pages/Transactions";
import Receipts from "./pages/Receipts";
import Branches from "./pages/Branches";
import Login from "./pages/Login";
import Tellers from "./pages/Tellers";

// Defined outside App so React doesn't treat it as a new component on every render
const Layout = ({ isLoggedIn, children }) => {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-slate-50 min-h-screen">
        <Navbar />
        {children}
      </div>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route
          path="/"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/customers"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Customers />
            </Layout>
          }
        />

        <Route
          path="/officers"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Officers />
            </Layout>
          }
        />

        <Route
          path="/transactions"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Transactions />
            </Layout>
          }
        />

        <Route
          path="/receipts"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Receipts />
            </Layout>
          }
        />

        <Route
          path="/branches"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Branches />
            </Layout>
          }
        />

        <Route
          path="/tellers"
          element={
            <Layout isLoggedIn={isLoggedIn}>
              <Tellers />
            </Layout>
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
