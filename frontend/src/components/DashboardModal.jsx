import React, { useState, useEffect } from 'react';
import { X, LogOut, Package, MapPin, User, Calendar, ShoppingBag, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function DashboardModal({ isOpen, onClose, user, onLogout, onAddressUpdate }) {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'address'
  const [orders, setOrders] = useState([]);
  const [addressDetails, setAddressDetails] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States'
  });
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (user && user.shippingDetails) {
      setAddressDetails({
        fullName: user.shippingDetails.fullName || '',
        address: user.shippingDetails.address || '',
        city: user.shippingDetails.city || '',
        zipCode: user.shippingDetails.zipCode || '',
        country: user.shippingDetails.country || 'United States'
      });
    }
  }, [user]);

  // Fetch active user order history from API
  useEffect(() => {
    const fetchUserOrders = async () => {
      if (!isOpen || !user) return;
      setLoadingOrders(true);
      try {
        const token = localStorage.getItem('aura_token');
        const response = await fetch('http://localhost:5000/api/orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (Array.isArray(data)) {
          setOrders(data);
        }
      } catch (err) {
        console.error('Error fetching user orders:', err);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchUserOrders();
  }, [isOpen, user]);

  if (!isOpen || !user) return null;

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    setSaveSuccess(false);

    try {
      const token = localStorage.getItem('aura_token');
      const response = await fetch('http://localhost:5000/api/auth/profile/address', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(addressDetails)
      });

      const data = await response.json();
      if (data.success) {
        onAddressUpdate(data.user); // update app state
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      alert("Error saving address details");
    }
  };

  return (
    <div className="dashboard-backdrop animate-backdrop-fade" onClick={onClose}>
      <div className="glass-panel dashboard-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button className="btn-icon dashboard-close-btn" onClick={onClose} aria-label="Close dashboard">
          <X size={18} />
        </button>

        {/* Dashboard Frame Grid */}
        <div className="dashboard-grid">
          {/* Sidebar Profiler */}
          <div className="dashboard-sidebar">
            <div className="user-profile-badge">
              <div className="user-avatar-large">
                {user.fullName ? user.fullName.split(' ').map(n=>n[0]).join('') : 'U'}
              </div>
              <h3 className="user-profile-name">{user.fullName}</h3>
              <p className="user-profile-email">{user.email}</p>
            </div>

            <div className="user-meta-details">
              <div className="meta-row">
                <Calendar size={14} className="meta-icon" />
                <span>Member since 2026</span>
              </div>
              <div className="meta-row">
                <ShieldCheck size={14} className="meta-icon" />
                <span>Verified Account</span>
              </div>
            </div>

            <nav className="dashboard-nav">
              <button 
                className={`dash-nav-link ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <Package size={16} /> Order History
              </button>
              <button 
                className={`dash-nav-link ${activeTab === 'address' ? 'active' : ''}`}
                onClick={() => setActiveTab('address')}
              >
                <MapPin size={16} /> Saved Address
              </button>
            </nav>

            <button className="btn btn-secondary logout-btn" onClick={() => { onLogout(); onClose(); }}>
              <LogOut size={16} /> Sign Out
            </button>
          </div>

          {/* Main Panel Content */}
          <div className="dashboard-main">
            {activeTab === 'orders' && (
              <div className="dashboard-orders-pane">
                <h3 className="pane-title">Order History</h3>
                
                {loadingOrders ? (
                  <div className="pane-loader">Loading orders...</div>
                ) : orders.length === 0 ? (
                  <div className="orders-empty-state">
                    <ShoppingBag size={42} className="empty-orders-icon" />
                    <h4>No orders yet</h4>
                    <p>When you buy items, your invoice details will appear here.</p>
                  </div>
                ) : (
                  <div className="orders-timeline">
                    {orders.map(order => (
                      <div className="order-history-card glass-card" key={order.orderId}>
                        <div className="order-card-header">
                          <div>
                            <span className="order-id-label">Order Reference:</span>
                            <span className="order-id-val">{order.orderId}</span>
                          </div>
                          <span className={`badge order-status-badge ${order.status.toLowerCase() === 'delivered' ? 'badge-primary' : 'badge-accent'}`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="order-card-meta">
                          <span>Placed: <strong>{new Date(order.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</strong></span>
                          <span>Total Paid: <strong>${order.invoice.total.toFixed(2)}</strong></span>
                        </div>

                        <div className="order-card-items">
                          {order.items.map((item, idx) => (
                            <div className="order-item-row" key={`${item.id}-${idx}`}>
                              <img src={item.image} alt={item.name} className="order-item-thumbnail" />
                              <div className="order-item-info">
                                <span className="order-item-name">{item.name}</span>
                                <span className="order-item-spec">Qty: {item.quantity} | Color: {item.selectedColor}</span>
                              </div>
                              <span className="order-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'address' && (
              <div className="dashboard-address-pane animate-fade-in">
                <h3 className="pane-title">Saved Address</h3>
                <p className="pane-subtitle">Update your default delivery address details for quicker checkout.</p>

                {saveSuccess && (
                  <div className="address-success-banner animate-fade-in">
                    <CheckCircle2 size={16} />
                    <span>Shipping address updated successfully!</span>
                  </div>
                )}

                <form onSubmit={handleAddressSubmit} className="address-settings-form">
                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label>Recipient Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John Doe"
                        value={addressDetails.fullName}
                        onChange={e => setAddressDetails({...addressDetails, fullName: e.target.value})}
                      />
                    </div>

                    <div className="form-group full-width">
                      <label>Address</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="123 Cyber Avenue, Apt 4B"
                        value={addressDetails.address}
                        onChange={e => setAddressDetails({...addressDetails, address: e.target.value})}
                      />
                    </div>

                    <div className="form-group">
                      <label>City</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Neo City"
                        value={addressDetails.city}
                        onChange={e => setAddressDetails({...addressDetails, city: e.target.value})}
                      />
                    </div>

                    <div className="form-group">
                      <label>ZIP / Postal Code</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="94016"
                        value={addressDetails.zipCode}
                        onChange={e => setAddressDetails({...addressDetails, zipCode: e.target.value})}
                      />
                    </div>

                    <div className="form-group full-width">
                      <label>Country</label>
                      <select 
                        value={addressDetails.country}
                        onChange={e => setAddressDetails({...addressDetails, country: e.target.value})}
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Germany">Germany</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary save-address-btn">
                    Save Address Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .dashboard-content {
          width: 100%;
          max-width: 880px;
          height: 80vh;
          max-height: 700px;
          position: relative;
          border-color: rgba(255, 255, 255, 0.15);
          overflow: hidden;
          padding: 0;
        }

        .dashboard-close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 240px 1fr;
          height: 100%;
        }

        /* Sidebar */
        .dashboard-sidebar {
          background: rgba(0, 0, 0, 0.08);
          border-right: 1px solid var(--border-color);
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
        }

        .user-profile-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 24px;
          width: 100%;
        }

        .user-avatar-large {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--primary-gradient);
          color: white;
          font-size: 1.6rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
          margin-bottom: 12px;
        }

        .user-profile-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .user-profile-email {
          font-size: 0.8rem;
          color: var(--text-muted);
          width: 100%;
          word-break: break-all;
        }

        .user-meta-details {
          width: 100%;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          padding: 16px 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
        }

        .meta-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .meta-icon {
          color: var(--primary-color);
        }

        .dashboard-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          margin-bottom: auto;
        }

        .dash-nav-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
          border-radius: var(--radius-sm);
          cursor: pointer;
          width: 100%;
          text-align: left;
          transition: all var(--transition-fast);
        }

        .dash-nav-link:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
        }

        .dash-nav-link.active {
          background: rgba(59, 130, 246, 0.12);
          color: var(--primary-color);
          font-weight: 600;
        }

        .logout-btn {
          width: 100%;
          margin-top: 16px;
          font-size: 0.85rem;
          padding: 8px 16px;
        }

        /* Main Pane */
        .dashboard-main {
          padding: 32px;
          overflow-y: auto;
          height: 100%;
        }

        .pane-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .pane-subtitle {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .pane-loader {
          color: var(--text-secondary);
          font-size: 0.95rem;
          text-align: center;
          padding: 40px 0;
        }

        .orders-empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 60px 0;
          gap: 12px;
        }

        .empty-orders-icon {
          color: var(--text-muted);
        }

        .orders-empty-state h4 {
          font-size: 1.1rem;
          color: var(--text-primary);
          font-weight: 700;
        }

        .orders-empty-state p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          max-width: 240px;
        }

        .orders-timeline {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .order-history-card {
          border-radius: var(--radius-md);
          border-color: var(--border-color);
          background: rgba(255, 255, 255, 0.015);
        }

        .order-history-card:hover {
          transform: none; /* disable hover translation in dashboard */
          border-color: rgba(59, 130, 246, 0.15);
        }

        .order-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          background: rgba(0, 0, 0, 0.05);
        }

        .order-id-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-right: 6px;
        }

        .order-id-val {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .order-card-meta {
          display: flex;
          justify-content: space-between;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .order-card-meta strong {
          color: var(--text-primary);
        }

        .order-card-items {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .order-item-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .order-item-thumbnail {
          width: 44px;
          height: 44px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .order-item-info {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .order-item-name {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .order-item-spec {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .order-item-price {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        /* Address pane settings */
        .address-success-banner {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.15);
          color: var(--success-color);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          font-size: 0.82rem;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
        }

        .address-settings-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .save-address-btn {
          width: fit-content;
          align-self: flex-end;
          padding: 10px 24px;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
          .dashboard-sidebar {
            border-right: none;
            border-bottom: 1px solid var(--border-color);
            padding: 24px;
            height: auto;
          }
          .dashboard-content {
            height: 90vh;
            max-height: 90vh;
          }
        }
      `}</style>
    </div>
  );
}
