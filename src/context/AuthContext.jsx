import { createContext, useState, useEffect } from "react";
import { authService } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          console.log("🔐 Token found, fetching user...");
          const data = await authService.getCurrentUser();
          console.log("✅ User fetched:", data);
          setUser(data);
        } else {
          console.log("⚠️ No token found");
        }
      } catch (error) {
        console.log("⚠️ User fetch failed:", error.message);
        localStorage.removeItem("token");
        setError(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      console.log("🔓 Attempting login...");
      const data = await authService.login(email, password);
      console.log("✅ Login successful");
      setUser(data.user);
      localStorage.setItem("token", data.token);
      return data;
    } catch (err) {
      const errorMsg = err.message || "Login failed";
      console.error("❌ Login error:", errorMsg);
      setError(errorMsg);
      throw err;
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      console.log("📝 Attempting registration...");
      const data = await authService.register(userData);
      console.log("✅ Registration successful");
      setUser(data.user);
      localStorage.setItem("token", data.token);
      return data;
    } catch (err) {
      const errorMsg = err.message || "Registration failed";
      console.error("❌ Registration error:", errorMsg);
      setError(errorMsg);
      throw err;
    }
  };

  const logout = () => {
    console.log("🚪 Logging out...");
    setUser(null);
    setError(null);
    localStorage.removeItem("token");
    authService.logout();
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, error, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
