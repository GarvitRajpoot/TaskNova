import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // --- PERSISTENCE CHECK ---
  // When the app first loads, check if we have a saved user and token
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  // --- LOGIN HANDLER ---
  const login = async (response) => {
    try {
      let userData;
      let userToken;

      // 1. Google Login Path
      if (response.credential) {
        const res = await axios.post('http://localhost:5000/api/auth/google', {
          token: response.credential,
        });
        userData = res.data.user;
        userToken = res.data.token;
      } 
      // 2. Email Login/Register Path
      else if (response.token) {
        userData = response.user;
        userToken = response.token;
      }

      if (userData && userToken) {
        // Update Local Storage
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Update State
        setToken(userToken);
        setUser(userData);
        return true;
      }
      return false;
    } catch (err) {
      console.error("AuthContext Login Error:", err.response?.data?.message || err.message);
      return false;
    }
  };

  // --- LOGOUT HANDLER ---
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};