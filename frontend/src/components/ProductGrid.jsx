import React from 'react';
import ProductCard from './ProductCard';
import { PackageX } from 'lucide-react';

export default function ProductGrid({ products, loading, onAddToCart, onOpenDetail }) {
  if (loading) {
    return (
      <div className="product-grid-loading">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass-card skeleton-card">
            <div className="skeleton-image"></div>
            <div className="skeleton-info">
              <div className="skeleton-line skeleton-title"></div>
              <div className="skeleton-line skeleton-desc"></div>
              <div className="skeleton-line skeleton-price"></div>
            </div>
          </div>
        ))}
        <style>{`
          .product-grid-loading {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 24px;
            width: 100%;
          }
          .skeleton-card {
            height: 380px;
            pointer-events: none;
          }
          .skeleton-image {
            width: 100%;
            height: 220px;
            background: rgba(255,255,255,0.06);
            position: relative;
            overflow: hidden;
          }
          .skeleton-info {
            padding: 20px;
          }
          .skeleton-line {
            background: rgba(255,255,255,0.06);
            margin-bottom: 12px;
            border-radius: 4px;
            position: relative;
            overflow: hidden;
          }
          .skeleton-title {
            width: 70%;
            height: 20px;
          }
          .skeleton-desc {
            width: 90%;
            height: 14px;
          }
          .skeleton-price {
            width: 40%;
            height: 24px;
            margin-top: 20px;
          }
          
          /* Shimmer animation */
          .skeleton-image::after,
          .skeleton-line::after {
            content: "";
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            transform: translateX(-100%);
            background-image: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(255, 255, 255, 0.05) 20%,
              rgba(255, 255, 255, 0.1) 60%,
              rgba(255, 255, 255, 0) 100%
            );
            animation: shimmer 1.5s infinite;
          }
          @keyframes shimmer {
            100% {
              transform: translateX(100%);
            }
          }
        `}</style>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="glass-panel no-products-card animate-fade-in">
        <PackageX className="no-products-icon" size={48} />
        <h3 className="no-products-title">No products found</h3>
        <p className="no-products-desc">We couldn't find any products matching your search criteria or category filter. Try clearing filters or checking your spelling.</p>
        <style>{`
          .no-products-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 60px 24px;
            width: 100%;
            border-color: var(--border-color);
          }
          .no-products-icon {
            color: var(--text-muted);
            margin-bottom: 16px;
          }
          .no-products-title {
            font-size: 1.4rem;
            font-weight: 700;
            color: var(--text-primary);
            margin-bottom: 8px;
          }
          .no-products-desc {
            color: var(--text-secondary);
            max-width: 420px;
            font-size: 0.95rem;
            line-height: 1.5;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="product-grid-layout">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart}
          onOpenDetail={onOpenDetail}
        />
      ))}
      <style>{`
        .product-grid-layout {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
          width: 100%;
        }
      `}</style>
    </div>
  );
}
