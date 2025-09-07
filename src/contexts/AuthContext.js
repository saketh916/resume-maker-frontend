// src/contexts/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();
const AUTH_KEY = "my_resume_app_auth_v1";

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : { user: null, token: null };
    } catch {
      return { user: null, token: null };
    }
  });
  const [loading, setLoading] = useState(false);

  // Persist auth and set axios header
  useEffect(() => {
    try {
      if (auth?.token) {
        localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
        axios.defaults.headers.common["Authorization"] = `Bearer ${auth.token}`;
      } else {
        localStorage.removeItem(AUTH_KEY);
        delete axios.defaults.headers.common["Authorization"];
      }
    } catch {}
  }, [auth]);

  // Restore session and fetch current user if token exists but user missing
  useEffect(() => {
    const restore = async () => {
      if (auth?.token && !auth?.user) {
        try {
          axios.defaults.headers.common["Authorization"] = `Bearer ${auth.token}`;
          const res = await axios.get('/api/auth/me');
          setAuth((prev) => ({ ...prev, user: res.data.user }));
        } catch {
          setAuth({ user: null, token: null });
        }
      }
    };
    restore();
  }, []); // run once

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      const { token, user } = res.data;
      setAuth({ token, user });
      return true;
    } catch (e) {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, firstName, lastName) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', { email, password, firstName, lastName });
      const { token, user } = res.data;
      setAuth({ token, user });
      return true;
    } catch (e) {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setAuth({ user: null, token: null });
  };

  return (
    <AuthContext.Provider value={{ user: auth.user, token: auth.token, isAuthenticated: !!auth.user && !!auth.token, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
