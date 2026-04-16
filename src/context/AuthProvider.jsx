import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "../context/AuthContext.jsx"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkToken = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUser(decoded);
    } catch {
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    checkToken();


    const handleStorageChange = (e) => {
      if (e.key === "token") {
        checkToken();
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const loginUser = (token) => {
    localStorage.setItem("token", token);
    checkToken();
  };

  const logoutUser = () => {
    localStorage.removeItem("token");
    checkToken();
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isAuthenticated: !!user, loginUser, logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}