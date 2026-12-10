import React, { useState } from 'react';
import axios from 'axios';

const MedicineAdd = () => {
  const [form, setForm] = useState({ name: '', price: '', quantity: '', expiryDate: '', image: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:6002/add-medicine', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Medicine Added Successfully! It is now live for customers.');
      setForm({ name: '', price: '', quantity: '', expiryDate: '', image: '' });
    } catch (err) {
      alert('Error adding medicine');
    }
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
      <h3 style={{ color: '#0d9488', marginTop: 0, borderBottom: '2px solid #f0fdf4', paddingBottom: '10px' }}>💊 Add New Medicine</h3>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px', marginTop: '15px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Medicine Name</label>
          <input name="name" placeholder="e.g. Panadol Extra" value={form.name} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Price (Rs.)</label>
            <input name="price" type="number" placeholder="150" value={form.price} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Quantity</label>
            <input name="quantity" type="number" placeholder="50" value={form.quantity} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
          </div>
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Expiry Date</label>
          <input name="expiryDate" type="date" value={form.expiryDate} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Photo URL (Optional)</label>
          <input name="image" placeholder="https://image-link.com/med.jpg" value={form.image} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
        </div>
        <button type="submit" style={{ background: '#0d9488', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', marginTop: '5px', transition: 'background 0.2s' }}>Add to Inventory</button>
      </form>
    </div>
  );
};

export default MedicineAdd;