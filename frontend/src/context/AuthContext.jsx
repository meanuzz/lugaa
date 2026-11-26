import { createContext, useState, useEffect } from "react";
import axios from "axios";
import API_URL from "../api.js";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(Boolean(localStorage.getItem("token")));

  // Whenever the token changes, set the header and load the current user.
  useEffect(() => {
    if (!token) {
      setUser(null);
      setAuthLoading(false);
      delete axios.defaults.headers.common["Authorization"];
      return;
    }
    setAuthLoading(true);
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    axios
      .get(`${API_URL}/me`)
      .then((res) => setUser(res.data.result))
      .catch(() => logout())
      .finally(() => setAuthLoading(false));
  }, [token]);

  const login = async (email, password) => {
    const res = await axios.post(`${API_URL}/login`, { email, password });
    localStorage.setItem("token", res.data.token);
    setAuthLoading(true);
    setToken(res.data.token);
  };

  const register = async (name, email, password) => {
    await axios.post(`${API_URL}/register`, { name, email, password });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setAuthLoading(false);
    delete axios.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{ user, token, authLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
