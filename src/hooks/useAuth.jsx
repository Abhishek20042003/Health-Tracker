// hooks/useAuth.jsx
import { useState } from "react";
export default function useAuth() {
  const [isAuthenticated, setAuth] = useState(false);

  const login = () => setAuth(true);
  const logout = () => setAuth(false);

  return { isAuthenticated, login, logout };
}
