import React, { useState } from 'react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToDemo: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSwitchToDemo }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
      setTimeout(() => {
        setIsSuccess(false);
        setEmail('');
        setPassword('');
      }, 400);
    }, 2000);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} id="login-modal" aria-hidden={!isOpen} onClick={handleOverlayClick}>
      <div className="modal-box">
        <button className="modal-close" id="close-login-modal" onClick={onClose}>&times;</button>
        <div className="modal-header">
          <div className="modal-badge">STUDIO PORTAL</div>
          <h2 className="modal-title">Welcome Back to Your Studio</h2>
          <p className="modal-sub">Log in to manage your clients, bookings, and galleries.</p>
        </div>

        {!isSuccess ? (
          <form className="modal-form" id="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Studio Email</label>
              <input
                type="email"
                id="login-email"
                placeholder="studio@photographycrm.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                type="password"
                id="login-password"
                placeholder="••••••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="form-options">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                /> Remember studio session
              </label>
              <a href="#forgot" className="forgot-link" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
            </div>

            <button type="submit" className="btn-primary full-btn btn-hero-lg">
              <span>Log In to Studio Dashboard</span>
            </button>

            <div className="modal-footer-switch">
              <span>Don't have a studio workspace?</span>
              <a href="#demo" id="switch-to-demo" onClick={(e) => { e.preventDefault(); onSwitchToDemo(); }}>Start Free Demo</a>
            </div>
          </form>
        ) : (
          <div className="modal-success" id="login-success">
            <div className="success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3>Welcome Back, Studio Owner!</h3>
            <p>Redirecting to your CRM command center...</p>
          </div>
        )}
      </div>
    </div>
  );
};
