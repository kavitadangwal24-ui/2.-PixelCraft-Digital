import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("pixelcraft_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");
        setAdmin(response.data.admin);
      } catch (error) {
        localStorage.removeItem("pixelcraft_token");
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    verifyAdmin();
  }, []);

  
  const login = async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("pixelcraft_token", response.data.token);
    setAdmin(response.data.admin);

    return response.data;
  };

 
  const logout = () => {
    localStorage.removeItem("pixelcraft_token");
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{ admin, loading, login, logout, isAuthenticated: !!admin }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
