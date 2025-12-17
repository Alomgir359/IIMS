import React, { createContext, useContext, useState } from 'react';
import { login as loginService, logout as logoutService, getCurrentUser, isAuthenticated } from '../services/auth';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getCurrentUser());
  const [loading, setLoading] = useState(false);

  const login = async (email, password, role) => {
    setLoading(true);
    const result = await loginService(email, password, role);
    if (result.success) setUser(result.user);
    setLoading(false);
    return result;
  };

  const logout = () => {
    logoutService();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
