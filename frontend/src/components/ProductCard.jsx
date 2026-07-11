import React from 'react';
import { Star, ShoppingCart, Info, Eye } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onOpenDetail }) {
  const { id, name, price, category, rating, reviewsCount, image, badge, shortDescription, inStock } = product;

  return (
    <div className="glass-card product-card-container animate-fade-in">
      {/* Badge Banner */}
      {badge && (
        <span className={`badge product-badge ${badge.toLowerCase() === 'best seller' ? 'badge-primary' : 'badge-accent'}`}>
          {badge}
        </span>
      )}

      {/* Product Image Showcase */}
      <div className="product-image-wrapper" onClick={() => onOpenDetail(id)}>
        <img src={image} alt={name} className="product-card-image" />
        <div className="product-card-overlay">
          <button className="btn btn-secondary quick-view-btn" onClick={(e) => { e.stopPropagation(); onOpenDetail(id); }}>
            <Eye size={16} /> View Details
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="product-card-info">
        <span className="product-card-category">{category}</span>
        <h3 className="product-card-title" onClick={() => onOpenDetail(id)}>{name}</h3>
        <p className="product-card-desc">{shortDescription}</p>

        {/* Rating Row */}
        <div className="product-card-rating">
          <div className="rating-stars">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.floor(rating) ? "currentColor" : "none"} 
                stroke="currentColor" 
              />
            ))}
          </div>
          <span className="rating-text">{rating} ({reviewsCount})</span>
        </div>

        {/* Purchase Footer */}
        <div className="product-card-footer">
          <div className="product-card-price">${price.toFixed(2)}</div>
          
          {inStock ? (
            <button 
              className="btn btn-primary buy-btn"
              onClick={() => onAddToCart(product)}
              aria-label="Add to cart"
            >
              <ShoppingCart size={16} /> Add
            </button>
          ) : (
            <span className="out-of-stock-label">Sold Out</span>
          )}
        </div>
      </div>

      <style>{`
        .product-card-container {
          display: flex;
          flex-direction: column;
          height: 100%;
          position: relative;
          overflow: hidden;
        }

        .product-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 10;
        }

        .product-image-wrapper {
          position: relative;
          width: 100%;
          height: 220px;
          overflow: hidden;
          background: rgba(0,0,0,0.02);
          cursor: pointer;
        }

        .product-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }

        .product-card-overlay {
          position: absolute;
          inset: 0;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity var(--transition-normal);
        }

        .quick-view-btn {
          transform: translateY(12px);
          transition: transform var(--transition-normal);
          font-size: 0.85rem;
          padding: 8px 16px;
        }

        .product-image-wrapper:hover .product-card-image {
          transform: scale(1.08);
        }

        .product-image-wrapper:hover .product-card-overlay {
          opacity: 1;
        }

        .product-image-wrapper:hover .quick-view-btn {
          transform: translateY(0);
        }

        .product-card-info {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .product-card-category {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          margin-bottom: 6px;
          font-weight: 600;
        }

        .product-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
          cursor: pointer;
          transition: color var(--transition-fast);
          line-height: 1.3;
        }

        .product-card-title:hover {
          color: var(--primary-color);
        }

        .product-card-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 16px;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-card-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .rating-text {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .product-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 14px;
          margin-top: auto;
        }

        .product-card-price {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .buy-btn {
          padding: 8px 16px;
          font-size: 0.85rem;
        }

        .out-of-stock-label {
          font-size: 0.85rem;
          color: var(--text-muted);
          background: rgba(0, 0, 0, 0.05);
          padding: 6px 12px;
          border-radius: var(--radius-sm);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
