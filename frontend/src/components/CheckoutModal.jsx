import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, ShieldCheck, CheckCircle2, Loader2, CreditCard } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, cartItems, onCheckoutSuccess, currentUser }) {
  const [step, setStep] = useState(1); // 1 = Shipping, 2 = Payment, 3 = Processing, 4 = Success
  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States'
  });
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [orderInfo, setOrderInfo] = useState(null);
  const [processingError, setProcessingError] = useState('');

  // Prefill details if user is logged in
  useEffect(() => {
    if (isOpen && currentUser) {
      setShippingDetails({
        fullName: currentUser.shippingDetails?.fullName || currentUser.fullName || '',
        address: currentUser.shippingDetails?.address || '',
        city: currentUser.shippingDetails?.city || '',
        zipCode: currentUser.shippingDetails?.zipCode || '',
        country: currentUser.shippingDetails?.country || 'United States'
      });
    } else if (isOpen && !currentUser) {
      setShippingDetails({
        fullName: '',
        address: '',
        city: '',
        zipCode: '',
        country: 'United States'
      });
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 150 ? 0 : 15.00;
  const total = subtotal + tax + shipping;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (!shippingDetails.fullName || !shippingDetails.address || !shippingDetails.city || !shippingDetails.zipCode) {
      alert("Please fill in all shipping details");
      return;
    }
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!paymentDetails.cardNumber || !paymentDetails.expiryDate || !paymentDetails.cvv) {
      alert("Please fill in all payment details");
      return;
    }

    setStep(3);
    setProcessingError('');

    try {
      const token = localStorage.getItem('aura_token');
      const headers = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch('http://localhost:5000/api/checkout', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          cartItems,
          shippingDetails,
          paymentDetails
        })
      });

      const data = await response.json();
      if (data.success) {
        setOrderInfo(data);
        setStep(4);
        onCheckoutSuccess(data.invoice); // Clear cart and trigger updates
      } else {
        setProcessingError(data.error || 'Payment failed. Please try again.');
        setStep(2);
      }
    } catch (err) {
      setProcessingError('Server error processing payment. Please check if backend is running.');
      setStep(2);
    }
  };

  const handleModalClose = () => {
    // Reset steps upon closing
    setStep(1);
    setPaymentDetails({ cardNumber: '', expiryDate: '', cvv: '' });
    onClose();
  };

  return (
    <div className="checkout-modal-backdrop animate-backdrop-fade" onClick={handleModalClose}>
      <div className="glass-panel checkout-modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        {step < 3 && (
          <div className="checkout-header">
            <div className="checkout-title-row">
              {step === 2 && (
                <button className="back-step-btn" onClick={() => setStep(1)} aria-label="Back to shipping">
                  <ArrowLeft size={18} />
                </button>
              )}
              <h3>Checkout</h3>
            </div>
            <button className="btn-icon close-checkout-btn" onClick={handleModalClose} aria-label="Close checkout">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Steps Breadcrumbs */}
        {step < 3 && (
          <div className="checkout-steps-tracker">
            <span className={`step-node ${step >= 1 ? 'active' : ''}`}>1. Shipping</span>
            <span className="step-connector"></span>
            <span className={`step-node ${step >= 2 ? 'active' : ''}`}>2. Payment</span>
          </div>
        )}

        {/* Processing State */}
        {step === 3 && (
          <div className="checkout-processing-state">
            <Loader2 className="processing-spinner" size={48} />
            <h4>Securing your Order...</h4>
            <p>Please do not refresh the page or click back.</p>
          </div>
        )}

        {/* Success Confirmation State */}
        {step === 4 && orderInfo && (
          <div className="checkout-success-state">
            <CheckCircle2 className="success-icon" size={64} />
            <h2>Order Confirmed!</h2>
            <p className="success-desc">Thank you for your purchase. Your order has been placed successfully.</p>
            
            <div className="success-order-details">
              <div className="success-row">
                <span>Order Reference:</span>
                <span className="success-val">{orderInfo.orderId}</span>
              </div>
              <div className="success-row">
                <span>Shipped To:</span>
                <span className="success-val">{shippingDetails.fullName}</span>
              </div>
              <div className="success-row">
                <span>Total Charge:</span>
                <span className="success-val">${orderInfo.invoice.total.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn-primary close-success-btn" onClick={handleModalClose}>
              Continue Shopping
            </button>
          </div>
        )}

        {/* Form Content */}
        {step === 1 && (
          <form onSubmit={handleShippingSubmit} className="checkout-form">
            {currentUser && (
              <div className="autofill-notification">
                <span>✓ Pre-filled with saved address details from your profile.</span>
              </div>
            )}

            <div className="form-grid">
              <div className="form-group full-width">
                <label>Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  value={shippingDetails.fullName}
                  onChange={e => setShippingDetails({...shippingDetails, fullName: e.target.value})}
                />
              </div>

              <div className="form-group full-width">
                <label>Street Address</label>
                <input 
                  type="text" 
                  required
                  placeholder="123 Cyber Avenue, Apt 4B"
                  value={shippingDetails.address}
                  onChange={e => setShippingDetails({...shippingDetails, address: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>City</label>
                <input 
                  type="text" 
                  required
                  placeholder="Neo City"
                  value={shippingDetails.city}
                  onChange={e => setShippingDetails({...shippingDetails, city: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>ZIP / Postal Code</label>
                <input 
                  type="text" 
                  required
                  placeholder="94016"
                  value={shippingDetails.zipCode}
                  onChange={e => setShippingDetails({...shippingDetails, zipCode: e.target.value})}
                />
              </div>

              <div className="form-group full-width">
                <label>Country</label>
                <select 
                  value={shippingDetails.country}
                  onChange={e => setShippingDetails({...shippingDetails, country: e.target.value})}
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Germany">Germany</option>
                </select>
              </div>
            </div>

            <div className="checkout-form-footer">
              <div className="form-total-info">
                <span>Total Amount: <strong>${total.toFixed(2)}</strong></span>
              </div>
              <button type="submit" className="btn btn-primary next-step-btn">
                Next: Payment details
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handlePaymentSubmit} className="checkout-form">
            {processingError && (
              <div className="checkout-error-banner">
                {processingError}
              </div>
            )}

            <div className="secure-badge">
              <ShieldCheck className="secure-icon" size={16} />
              <span>Payments are simulated and securely processed.</span>
            </div>

            <div className="form-grid">
              <div className="form-group full-width">
                <label>Cardholder Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  value={shippingDetails.fullName}
                  readOnly
                  className="read-only-input"
                />
              </div>

              <div className="form-group full-width">
                <label>Card Number</label>
                <div className="input-with-icon">
                  <CreditCard className="card-input-icon" size={18} />
                  <input 
                    type="text" 
                    required
                    maxLength="19"
                    placeholder="4111 2222 3333 4444"
                    value={paymentDetails.cardNumber}
                    onChange={e => {
                      const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                      const matches = v.match(/\d{4,16}/g);
                      const match = (matches && matches[0]) || '';
                      const parts = [];
                      for (let i=0, len=match.length; i<len; i+=4) {
                        parts.push(match.substring(i, i+4));
                      }
                      if (parts.length > 0) {
                        setPaymentDetails({...paymentDetails, cardNumber: parts.join(' ')});
                      } else {
                        setPaymentDetails({...paymentDetails, cardNumber: v});
                      }
                    }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Expiration Date</label>
                <input 
                  type="text" 
                  required
                  placeholder="MM/YY"
                  maxLength="5"
                  value={paymentDetails.expiryDate}
                  onChange={e => {
                    let v = e.target.value.replace(/[^0-9]/g, '');
                    if (v.length >= 2) {
                      v = v.slice(0,2) + '/' + v.slice(2,4);
                    }
                    setPaymentDetails({...paymentDetails, expiryDate: v});
                  }}
                />
              </div>

              <div className="form-group">
                <label>CVV / CVC</label>
                <input 
                  type="password" 
                  required
                  maxLength="4"
                  placeholder="•••"
                  value={paymentDetails.cvv}
                  onChange={e => setPaymentDetails({...paymentDetails, cvv: e.target.value.replace(/[^0-9]/g, '')})}
                />
              </div>
            </div>

            <div className="checkout-form-footer">
              <div className="form-total-info">
                <span>Total Charge: <strong>${total.toFixed(2)}</strong></span>
              </div>
              <button type="submit" className="btn btn-accent next-step-btn">
                Complete Payment
              </button>
            </div>
          </form>
        )}
      </div>

      <style>{`
        .checkout-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .checkout-modal-content {
          width: 100%;
          max-width: 540px;
          position: relative;
          padding: 32px;
          border-color: rgba(255, 255, 255, 0.15);
        }

        .checkout-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .checkout-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .back-step-btn {
          border: none;
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .back-step-btn:hover {
          color: var(--text-primary);
        }

        .checkout-title-row h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .checkout-steps-tracker {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 32px;
        }

        .step-node {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-muted);
          padding: 4px 10px;
          border-radius: var(--radius-sm);
        }

        .step-node.active {
          color: var(--primary-color);
          background: rgba(59, 130, 246, 0.1);
          font-weight: 600;
        }

        .step-connector {
          width: 32px;
          height: 1px;
          background: var(--border-color);
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .autofill-notification {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.15);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          color: var(--primary-color);
          font-size: 0.82rem;
          font-weight: 500;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .full-width {
          grid-column: span 2;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-group input, .form-group select {
          padding: 10px 14px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
          outline: none;
          font-size: 0.95rem;
          transition: all var(--transition-fast);
        }

        .form-group select option {
          background-color: #ffffff;
          color: #1e293b;
        }

        [data-theme="dark"] .form-group select option {
          background-color: #111827;
          color: #f8fafc;
        }

        .form-group input:focus, .form-group select:focus {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
        }

        .read-only-input {
          background: rgba(0, 0, 0, 0.05) !important;
          color: var(--text-muted) !important;
          cursor: not-allowed;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .card-input-icon {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon input {
          width: 100%;
          padding-left: 40px;
        }

        .secure-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.15);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          color: var(--success-color);
          font-size: 0.82rem;
          font-weight: 500;
        }

        .checkout-error-banner {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.15);
          color: var(--error-color);
          padding: 12px;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          font-weight: 500;
        }

        .checkout-form-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
          margin-top: 10px;
          gap: 16px;
        }

        .form-total-info {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .form-total-info strong {
          color: var(--text-primary);
          font-size: 1.15rem;
        }

        .next-step-btn {
          padding: 12px 24px;
          font-size: 0.95rem;
        }

        /* Processing */
        .checkout-processing-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 48px 0;
          gap: 16px;
        }

        .processing-spinner {
          color: var(--primary-color);
          animation: spin 1.2s linear infinite;
        }

        @keyframes spin {
          100% { transform: rotate(360deg); }
        }

        .checkout-processing-state h4 {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .checkout-processing-state p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        /* Success */
        .checkout-success-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 20px 0;
        }

        .success-icon {
          color: var(--success-color);
          margin-bottom: 20px;
          filter: drop-shadow(0 4px 10px rgba(16, 185, 129, 0.2));
        }

        .checkout-success-state h2 {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .success-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
          max-width: 320px;
          line-height: 1.5;
        }

        .success-order-details {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 16px;
          margin-bottom: 32px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .success-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .success-val {
          font-weight: 600;
          color: var(--text-primary);
        }

        .close-success-btn {
          width: 100%;
          padding: 12px;
        }
      `}</style>
    </div>
  );
}
