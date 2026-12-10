import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ExpiryHandle = () => {
  const [expiring, setExpiring] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:6002/expiry-medicines', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setExpiring(res.data))
    .catch(console.error);
  }, []);

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '6px' }}>
      <h3>Expiry Handle</h3>
      {expiring.length === 0 ? <p>No near-expiry medicines.</p> : (
        <ul>
          {expiring.map(item => (
            <li key={item._id} style={{ color: 'red' }}>
              {item.name} - Expiry: {new Date(item.expiryDate).toLocaleDateString()} (Qty: {item.quantity})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpiryHandle;