import React from 'react';
import { ShoppingCart, Sun, Moon, Search, Mountain, User } from 'lucide-react';

export default function Navbar({ 
  theme, 
  setTheme, 
  searchQuery, 
  setSearchQuery, 
  activeCategory, 
  setActiveCategory, 
  cartCount, 
  setIsCartOpen,
  isCartBumped,
  currentUser,
  onOpenAuth,
  onOpenDashboard
}) {
  const categories = ["All", "Audio", "Wearables", "Computing", "Smart Home"];

  return (
    <header className="glass-panel sticky-header">
      <div className="container nav-container">
        {/* Brand Logo */}
        <div className="brand-logo" onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}>
          <Mountain className="brand-icon" size={28} />
          <span className="brand-name">PINNACL<span className="brand-accent">.TECH</span></span>
        </div>

        {/* Search Bar */}
        <div className="search-wrapper">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search premium electronics..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery("")}>&times;</button>
          )}
        </div>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Theme Toggle */}
          <button 
            className="btn-icon" 
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Cart Icon Toggle */}
          <button 
            className={`btn-icon cart-trigger ${isCartBumped ? 'cart-bump' : ''}`}
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="cart-badge-count">{cartCount}</span>
            )}
          </button>

          {/* Auth Trigger / User Avatar */}
          {currentUser ? (
            <button 
              className="user-profile-badge-nav"
              onClick={onOpenDashboard}
              title="Open Account Dashboard"
            >
              <span className="user-initials-nav">
                {currentUser.fullName ? currentUser.fullName.split(' ').map(n=>n[0]).join('') : 'U'}
              </span>
            </button>
          ) : (
            <button 
              className="btn btn-secondary signin-nav-btn"
              onClick={onOpenAuth}
            >
              <User size={16} /> Sign In
            </button>
          )}
        </div>
      </div>

      {/* Category Sub-navigation */}
      <div className="category-subnav">
        <div className="container category-container">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSearchQuery(""); // Clear search when choosing category
              }}
              className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .sticky-header {
          position: sticky;
          top: 0;
          z-index: 50;
          border-radius: 0 0 var(--radius-lg) var(--radius-lg);
          border-top: none;
          margin-bottom: 24px;
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
          gap: 20px;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }

        .brand-icon {
          color: var(--primary-color);
        }

        .brand-name {
          font-weight: 800;
          font-size: 1.4rem;
          letter-spacing: -0.02em;
          background: linear-gradient(135deg, var(--text-primary) 30%, var(--primary-color) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-accent {
          color: var(--primary-color);
          -webkit-text-fill-color: var(--primary-color);
        }

        .search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          flex: 1;
          max-width: 480px;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 10px 40px 10px 40px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
          outline: none;
          font-size: 0.95rem;
          transition: all var(--transition-fast);
        }

        .search-input:focus {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
          background: rgba(255, 255, 255, 0.09);
        }

        .clear-search-btn {
          position: absolute;
          right: 14px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-size: 1.2rem;
          cursor: pointer;
          line-height: 1;
        }

        .clear-search-btn:hover {
          color: var(--text-primary);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cart-trigger {
          position: relative;
        }

        .cart-badge-count {
          position: absolute;
          top: -4px;
          right: -4px;
          background: var(--accent-gradient);
          color: white;
          font-size: 0.7rem;
          font-weight: 700;
          min-width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2px;
          border: 2px solid var(--panel-bg);
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }

        .signin-nav-btn {
          font-size: 0.85rem;
          padding: 8px 16px;
        }

        .user-profile-badge-nav {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--primary-gradient);
          color: white;
          font-weight: 700;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: 2px solid var(--panel-border);
          box-shadow: 0 4px 10px rgba(59,130,246,0.25);
          transition: transform var(--transition-fast);
        }

        .user-profile-badge-nav:hover {
          transform: scale(1.05);
        }

        .category-subnav {
          border-top: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.02);
          overflow-x: auto;
        }

        .category-container {
          display: flex;
          gap: 8px;
          padding: 8px 24px;
        }

        .category-tab {
          background: transparent;
          border: none;
          padding: 8px 16px;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .category-tab:hover {
          color: var(--text-primary);
          background: rgba(59, 130, 246, 0.06);
        }

        .category-tab.active {
          color: var(--primary-color);
          background: rgba(59, 130, 246, 0.12);
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .search-wrapper {
            order: 3;
            max-width: 100%;
            margin-top: 8px;
          }
          
          .nav-container {
            flex-wrap: wrap;
            height: auto;
            padding-top: 12px;
            padding-bottom: 12px;
          }
        }
      `}</style>
    </header>
  );
}
