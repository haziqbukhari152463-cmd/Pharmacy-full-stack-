import React from 'react';
import MedicineAdd from './MedicineAdd';
import OrderSee from './OrderSee';
import ExpiryHandle from './ExpiryHandle';
import ComplainAnswer from './ComplainAnswer';

const RetailerDashboard = () => {
  return (
    <div style={{ padding: '30px', background: '#f8fafc', minHeight: '100vh', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      <div style={{ marginBottom: '25px' }}>
        <h2 style={{ color: '#0f766e', margin: '0 0 5px 0' }}>Retailer Control Panel</h2>
        <p style={{ color: '#64748b', margin: 0 }}>Haziq's Pharmacy management system - monitor inventory, orders, and customer queries.</p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '25px' }}>
        <MedicineAdd />
        <OrderSee />
        <ExpiryHandle />
        <ComplainAnswer />
      </div>
    </div>
  );
};

export default RetailerDashboard;