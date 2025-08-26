import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../App";

export default function Layout({ children }) {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const location = useLocation();
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 p-4 flex justify-between items-center">
        <span className="text-white font-bold text-lg">Health Tracker</span>
        {isAuthenticated && (
          <div className="flex gap-4">
            <Link
              to="/dashboard"
              className={`text-white font-medium${
                location.pathname === "/dashboard" ? " underline" : ""
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/entries"
              className={`text-white font-medium ${
                location.pathname === "/entries" && "underline"
              }`}
            >
              Entries
            </Link>
            <button
              onClick={logout}
              className="bg-white text-blue-600 font-bold px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        )}
      </nav>
      <main className="max-w-3xl mx-auto mt-6">{children}</main>
    </div>
  );
}
