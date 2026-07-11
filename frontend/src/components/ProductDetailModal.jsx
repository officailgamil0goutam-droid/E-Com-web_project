import React, { useState } from 'react';
import { X, Star, ShoppingCart, Info, Award } from 'lucide-react';

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [selectedColor, setSelectedColor] = useState('Default');
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  if (!product) return null;

  const { name, price, category, rating, reviewsCount, image, badge, description, features, specifications, inStock, stockCount } = product;

  // Mock colors for dynamic interactions
  const colors = ["Silver", "Space Gray", "Ocean Blue"];

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      selectedColor,
      quantity: selectedQuantity
    });
    onClose();
  };

  return (
    <div className="detail-modal-backdrop animate-backdrop-fade" onClick={onClose}>
      <div className="glass-panel detail-modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="btn-icon close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Modal Core Layout */}
        <div className="detail-modal-body">
          {/* Left Column: Image & Badge */}
          <div className="detail-image-section">
            {badge && <span className="badge badge-accent detail-badge">{badge}</span>}
            <img src={image} alt={name} className="detail-main-image" />
          </div>

          {/* Right Column: Information & Interactions */}
          <div className="detail-info-section">
            <span className="detail-category">{category}</span>
            <h2 className="detail-title">{name}</h2>

            {/* Rating details */}
            <div className="detail-rating-row">
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.floor(rating) ? "currentColor" : "none"} 
                    stroke="currentColor" 
                  />
                ))}
              </div>
              <span className="detail-rating-text">{rating} ({reviewsCount} customer reviews)</span>
            </div>

            <div className="detail-price">${price.toFixed(2)}</div>
            <p className="detail-description">{description}</p>

            {/* Features Bullet List */}
            {features && features.length > 0 && (
              <div className="detail-features-list">
                <h4>Key Features</h4>
                <ul>
                  {features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specs Grid Table */}
            {specifications && Object.keys(specifications).length > 0 && (
              <div className="detail-specs-table">
                <h4>Specifications</h4>
                <div className="specs-grid">
                  {Object.entries(specifications).map(([key, val]) => (
                    <div className="spec-row" key={key}>
                      <span className="spec-key">{key}</span>
                      <span className="spec-value">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Color Option Selector */}
            <div className="option-selectors">
              <div className="selector-group">
                <span className="selector-label">Color: <span className="selected-value">{selectedColor}</span></span>
                <div className="color-options">
                  {colors.map(col => (
                    <button
                      key={col}
                      className={`color-btn ${selectedColor === col ? 'active' : ''}`}
                      onClick={() => setSelectedColor(col)}
                      style={{
                        backgroundColor: col === 'Silver' ? '#e2e8f0' : col === 'Space Gray' ? '#475569' : '#1e3a8a'
                      }}
                      title={col}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity Options */}
              <div className="selector-group">
                <span className="selector-label">Quantity:</span>
                <div className="quantity-counter">
                  <button 
                    className="qty-btn" 
                    onClick={() => setSelectedQuantity(Math.max(1, selectedQuantity - 1))}
                  >-</button>
                  <span className="qty-val">{selectedQuantity}</span>
                  <button 
                    className="qty-btn" 
                    onClick={() => setSelectedQuantity(Math.min(stockCount || 10, selectedQuantity + 1))}
                  >+</button>
                </div>
              </div>
            </div>

            {/* Stock Level Feedback */}
            <div className="stock-status-row">
              {inStock ? (
                <span className="stock-in-stock">
                  In Stock {stockCount <= 5 && <span className="low-stock-alert">(Only {stockCount} left!)</span>}
                </span>
              ) : (
                <span className="stock-out-of-stock">Currently Out of Stock</span>
              )}
            </div>

            {/* Add to Cart Actions */}
            <div className="detail-actions">
              {inStock ? (
                <button className="btn btn-primary buy-now-btn" onClick={handleAddToCart}>
                  <ShoppingCart size={18} /> Add {selectedQuantity > 1 ? `${selectedQuantity} Items` : 'to Cart'}
                </button>
              ) : (
                <button className="btn btn-secondary buy-now-btn" disabled>
                  Out of Stock
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .detail-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .detail-modal-content {
          width: 100%;
          max-width: 960px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          padding: 32px;
          border-color: rgba(255, 255, 255, 0.15);
        }

        .close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
        }

        .detail-modal-body {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 32px;
        }

        .detail-image-section {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.03);
          border-radius: var(--radius-md);
          overflow: hidden;
          max-height: 480px;
        }

        .detail-badge {
          position: absolute;
          top: 16px;
          left: 16px;
        }

        .detail-main-image {
          width: 100%;
          height: auto;
          max-height: 400px;
          object-fit: cover;
          border-radius: var(--radius-md);
        }

        .detail-info-section {
          display: flex;
          flex-direction: column;
        }

        .detail-category {
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--primary-color);
          letter-spacing: 0.05em;
          margin-bottom: 8px;
        }

        .detail-title {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 12px;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .detail-rating-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }

        .detail-rating-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .detail-price {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 18px;
        }

        .detail-description {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .detail-features-list {
          margin-bottom: 24px;
        }

        .detail-features-list h4, .detail-specs-table h4 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 10px;
          color: var(--text-primary);
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .detail-features-list ul {
          list-style-type: none;
        }

        .detail-features-list li {
          font-size: 0.9rem;
          color: var(--text-secondary);
          position: relative;
          padding-left: 18px;
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .detail-features-list li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: var(--success-color);
          font-weight: bold;
        }

        .detail-specs-table {
          margin-bottom: 24px;
        }

        .specs-grid {
          display: grid;
          grid-template-columns: 1fr;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .spec-row {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          padding: 8px 12px;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.85rem;
        }

        .spec-row:last-child {
          border-bottom: none;
        }

        .spec-key {
          font-weight: 600;
          color: var(--text-secondary);
        }

        .spec-value {
          color: var(--text-primary);
        }

        .option-selectors {
          display: flex;
          gap: 24px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .selector-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .selector-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .selected-value {
          color: var(--text-primary);
          font-weight: 700;
        }

        .color-options {
          display: flex;
          gap: 8px;
        }

        .color-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          transition: transform var(--transition-fast), border-color var(--transition-fast);
        }

        .color-btn.active {
          border-color: var(--primary-color);
          transform: scale(1.1);
        }

        .quantity-counter {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          overflow: hidden;
          background: rgba(255, 255, 255, 0.03);
          width: fit-content;
        }

        .qty-btn {
          background: transparent;
          border: none;
          color: var(--text-primary);
          width: 36px;
          height: 36px;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background var(--transition-fast);
        }

        .qty-btn:hover {
          background: rgba(59, 130, 246, 0.1);
        }

        .qty-val {
          padding: 0 16px;
          font-weight: 600;
          min-width: 44px;
          text-align: center;
        }

        .stock-status-row {
          margin-bottom: 20px;
          font-size: 0.9rem;
        }

        .stock-in-stock {
          color: var(--success-color);
          font-weight: 600;
        }

        .low-stock-alert {
          color: var(--warning-color);
          font-weight: 700;
        }

        .stock-out-of-stock {
          color: var(--error-color);
          font-weight: 600;
        }

        .buy-now-btn {
          width: 100%;
          padding: 14px 28px;
          font-size: 1.05rem;
        }

        @media (max-width: 768px) {
          .detail-modal-body {
            grid-template-columns: 1fr;
          }
          .detail-modal-content {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}
