import { createContext, useContext, useEffect, useState } from 'react';
import authService from '../api/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('kl_token');
    const storedUser = localStorage.getItem('kl_user');
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('kl_token');
        localStorage.removeItem('kl_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    const userData = {
      id: data.userId,
      name: data.name,
      email: data.email,
      role: data.role,
      rollNumber: data.rollNumber,
    };
    localStorage.setItem('kl_token', data.token);
    localStorage.setItem('kl_user', JSON.stringify(userData));
    setToken(data.token);
    setUser(userData);
    return userData;
  };

  const register = async (formData) => {
    const data = await authService.register(formData);
    const userData = {
      id: data.userId,
      name: data.name,
      email: data.email,
      role: data.role,
      rollNumber: data.rollNumber,
    };
    localStorage.setItem('kl_token', data.token);
    localStorage.setItem('kl_user', JSON.stringify(userData));
    setToken(data.token);
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('kl_token');
    localStorage.removeItem('kl_user');
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = () => !!token && !!user;
  const isAdmin = () => user?.role === 'ADMIN';
  const isStudent = () => user?.role === 'STUDENT';

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated, isAdmin, isStudent }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
