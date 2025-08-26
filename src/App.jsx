import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import EntriesPage from "./pages/EntriesPage.jsx";
import Layout from "./components/Layout.jsx";
import { mockEntries } from "./mock/mockEntries";

export const AuthContext = React.createContext();

export default function App() {
  // Authentication (mocked)
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mocked entry data
  const [entries, setEntries] = useState(mockEntries);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  const addEntry = (entry) => {
    setEntries([{ ...entry, id: Date.now() }, ...entries]);
  };
  const updateEntry = (id, updated) => {
    setEntries(entries.map((e) => (e.id === id ? { ...updated, id } : e)));
  };
  const deleteEntry = (id) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      <Router>
        <Layout>
          <Routes>
            <Route
              path="/"
              element={
                isAuthenticated ? <Navigate to="/dashboard" /> : <AuthPage />
              }
            />
            <Route
              path="/dashboard"
              element={
                isAuthenticated ? (
                  <DashboardPage entries={entries} />
                ) : (
                  <Navigate to="/" />
                )
              }
            />
            <Route
              path="/entries"
              element={
                isAuthenticated ? (
                  <EntriesPage
                    entries={entries}
                    addEntry={addEntry}
                    updateEntry={updateEntry}
                    deleteEntry={deleteEntry}
                  />
                ) : (
                  <Navigate to="/" />
                )
              }
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </AuthContext.Provider>
  );
}
