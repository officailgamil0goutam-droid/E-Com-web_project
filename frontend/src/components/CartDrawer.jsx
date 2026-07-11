import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, CreditCard, Sparkles } from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQty, 
  onRemoveItem, 
  onOpenCheckout 
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% sales tax
  const freeShippingThreshold = 150;
  const shippingCost = subtotal > freeShippingThreshold || subtotal === 0 ? 0 : 15.00;
  const total = subtotal + tax + shippingCost;

  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = freeShippingThreshold - subtotal;

  return (
    <div className="cart-drawer-backdrop animate-backdrop-fade" onClick={onClose}>
      <div className="glass-panel cart-drawer-content animate-slide-in-right" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="cart-header">
          <div className="cart-title">
            <ShoppingBag size={20} className="title-icon" />
            <h3>Your Cart</h3>
            <span className="cart-qty-badge">{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>
          <button className="btn-icon close-drawer-btn" onClick={onClose} aria-label="Close cart">
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Tracker */}
        {subtotal > 0 && (
          <div className="shipping-tracker-wrapper">
            <div className="tracker-header">
              {amountNeededForFreeShipping > 0 ? (
                <span>Spend <strong>${amountNeededForFreeShipping.toFixed(2)}</strong> more for FREE shipping!</span>
              ) : (
                <span className="free-shipping-unlocked"><Sparkles size={14} /> You've unlocked FREE Shipping!</span>
              )}
            </div>
            <div className="tracker-bar-bg">
              <div className="tracker-bar-fill" style={{ width: `${progressToFreeShipping}%` }}></div>
            </div>
          </div>
        )}

        {/* Cart Item List */}
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={48} className="empty-cart-icon" />
              <h4>Your cart is empty</h4>
              <p>Add some premium tech items to get started.</p>
              <button className="btn btn-primary" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item, idx) => (
                <div className="cart-item-card" key={`${item.id}-${item.selectedColor || 'default'}-${idx}`}>
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    {item.selectedColor && (
                      <span className="cart-item-spec">Color: {item.selectedColor}</span>
                    )}
                    <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    
                    {/* Quantity selectors & delete */}
                    <div className="cart-item-actions">
                      <div className="quantity-counter mini-counter">
                        <button 
                          className="qty-btn mini-btn" 
                          onClick={() => onUpdateQty(item.id, item.selectedColor, item.quantity - 1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="qty-val mini-val">{item.quantity}</span>
                        <button 
                          className="qty-btn mini-btn" 
                          onClick={() => onUpdateQty(item.id, item.selectedColor, item.quantity + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      
                      <button 
                        className="remove-item-btn" 
                        onClick={() => onRemoveItem(item.id, item.selectedColor)}
                        title="Remove product"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer Invoice Info */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="invoice-summary">
              <div className="invoice-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="invoice-row">
                <span>Estimated Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="invoice-row">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="invoice-row invoice-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn-accent checkout-trigger-btn" onClick={onOpenCheckout}>
              <CreditCard size={18} /> Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cart-drawer-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          justify-content: flex-end;
        }

        .cart-drawer-content {
          width: 100%;
          max-width: 440px;
          height: 100vh;
          border-radius: var(--radius-lg) 0 0 var(--radius-lg);
          border-right: none;
          border-top: none;
          border-bottom: none;
          display: flex;
          flex-direction: column;
          box-shadow: -8px 0 32px rgba(0, 0, 0, 0.15);
          overflow: hidden;
        }

        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-color);
        }

        .cart-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .title-icon {
          color: var(--primary-color);
        }

        .cart-title h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .cart-qty-badge {
          background: rgba(59, 130, 246, 0.12);
          color: var(--primary-color);
          padding: 2px 8px;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .shipping-tracker-wrapper {
          padding: 16px 24px 12px 24px;
          border-bottom: 1px solid var(--border-color);
          background: rgba(59, 130, 246, 0.02);
        }

        .tracker-header {
          font-size: 0.82rem;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        .free-shipping-unlocked {
          color: var(--success-color);
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .tracker-bar-bg {
          width: 100%;
          height: 6px;
          background: var(--border-color);
          border-radius: 999px;
          overflow: hidden;
        }

        .tracker-bar-fill {
          height: 100%;
          background: var(--primary-gradient);
          border-radius: 999px;
          transition: width var(--transition-normal) ease;
        }

        .cart-body {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }

        .cart-empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          height: 100%;
          gap: 16px;
        }

        .empty-cart-icon {
          color: var(--text-muted);
        }

        .cart-empty-state h4 {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .cart-empty-state p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          max-width: 240px;
          margin-bottom: 8px;
        }

        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cart-item-card {
          display: flex;
          gap: 16px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 20px;
        }

        .cart-item-card:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .cart-item-image {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-md);
          background: rgba(0,0,0,0.02);
        }

        .cart-item-details {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .cart-item-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
          line-height: 1.3;
        }

        .cart-item-spec {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 6px;
          display: block;
        }

        .cart-item-price {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 10px;
        }

        .cart-item-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }

        .mini-counter {
          border-radius: var(--radius-sm);
        }

        .mini-btn {
          width: 28px;
          height: 28px;
        }

        .mini-val {
          padding: 0 10px;
          min-width: 32px;
          font-size: 0.85rem;
        }

        .remove-item-btn {
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: color var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
          border-radius: 50%;
        }

        .remove-item-btn:hover {
          color: var(--error-color);
          background: rgba(239, 68, 68, 0.08);
        }

        .cart-footer {
          padding: 24px;
          border-top: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.01);
        }

        .invoice-summary {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 20px;
        }

        .invoice-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .invoice-total {
          border-top: 1px solid var(--border-color);
          padding-top: 12px;
          font-weight: 700;
          color: var(--text-primary);
          font-size: 1.15rem;
        }

        .checkout-trigger-btn {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
        }
      `}</style>
    </div>
  );
}
