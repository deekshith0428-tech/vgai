import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('visionguard_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('visionguard_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      if (token) {
        try {
          const res = await api.get('/users/profile');
          if (res.success && res.data) {
            setUser(res.data);
            localStorage.setItem('visionguard_user', JSON.stringify(res.data));
          }
        } catch (err) {
          console.warn('Session verification failed, logging out:', err.message);
          logout();
        }
      }
      setLoading(false);
    };
    verifySession();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.success && res.data) {
        const { user: userData, token: userToken } = res.data;
        setUser(userData);
        setToken(userToken);
        localStorage.setItem('visionguard_token', userToken);
        localStorage.setItem('visionguard_user', JSON.stringify(userData));
        toast.success(`Welcome back, ${userData.name}!`);
        return true;
      }
    } catch (err) {
      toast.error(err.message || 'Login failed.');
      throw err;
    }
  };

  const signup = async (name, email, password, role = 'user') => {
    try {
      const res = await api.post('/auth/signup', { name, email, password, role });
      if (res.success && res.data) {
        const { user: userData, token: userToken } = res.data;
        setUser(userData);
        setToken(userToken);
        localStorage.setItem('visionguard_token', userToken);
        localStorage.setItem('visionguard_user', JSON.stringify(userData));
        toast.success(`Account created successfully! Welcome to VisionGuard AI.`);
        return true;
      }
    } catch (err) {
      toast.error(err.message || 'Signup failed.');
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('visionguard_token');
    localStorage.removeItem('visionguard_user');
    toast.success('Signed out of Sentinel Session.');
  };

  const updateUserProfile = async (updatedData) => {
    try {
      const res = await api.put('/users/profile', updatedData);
      if (res.success && res.data) {
        setUser(res.data);
        localStorage.setItem('visionguard_user', JSON.stringify(res.data));
        toast.success('Profile updated successfully.');
        return true;
      }
    } catch (err) {
      toast.error(err.message || 'Profile update failed.');
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user && !!token,
        isAdmin: user?.role === 'admin',
        login,
        signup,
        logout,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
