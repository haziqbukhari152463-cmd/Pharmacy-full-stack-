import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', contact: '', password: '', role: 'Customer' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:6002/register', form);
      alert('Registered Successfully!');
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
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
        maxWidth: '440px',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>✨</div>
          <h2 style={{ color: '#0f766e', margin: '0 0 6px 0', fontSize: '24px', fontWeight: '700' }}>Create Account</h2>
          <p style={{ color: '#64748b', fontSize: '13px', margin: 0 }}>Join Haziq's Pharmacy portal today</p>
        </div>

        <form onSubmit={handleRegister} style={{ display: 'grid', gap: '12px', textAlign: 'left' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569' }}>Full Name</label>
            <input name="name" placeholder="Haziq Ali" value={form.name} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '14px' }} />
          </div>
          <div>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569' }}>Email Address</label>
            <input name="email" type="email" placeholder="name@example.com" value={form.email} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '14px' }} />
          </div>
          <div>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569' }}>Contact Number</label>
            <input name="contact" placeholder="0300-1234567" value={form.contact} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '14px' }} />
          </div>
          <div>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569' }}>Password</label>
            <input name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '14px' }} />
          </div>
          <div>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569' }}>Select Role</label>
            <select name="role" value={form.role} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '14px', background: '#fff' }}>
              <option value="Customer">Customer</option>
              <option value="Retailer">Retailer</option>
            </select>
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
              marginTop: '8px',
              boxShadow: '0 4px 6px -1px rgba(13, 148, 136, 0.3)' 
            }}
          >
            Register Now
          </button>
        </form>

        <p style={{ marginTop: '20px', fontSize: '14px', color: '#64748b' }}>
          Already have an account? <Link to="/login" style={{ color: '#0d9488', fontWeight: '600', textDecoration: 'none' }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;