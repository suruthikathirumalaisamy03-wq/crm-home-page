import React, { useState } from 'react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    studioName: '',
    niche: 'wedding',
    password: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          studioName: '',
          niche: 'wedding',
          password: '',
        });
      }, 400);
    }, 2500);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} id="demo-modal" aria-hidden={!isOpen} onClick={handleOverlayClick}>
      <div className="modal-box">
        <button className="modal-close" id="close-demo-modal" onClick={onClose}>&times;</button>
        <div className="modal-header">
          <div className="modal-badge">14-DAY FREE DEMO</div>
          <h2 className="modal-title">Start Your Photography CRM Demo</h2>
          <p className="modal-sub">Set up your studio workspace in under 2 minutes. No credit card required.</p>
        </div>

        {!isSuccess ? (
          <form className="modal-form" id="demo-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="demo-name">Full Name</label>
                <input
                  type="text"
                  id="demo-name"
                  placeholder="Elena Vance"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="demo-email">Work Email</label>
                <input
                  type="email"
                  id="demo-email"
                  placeholder="elena@apertureluxe.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="demo-phone">Phone Number</label>
                <input
                  type="tel"
                  id="demo-phone"
                  placeholder="+1 (555) 234-5678"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="demo-studio">Studio Name</label>
                <input
                  type="text"
                  id="demo-studio"
                  placeholder="Aperture Luxe Photography"
                  required
                  value={formData.studioName}
                  onChange={(e) => setFormData({ ...formData, studioName: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="demo-type">Primary Photography Niche</label>
              <select
                id="demo-type"
                required
                value={formData.niche}
                onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
              >
                <option value="wedding">Wedding &amp; Couples Photography</option>
                <option value="portrait">Portrait &amp; Fashion Photography</option>
                <option value="event">Event &amp; Commercial Photography</option>
                <option value="family">Family &amp; Newborn Photography</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="demo-password">Create Password</label>
              <input
                type="password"
                id="demo-password"
                placeholder="••••••••••••"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-primary full-btn btn-hero-lg">
              <span>Create Account &amp; Launch Demo</span>
              <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <p className="modal-terms">By creating an account you agree to our Terms of Service &amp; Privacy Policy.</p>
          </form>
        ) : (
          <div className="modal-success" id="demo-success">
            <div className="success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3>Studio Demo Activated!</h3>
            <p>Preparing your Photography CRM workspace...</p>
          </div>
        )}
      </div>
    </div>
  );
};
