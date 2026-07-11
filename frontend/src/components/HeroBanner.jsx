import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

export default function HeroBanner({ onExploreProduct }) {
  // AeroSound Pro ANC is our hero product
  const heroProductId = "aerosound-pro";

  return (
    <div className="glass-panel hero-section animate-fade-in">
      <div className="hero-content">
        <span className="badge badge-accent hero-badge">Flagship Audio</span>
        <h1 className="hero-title">
          Sound Reimagined.<br />
          <span className="gradient-text">AeroSound Pro.</span>
        </h1>
        <p className="hero-desc">
          Immerse yourself in pure high-fidelity sound. Features industry-leading Active Noise Cancellation (ANC), 50 hours of wireless listening, and supreme memory foam comfort.
        </p>
        
        <div className="hero-meta">
          <div className="hero-rating">
            <div className="rating-stars">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
            </div>
            <span className="hero-rating-text">4.8 (124 reviews)</span>
          </div>
          <div className="hero-price">$299.99</div>
        </div>

        <div className="hero-actions">
          <button 
            className="btn btn-primary" 
            onClick={() => onExploreProduct(heroProductId)}
          >
            Explore Specs <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="glow-backdrop"></div>
        <img 
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80" 
          alt="AeroSound Pro ANC" 
          className="hero-image"
        />
      </div>

      <style>{`
        .hero-section {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          align-items: center;
          padding: 48px;
          margin-bottom: 40px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, var(--panel-bg) 0%, rgba(59, 130, 246, 0.03) 100%);
          border-color: rgba(59, 130, 246, 0.1);
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          z-index: 2;
        }

        .hero-badge {
          margin-bottom: 16px;
        }

        .hero-title {
          font-size: 3rem;
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -0.03em;
          margin-bottom: 16px;
          color: var(--text-primary);
        }

        .gradient-text {
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-desc {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 500px;
          margin-bottom: 24px;
        }

        .hero-meta {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }

        .hero-rating {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hero-rating-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .hero-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .hero-actions {
          display: flex;
          gap: 16px;
        }

        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          min-height: 320px;
        }

        .glow-backdrop {
          position: absolute;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59,130,246,0.2) 0%, rgba(236,72,153,0.05) 70%, transparent 100%);
          filter: blur(40px);
          z-index: 0;
          animation: floatGlow 8s infinite alternate ease-in-out;
        }

        .hero-image {
          width: 85%;
          max-width: 320px;
          object-fit: cover;
          border-radius: var(--radius-lg);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          transform: rotate(-5deg);
          transition: transform var(--transition-normal);
          z-index: 1;
        }

        .hero-section:hover .hero-image {
          transform: rotate(0deg) scale(1.03);
        }

        @keyframes floatGlow {
          0% { transform: translateY(-10px) scale(0.95); }
          100% { transform: translateY(10px) scale(1.05); }
        }

        @media (max-width: 992px) {
          .hero-section {
            grid-template-columns: 1fr;
            padding: 32px;
            gap: 40px;
          }
          
          .hero-title {
            font-size: 2.3rem;
          }

          .hero-visual {
            min-height: 260px;
          }
        }
      `}</style>
    </div>
  );
}
