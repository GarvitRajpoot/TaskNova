import { useState, useContext } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { KanbanSquare } from 'lucide-react';
import axios from 'axios';
import './Login.css';

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleLoginSuccess = async (response) => {
    await login(response);
    navigate('/dashboard');
  };

  const handleLoginError = () => {
    console.log("Login Failed");
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const endpoint = isSignUp ? '/api/auth/register' : '/api/auth/login';
      
      const res = await axios.post(`http://localhost:5000${endpoint}`, { 
        name: isSignUp ? name : undefined, 
        email, 
        password 
      });
      
      localStorage.setItem('token', res.data.token);
      
      await login(res.data); 
      
      navigate('/dashboard');
      
    } catch (error) {
      console.error("Auth failed:", error.response?.data?.message || error.message);
      alert(error.response?.data?.message || "Authentication failed. Please try again.");
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-ambient-glow"></div>

      <div className="login-glass-card">
        
        {/* --- BRANDING HEADER --- */}
        <div className="login-header">
          <div className="login-logo-box">
            <KanbanSquare size={36} className="logo-icon" />
          </div>
          <h1 className="login-title">TaskNova</h1>
          <p className="login-subtitle">
            {isSignUp ? 'Create your workspace account.' : 'Sign in to your intelligent workspace.'}
          </p>
        </div>

        {/* --- 1. EMAIL & PASSWORD FORM --- */}
        <form onSubmit={handleEmailSubmit} className="auth-form">
          {isSignUp && (
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Full Name" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
              />
            </div>
          )}
          
          <div className="input-group">
            <input 
              type="email" 
              placeholder="Email Address" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          
          <div className="input-group">
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          
          <button type="submit" className="primary-auth-btn">
            {isSignUp ? 'Create Account' : 'Sign In with Email'}
          </button>
        </form>

        {/* --- 2. DIVIDER --- */}
        <div className="auth-divider">
          <span>OR</span>
        </div>

        {/* --- 3. GOOGLE LOGIN --- */}
        <div className="login-action-area">
          <div className="google-btn-wrapper">
            <GoogleLogin 
              onSuccess={handleLoginSuccess} 
              onError={handleLoginError} 
              theme="filled_black" 
              shape="pill"
            />
          </div>
        </div>

        {/* --- 4. TOGGLE MODE --- */}
        <p className="auth-toggle-text">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button type="button" className="auth-toggle-btn" onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </p>

      </div>
    </div>
  );
}