import React, { useState, useEffect, useRef } from 'react';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo, onOpenLogin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const activeLink = activeLinkRef.current;
    const indicator = indicatorRef.current;
    if (activeLink && indicator) {
      indicator.style.left = `${activeLink.offsetLeft}px`;
      indicator.style.width = `${activeLink.offsetWidth}px`;
    }
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        {/* Brand Logo */}
        <a href="#home" className="nav-logo">
          <div className="logo-icon-wrap">
            <svg className="aperture-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <circle cx="12" cy="12" r="9" />
              <path d="M14.31 8l5.74 9.94" />
              <path d="M9.69 8h11.48" />
              <path d="M7.38 12l5.74-9.94" />
              <path d="M9.69 16L3.95 6.06" />
              <path d="M14.31 16H2.83" />
              <path d="M16.62 12l-5.74 9.94" />
            </svg>
            <div className="logo-sparkle"></div>
          </div>
          <span className="logo-text">Photography<span className="logo-dot">.</span>CRM</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="nav-links">
          <a href="#home" className="nav-link active" ref={activeLinkRef}>Home</a>
          <div className="nav-indicator" id="nav-indicator" ref={indicatorRef}></div>
        </nav>

        {/* Right CTAs */}
        <div className="nav-actions">
          <button className="btn-ghost nav-login" id="nav-login-btn" onClick={onOpenLogin}>Login</button>
          <button className="btn-primary nav-demo" id="nav-demo-btn" onClick={onOpenDemo}>
            <span>Start Free Demo</span>
            <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="mobile-toggle"
          id="mobile-toggle"
          aria-label="Toggle Navigation Menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} id="mobile-menu">
        <nav className="mobile-nav-links">
          <a href="#home" className="mobile-link active" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
        </nav>
        <div className="mobile-actions">
          <button className="btn-ghost" id="mobile-login-btn" onClick={() => { setIsMobileMenuOpen(false); onOpenLogin(); }}>Login</button>
          <button className="btn-primary" id="mobile-demo-btn" onClick={() => { setIsMobileMenuOpen(false); onOpenDemo(); }}>Start Free Demo</button>
        </div>
      </div>
    </header>
  );
};
