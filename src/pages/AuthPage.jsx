
import React, { useContext, useState } from "react";
import { AuthContext } from "../App";

export default function AuthPage() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username && password) {
      setError("");
      login();
    } else {
      setError("Please enter both username and password.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 px-3 py-2 border rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 px-3 py-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <div className="text-red-500 mb-2 text-center">{error}</div>}
        <button
          onClick={handleLogin}
          className={`w-full bg-blue-600 text-white px-4 py-2 rounded font-bold ${
            !username || !password ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={!username || !password}
        >
          Log In
        </button>
      </div>
    </div>
  );
}