import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ComplainAnswer = () => {
  const [complaints, setComplaints] = useState([]);
  const [replyText, setReplyText] = useState({});

  const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:6002/complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchComplaints(); }, []);

  const handleReply = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:6002/answer-complaint/${id}`, { reply: replyText[id] }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Reply sent!');
      fetchComplaints();
    } catch (err) {
      alert('Failed to send reply');
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '6px' }}>
      <h3>Complain Answer</h3>
      {complaints.map(c => (
        <div key={c._id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
          <p><strong>Customer:</strong> {c.customer?.name}</p>
          <p><strong>Subject:</strong> {c.subject}</p>
          <p><strong>Description:</strong> {c.description}</p>
          <p><strong>Reply:</strong> {c.reply || 'Pending'}</p>
          <input 
            placeholder="Type answer..." 
            value={replyText[c._id] || ''} 
            onChange={(e) => setReplyText({ ...replyText, [c._id]: e.target.value })} 
          />
          <button onClick={() => handleReply(c._id)} style={{ marginLeft: '5px' }}>Send Answer</button>
        </div>
      ))}
    </div>
  );
};

export default ComplainAnswer;