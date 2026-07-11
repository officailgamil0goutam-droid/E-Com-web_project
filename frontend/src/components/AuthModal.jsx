import React, { useState } from 'react';
import { X, Lock, Mail, User, Sparkles, AlertCircle } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const url = isLogin 
      ? 'http://localhost:5000/api/auth/login' 
      : 'http://localhost:5000/api/auth/signup';

    const payload = isLogin 
      ? { email, password } 
      : { email, password, fullName };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        // Save to localStorage
        localStorage.setItem('aura_token', data.token);
        localStorage.setItem('aura_user', JSON.stringify(data.user));
        
        onLoginSuccess(data.user);
        onClose();
        // Clear fields
        setEmail('');
        setPassword('');
        setFullName('');
      } else {
        setError(data.error || 'Authentication failed. Please try again.');
      }
    } catch (err) {
      setError('Connection error. Is the backend server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-modal-backdrop animate-backdrop-fade" onClick={onClose}>
      <div className="glass-panel auth-modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button className="btn-icon auth-close-btn" onClick={onClose} aria-label="Close authentication">
          <X size={18} />
        </button>

        {/* Brand visual header */}
        <div className="auth-header">
          <Sparkles className="auth-sparkle" size={24} />
          <h3>{isLogin ? 'Welcome Back' : 'Create Account'}</h3>
          <p>{isLogin ? 'Sign in to access your orders and dashboard' : 'Join Aura Tech for a personalized shopping experience'}</p>
        </div>

        {error && (
          <div className="auth-error-banner animate-fade-in">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <User className="input-field-icon" size={16} />
                <input 
                  type="text" 
                  required 
                  placeholder="Jane Doe" 
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail className="input-field-icon" size={16} />
              <input 
                type="email" 
                required 
                placeholder="user@aura.tech" 
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock className="input-field-icon" size={16} />
              <input 
                type="password" 
                required 
                placeholder="••••••••" 
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary auth-submit-btn" disabled={loading}>
            {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <div className="auth-footer">
          <span>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              className="auth-toggle-btn"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
            >
              {isLogin ? 'Create one now' : 'Sign in here'}
            </button>
          </span>
          {isLogin && (
            <div className="demo-credentials">
              <span>Demo Login: <strong>user@aura.tech</strong> / <strong>password123</strong></span>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .auth-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 110;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .auth-modal-content {
          width: 100%;
          max-width: 440px;
          position: relative;
          padding: 32px;
          border-color: rgba(255, 255, 255, 0.15);
        }

        .auth-close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 24px;
        }

        .auth-sparkle {
          color: var(--accent-color);
          margin-bottom: 12px;
        }

        .auth-header h3 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .auth-header p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .auth-error-banner {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.15);
          color: var(--error-color);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          font-size: 0.82rem;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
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

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-field-icon {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon input {
          width: 100%;
          padding: 10px 14px 10px 38px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
          outline: none;
          font-size: 0.95rem;
          transition: all var(--transition-fast);
        }

        .input-with-icon input:focus {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
        }

        .auth-submit-btn {
          width: 100%;
          margin-top: 8px;
          padding: 12px;
          font-size: 1rem;
        }

        .auth-footer {
          margin-top: 24px;
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .auth-toggle-btn {
          border: none;
          background: transparent;
          color: var(--primary-color);
          font-weight: 600;
          cursor: pointer;
          margin-left: 6px;
          text-decoration: underline;
        }

        .auth-toggle-btn:hover {
          color: var(--primary-hover);
        }

        .demo-credentials {
          font-size: 0.78rem;
          background: rgba(59, 130, 246, 0.06);
          padding: 8px;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
        }

        .demo-credentials strong {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}
