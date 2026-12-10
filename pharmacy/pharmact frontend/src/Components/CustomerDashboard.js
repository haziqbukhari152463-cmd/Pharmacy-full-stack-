import React from 'react';
import SearchMedicine from './SearchMedicine';
import Complain from './Complain';

const CustomerDashboard = () => {
  return (
    <div style={{ padding: '30px', background: '#f8fafc', minHeight: '100vh', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      <div style={{ marginBottom: '25px' }}>
        <h2 style={{ color: '#0f766e', margin: '0 0 5px 0' }}>Customer Portal - Haziq's Pharmacy</h2>
        <p style={{ color: '#64748b', margin: 0 }}>Browse available medicines, place secure orders, and submit feedback or complaints.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '25px' }}>
        <SearchMedicine />
        <Complain />
      </div>
    </div>
  );
};

export default CustomerDashboard;