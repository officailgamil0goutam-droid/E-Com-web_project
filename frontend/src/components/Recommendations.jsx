import React from 'react';
import { Sparkles, Eye, ShoppingCart } from 'lucide-react';

export default function Recommendations({ recommendedProducts, onAddToCart, onOpenDetail }) {
  if (!recommendedProducts || recommendedProducts.length === 0) return null;

  return (
    <div className="recommendations-wrapper animate-fade-in">
      <div className="rec-header">
        <Sparkles className="rec-icon" size={20} />
        <h3>Recommended For You</h3>
      </div>

      <div className="rec-grid">
        {recommendedProducts.map((product) => (
          <div key={product.id} className="glass-card rec-card">
            <div className="rec-img-wrapper" onClick={() => onOpenDetail(product.id)}>
              <img src={product.image} alt={product.name} className="rec-img" />
              <div className="rec-overlay">
                <button className="btn-icon rec-overlay-btn" onClick={() => onOpenDetail(product.id)} title="View specs">
                  <Eye size={16} />
                </button>
              </div>
            </div>
            
            <div className="rec-details">
              <span className="rec-category">{product.category}</span>
              <h4 className="rec-name" onClick={() => onOpenDetail(product.id)}>{product.name}</h4>
              
              <div className="rec-footer">
                <span className="rec-price">${product.price.toFixed(2)}</span>
                {product.inStock ? (
                  <button 
                    className="btn btn-primary rec-buy-btn"
                    onClick={() => onAddToCart(product)}
                    title="Add to cart"
                  >
                    <ShoppingCart size={14} /> Add
                  </button>
                ) : (
                  <span className="rec-soldout">Sold Out</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .recommendations-wrapper {
          margin-top: 56px;
          margin-bottom: 56px;
        }

        .rec-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 24px;
        }

        .rec-icon {
          color: var(--accent-color);
        }

        .rec-header h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .rec-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .rec-card {
          display: flex;
          flex-direction: column;
          border-radius: var(--radius-md);
          overflow: hidden;
          height: 100%;
        }

        .rec-img-wrapper {
          position: relative;
          height: 140px;
          background: rgba(0,0,0,0.02);
          overflow: hidden;
          cursor: pointer;
        }

        .rec-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-normal);
        }

        .rec-overlay {
          position: absolute;
          inset: 0;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity var(--transition-fast);
        }

        .rec-img-wrapper:hover .rec-img {
          transform: scale(1.05);
        }

        .rec-img-wrapper:hover .rec-overlay {
          opacity: 1;
        }

        .rec-overlay-btn {
          width: 36px;
          height: 36px;
          background: var(--panel-bg);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
        }

        .rec-details {
          padding: 14px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .rec-category {
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .rec-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
          cursor: pointer;
          transition: color var(--transition-fast);
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .rec-name:hover {
          color: var(--primary-color);
        }

        .rec-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 10px;
          border-top: 1px solid var(--border-color);
        }

        .rec-price {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .rec-buy-btn {
          padding: 6px 12px;
          font-size: 0.75rem;
          gap: 4px;
        }

        .rec-soldout {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}
