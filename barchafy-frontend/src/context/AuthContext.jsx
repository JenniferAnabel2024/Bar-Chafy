import React, { createContext, useContext, useState } from 'react';
import { API_ENDPOINTS } from '../config/api';
import axios from 'axios';

// Configurar axios para JWT
axios.defaults.baseURL = 'http://localhost:8000';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem('token');
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem('user'));
    } catch {
      user = null;
    }
    return { token, user, isLogged: !!token };
  });

  // Configurar axios para incluir el token automáticamente
  if (auth.token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${auth.token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }

  const login = async (email, password) => {
    try {
      const response = await axios.post(API_ENDPOINTS.login, {
        email,
        password
      });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setAuth({ token, user, isLogged: true });
      return { success: true, data: { token, user } };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al iniciar sesión'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await axios.post(API_ENDPOINTS.register, userData);
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setAuth({ token, user, isLogged: true });
      return { success: true, data: { token, user } };
    } catch (error) {
      console.error('Register error:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al registrarse'
      };
    }
  };

  const logout = async () => {
    try {
      if (auth.token) {
        await axios.post(API_ENDPOINTS.logout);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('cart');
      localStorage.removeItem('album');
      localStorage.removeItem('orders');
      delete axios.defaults.headers.common['Authorization'];
      setAuth({ token: null, user: null, isLogged: false });
    }
  };

  return (
    <AuthContext.Provider value={{ 
      ...auth, 
      login, 
      register, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
