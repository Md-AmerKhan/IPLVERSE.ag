import React, { useState } from 'react';
import { Target } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    // Save to local storage
    localStorage.setItem('iplverse_user', username.trim());
    localStorage.setItem('iplverse_streak', '0');
    // Callback to App
    onLogin(username.trim());
  };

  return (
    <div className="login-container">
      <div className="hero-glow-bg login-glow"></div>
      <div className="hero-bg-overlay" style={{ backgroundImage: `url(${heroBg})` }}></div>
      <div className="login-glass-panel">
        <div className="login-brand">
          <Target size={48} className="brand-icon" />
          <h1 className="brand-text">IPL<span className="gold-accent">verse.</span></h1>
        </div>
        
        <p className="login-subtitle">Enter the exclusive predictor club.</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input 
              type="text" 
              placeholder=" " 
              value={username} 
              onChange={(e) => { setUsername(e.target.value); setError(''); }} 
              className="luxury-input"
            />
            <label className="luxury-label">Your Username</label>
          </div>
          {error && <div className="error-text">{error}</div>}
          
          <button type="submit" className="btn-luxury">
            Gain Access
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
