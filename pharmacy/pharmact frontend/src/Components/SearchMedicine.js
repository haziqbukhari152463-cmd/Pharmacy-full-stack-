import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SearchMedicine = () => {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');

  const fetchMedicines = async () => {
    try {
      const res = await axios.get('http://localhost:6002/medicines');
      setMedicines(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const filtered = medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  // Add to Cart Logic
  const handleAddToCart = (medicine) => {
    const existing = cart.find(item => item._id === medicine._id);
    if (existing) {
      setCart(cart.map(item => item._id === medicine._id ? { ...item, cartQty: item.cartQty + 1 } : item));
    } else {
      setCart([...cart, { ...medicine, cartQty: 1 }]);
    }
  };

  // Update Cart Quantity
  const handleQuantityChange = (id, delta) => {
    setCart(cart.map(item => {
      if (item._id === id) {
        const newQty = item.cartQty + delta;
        return newQty > 0 ? { ...item, cartQty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.cartQty), 0);
  };

  // Place Order with Address & Contact
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert('Cart is empty!');

    try {
      const customer_id = localStorage.getItem('user_id');
      const token = localStorage.getItem('token');

      const orderItems = cart.map(item => ({
        medicine: item._id,
        name: item.name,
        quantity: item.cartQty,
        price: item.price
      }));

      await axios.post('http://localhost:6002/place-order', {
        customer_id,
        items: orderItems,
        totalAmount: calculateTotal(),
        shippingAddress: address,
        contactNumber: contact
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Order Placed Successfully with Delivery Address!');
      setCart([]);
      setShowCheckoutModal(false);
      setAddress('');
      setContact('');
      fetchMedicines();
    } catch (err) {
      alert('Order failed');
    }
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #f0fdf4', paddingBottom: '10px', marginBottom: '20px' }}>
        <h3 style={{ color: '#0d9488', margin: 0 }}>💊 Browse & Shop Medicines</h3>
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '6px 14px', borderRadius: '20px', color: '#166534', fontWeight: '600', fontSize: '13px' }}>
          🛒 Cart Items: {cart.reduce((acc, item) => acc + item.cartQty, 0)}
        </div>
      </div>

      {/* Cart Summary Section */}
      {cart.length > 0 && (
        <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '15px', borderRadius: '10px', marginBottom: '25px' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#1e293b' }}>Your Shopping Cart</h4>
          {cart.map(item => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
              <div>
                <strong>{item.name}</strong> - Rs. {item.price} x {item.cartQty}
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button onClick={() => handleQuantityChange(item._id, -1)} style={{ padding: '2px 8px', background: '#cbd5e1', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>-</button>
                <span>{item.cartQty}</span>
                <button onClick={() => handleQuantityChange(item._id, 1)} style={{ padding: '2px 8px', background: '#cbd5e1', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>+</button>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
            <span style={{ fontSize: '16px', fontWeight: '700', color: '#0f766e' }}>Total: Rs. {calculateTotal()}</span>
            <button 
              onClick={() => setShowCheckoutModal(true)} 
              style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <input 
        placeholder="Search medicine name..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '20px', fontSize: '14px' }}
      />

      {/* Medicines Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
        {filtered.map(m => (
          <div key={m._id} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '15px', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {m.image ? (
                <img src={m.image} alt={m.name} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }} />
              ) : (
                <div style={{ width: '100%', height: '120px', background: '#f1f5f9', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '13px', marginBottom: '10px' }}>No Image</div>
              )}
              <h4 style={{ margin: '0 0 8px 0', color: '#1e293b' }}>{m.name}</h4>
              <p style={{ margin: '4px 0', color: '#0d9488', fontWeight: '700', fontSize: '15px' }}>Rs. {m.price}</p>
              <p style={{ margin: '4px 0 12px 0', color: m.quantity > 0 ? '#16a34a' : '#dc2626', fontSize: '13px', fontWeight: '600' }}>
                {m.quantity > 0 ? `In Stock (${m.quantity})` : 'Out of Stock'}
              </p>
            </div>
            <button 
              onClick={() => handleAddToCart(m)} 
              disabled={m.quantity <= 0}
              style={{ background: m.quantity > 0 ? '#0d9488' : '#cbd5e1', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: '600', cursor: m.quantity > 0 ? 'pointer' : 'not-allowed', width: '100%' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Checkout Modal for Address & Phone */}
      {showCheckoutModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: '30px', borderRadius: '12px', width: '400px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ color: '#0d9488', marginTop: 0 }}>📍 Enter Delivery Details</h3>
            <form onSubmit={handlePlaceOrder} style={{ display: 'grid', gap: '15px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Delivery Address</label>
                <textarea 
                  placeholder="House #, Street, City..." 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  required 
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px', height: '80px' }} 
                />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Contact Number</label>
                <input 
                  type="text" 
                  placeholder="0300-1234567" 
                  value={contact} 
                  onChange={(e) => setContact(e.target.value)} 
                  required 
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px' }} 
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" style={{ flex: 1, background: '#0d9488', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>Confirm Order</button>
                <button type="button" onClick={() => setShowCheckoutModal(false)} style={{ flex: 1, background: '#e2e8f0', color: '#475569', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchMedicine;