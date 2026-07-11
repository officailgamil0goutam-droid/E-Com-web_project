import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ProductGrid from './components/ProductGrid';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import Recommendations from './components/Recommendations';
import AuthModal from './components/AuthModal';
import DashboardModal from './components/DashboardModal';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState('dark'); // Sleek dark mode by default
  const [products, setProducts] = useState([]);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  // User Session state
  const [currentUser, setCurrentUser] = useState(null);
  
  // Cart state
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCartBumped, setIsCartBumped] = useState(false);

  // Modals state
  const [activeDetailProductId, setActiveDetailProductId] = useState(null);
  const [activeDetailProduct, setActiveDetailProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // Load user session from local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('aura_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (err) {
        console.error('Error loading session:', err);
      }
    }
  }, []);

  // Apply dark/light theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // 1. Fetch products from API based on query category and search filters
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = 'http://localhost:5000/api/products';
        const params = [];
        if (activeCategory !== 'All') {
          params.push(`category=${encodeURIComponent(activeCategory)}`);
        }
        if (searchQuery) {
          params.push(`search=${encodeURIComponent(searchQuery)}`);
        }
        if (params.length > 0) {
          url += `?${params.join('&')}`;
        }
        
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products from backend:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [activeCategory, searchQuery]);

  // 2. Fetch specific product detailed specs when details modal is triggered
  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!activeDetailProductId) {
        setActiveDetailProduct(null);
        return;
      }
      try {
        const res = await fetch(`http://localhost:5000/api/products/${activeDetailProductId}`);
        const data = await res.json();
        setActiveDetailProduct(data);
      } catch (err) {
        console.error('Error fetching product details:', err);
      }
    };

    fetchProductDetails();
  }, [activeDetailProductId]);

  // 3. Fetch smart product recommendations from API dynamically when cart changes or detail page changes
  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const payload = {};
        if (activeDetailProductId) {
          payload.productId = activeDetailProductId;
        } else if (cartItems.length > 0) {
          payload.cartItems = cartItems.map(item => ({
            id: item.id,
            category: item.category,
            price: item.price
          }));
        }

        const res = await fetch('http://localhost:5000/api/recommendations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        
        // Exclude product that is currently open in detail modal from recommendations list
        const filteredRecs = activeDetailProductId 
          ? data.filter(p => p.id !== activeDetailProductId)
          : data;

        setRecommendedProducts(filteredRecs);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
      }
    };

    fetchRecommendations();
  }, [cartItems, activeDetailProductId]);

  // --- Cart Actions ---
  const handleAddToCart = (product) => {
    const quantity = product.quantity || 1;
    const selectedColor = product.selectedColor || 'Default';

    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex(
        (item) => item.id === product.id && item.selectedColor === selectedColor
      );

      if (existingIdx > -1) {
        const newItems = [...prevItems];
        newItems[existingIdx].quantity += quantity;
        return newItems;
      } else {
        return [...prevItems, { ...product, quantity, selectedColor }];
      }
    });

    setIsCartBumped(true);
    setTimeout(() => setIsCartBumped(false), 400);
  };

  const handleUpdateCartQty = (id, color, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(id, color);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.selectedColor === color
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveFromCart = (id, color) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.id === id && item.selectedColor === color))
    );
  };

  const handleCheckoutSuccess = (invoice) => {
    setCartItems([]);
    
    // Auto-update saved user data in state if address changed at checkout
    if (currentUser) {
      const token = localStorage.getItem('aura_token');
      // Fetch latest profile status to sync saved address details
      fetchProfileSync(token);
    }
  };

  const fetchProfileSync = async (token) => {
    try {
      // In checkout success we update user profile, sync is handled by updates
      const updatedUserStr = localStorage.getItem('aura_user');
      if (updatedUserStr) {
        setCurrentUser(JSON.parse(updatedUserStr));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('aura_token');
    localStorage.removeItem('aura_user');
    setCurrentUser(null);
  };

  return (
    <div className="app-wrapper">
      <Navbar 
        theme={theme}
        setTheme={setTheme}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        setIsCartOpen={setIsCartOpen}
        isCartBumped={isCartBumped}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
      />

      <main className="container main-content-container">
        {/* Banner only visible on All category and no active search query */}
        {!searchQuery && activeCategory === 'All' && (
          <HeroBanner 
            onExploreProduct={(id) => setActiveDetailProductId(id)} 
          />
        )}

        <div className="shop-section">
          <div className="section-title-wrapper">
            <h2>
              {searchQuery ? `Search Results for "${searchQuery}"` : `${activeCategory} Products`}
            </h2>
            <span className="products-count-label">{products.length} Items Available</span>
          </div>

          <ProductGrid 
            products={products}
            loading={loading}
            onAddToCart={handleAddToCart}
            onOpenDetail={(id) => setActiveDetailProductId(id)}
          />
        </div>

        {/* Dynamic Recommendations Shelf */}
        <Recommendations 
          recommendedProducts={recommendedProducts}
          onAddToCart={handleAddToCart}
          onOpenDetail={(id) => setActiveDetailProductId(id)}
        />
      </main>

      {/* Product Specs Detail Modal */}
      {activeDetailProductId && activeDetailProduct && (
        <ProductDetailModal 
          product={activeDetailProduct}
          onClose={() => setActiveDetailProductId(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer Panel */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Simulated Checkout Modal */}
      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onCheckoutSuccess={handleCheckoutSuccess}
        currentUser={currentUser}
      />

      {/* Authentication Modal */}
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(user) => setCurrentUser(user)}
      />

      {/* User Account Dashboard Modal */}
      <DashboardModal 
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        user={currentUser}
        onLogout={handleLogout}
        onAddressUpdate={(user) => setCurrentUser(user)}
      />

      {/* Sleek Footer */}
      <footer className="glass-panel app-footer">
        <div className="container footer-container">
          <p>© 2026 PINNACL TECH INC. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#support">Help & Support</a>
          </div>
        </div>
      </footer>

      <style>{`
        .app-wrapper {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .main-content-container {
          flex: 1;
          padding-bottom: 40px;
        }

        .shop-section {
          margin-bottom: 40px;
        }

        .section-title-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 12px;
        }

        .section-title-wrapper h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .products-count-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .app-footer {
          margin-top: auto;
          border-radius: var(--radius-lg) var(--radius-lg) 0 0;
          border-bottom: none;
          border-left: none;
          border-right: none;
          padding: 24px 0;
        }

        .footer-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .footer-links {
          display: flex;
          gap: 20px;
        }

        .footer-links a {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--primary-color);
        }

        @media (max-width: 576px) {
          .footer-container {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}
