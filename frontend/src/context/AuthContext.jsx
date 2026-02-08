import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return null;
    }

    try {
      const response = await api.get('/me');
      setUser(response.data);
      return response.data;
    } catch (error) {
      console.error("Auth check failed", error);
      localStorage.removeItem('token');
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (email, password) => {
    try {
      const response = await api.post('/login', { email, password });
      const { token } = response.data;
      if (token) {
        localStorage.setItem('token', token);
        const user = await checkAuth(); // Fetch user details and get them back
        return { success: true, message: response.data.message || 'Connexion réussie', user };
      }
    } catch (error) {
      console.error("Login failed", error);
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    }
  };

  const register = async (email, password, role = 'client') => {
    try {
      const response = await api.post('/register', { email, password, role });
      return { success: true, message: response.data.message };
    } catch (error) {
      console.error("Registration failed", error);
      const msg = error.response?.data?.errors 
        ? error.response.data.errors.join(', ') 
        : (error.response?.data?.error || 'Registration failed');
      return { success: false, error: msg };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
