import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('name');
  const userRole = localStorage.getItem('role');

  const handleSignOut = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav style={{ background: '#0d9488', color: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ margin: 0 }}>Haziq's Pharmacy</h1>
      {userName && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span>Welcome, <strong>{userName}</strong> ({userRole})</span>
          <button onClick={handleSignOut} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
            Sign Out
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;