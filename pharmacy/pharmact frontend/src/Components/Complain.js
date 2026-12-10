import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Complain = () => {
  const [form, setForm] = useState({ subject: '', description: '' });
  const [complaints, setComplaints] = useState([]);

  const fetchMyComplaints = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:6002/complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const myId = localStorage.getItem('user_id');
      const mine = res.data.filter(c => c.customer?._id === myId);
      setComplaints(mine);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchMyComplaints(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const customer_id = localStorage.getItem('user_id');
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:6002/submit-complaint', { customer_id, ...form }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Complaint Submitted!');
      setForm({ subject: '', description: '' });
      fetchMyComplaints();
    } catch (err) {
      alert('Submission failed');
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '6px' }}>
      <h3>Complain</h3>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
        <textarea placeholder="Describe issue..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <button type="submit" style={{ background: '#0d9488', color: '#fff', border: 'none', padding: '8px' }}>Submit Complaint</button>
      </form>

      <h4>My Complaints & Replies</h4>
      {complaints.map(c => (
        <div key={c._id} style={{ background: '#f9f9f9', padding: '10px', marginBottom: '8px' }}>
          <p><strong>Subject:</strong> {c.subject}</p>
          <p><strong>Reply:</strong> {c.reply || 'Pending'}</p>
        </div>
      ))}
    </div>
  );
};

export default Complain;