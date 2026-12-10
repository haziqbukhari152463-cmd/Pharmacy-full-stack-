import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:6002/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('user_id', res.data.user_id);
      localStorage.setItem('name', res.data.name);

      console.log('Login Successful');
      if (res.data.role === 'Retailer') {
        navigate('/retailer-dashboard');
      } else {
        navigate('/customer-dashboard');
      }
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, #0f766e 0%, #0d9488 50%, #14b8a6 100%)',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      padding: '20px'
    }}>
      <div style={{ 
        background: '#ffffff', 
        padding: '40px', 
        borderRadius: '16px', 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)', 
        width: '100%', 
        maxWidth: '420px',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '25px' }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>💊</div>
          <h2 style={{ color: '#0f766e', margin: '0 0 8px 0', fontSize: '26px', fontWeight: '700' }}>Haziq's Pharmacy</h2>
          <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>Sign in to access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'grid', gap: '16px', textAlign: 'left' }}>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '6px', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' }} 
            />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '6px', fontSize: '14px', outline: 'none' }} 
            />
          </div>
          <button 
            type="submit" 
            style={{ 
              background: '#0d9488', 
              color: '#fff', 
              border: 'none', 
              padding: '12px', 
              borderRadius: '8px', 
              fontWeight: '600', 
              fontSize: '15px', 
              cursor: 'pointer', 
              marginTop: '10px',
              boxShadow: '0 4px 6px -1px rgba(13, 148, 136, 0.3)' 
            }}
          >
            Sign In
          </button>
        </form>

        <p style={{ marginTop: '25px', fontSize: '14px', color: '#64748b' }}>
          Don't have an account? <Link to="/register" style={{ color: '#0d9488', fontWeight: '600', textDecoration: 'none' }}>Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;