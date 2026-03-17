import { createContext, useState, useEffect } from "react";
import axios from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const login = async (email, password) => {
  const res = await axios.post("/api/auth/login", { email, password });

  localStorage.setItem("token", res.data.accessToken);

  if (res.data.user) {
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setUser(res.data.user);
  }

  return res.data;
};

  const register = async (data) => {
    const res = await axios.post("/api/auth/register", data);
    return res.data;
  };

  const logout = async () => {
    await axios.post("/api/auth/logout");

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (storedUser && storedUser !== "undefined") {
    try {
      setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error("Invalid user in localStorage");
      localStorage.removeItem("user");
    }
  }
}, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};