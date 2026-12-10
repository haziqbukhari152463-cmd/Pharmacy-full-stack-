import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderSee = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:6002/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:6002/update-order-status/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrders();
    } catch (err) {
      alert('Error updating status');
    }
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
      <h3 style={{ color: '#0d9488', marginTop: 0, borderBottom: '2px solid #f0fdf4', paddingBottom: '10px' }}>📦 Customer Orders</h3>
      <div style={{ maxHeight: '350px', overflowY: 'auto', marginTop: '15px' }}>
        {orders.length === 0 ? <p style={{ color: '#64748b' }}>No orders placed yet.</p> : orders.map(o => (
          <div key={o._id} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '12px', borderRadius: '8px', marginBottom: '10px' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '14px' }}><strong>Customer:</strong> {o.customer?.name}</p>
            <p style={{ margin: '0 0 8px 0', fontSize: '14px' }}><strong>Total:</strong> <span style={{ color: '#0d9488', fontWeight: '600' }}>Rs. {o.totalAmount}</span></p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Status:</span>
              <select value={o.status} onChange={(e) => handleStatusChange(o._id, e.target.value)} style={{ padding: '6px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff' }}>
                <option value="Pending">Pending</option>
                <option value="Processed">Processed</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderSee;