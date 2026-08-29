import React, { useState, useEffect, useRef } from 'react';
import { SolarSystem } from './SolarSystem';

interface HeroProps {
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemo, onOpenLogin }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = 500;
    const duration = 1500;
    const stepTime = 20;
    const stepCount = Math.ceil(target / (duration / stepTime));

    const element = counterRef.current;
    if (!element) return;

    let hasAnimated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            let current = 0;
            const timer = setInterval(() => {
              current += stepCount;
              if (current >= target) {
                setCount(target);
                clearInterval(timer);
              } else {
                setCount(current);
              }
            }, stepTime);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="hero-section" id="home">
      <div className="hero-container">
        {/* Left Column: Hero Content */}
        <div className="hero-content">
          {/* Eyebrow Badge Pill */}
          <div className="hero-eyebrow">
            <span className="eyebrow-dot"></span>
            <span className="eyebrow-text">PHOTOGRAPHY BUSINESS CRM</span>
          </div>

          {/* Main Headline with Gradient Shimmer Word */}
          <h1 className="hero-headline">
            Everything Your <span className="text-accent">Photography</span> Business Needs.
          </h1>

          {/* Supporting Text */}
          <p className="hero-description">
            Manage clients, bookings, galleries, payments and your entire photography workflow — all in one unified, luxury platform.
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="hero-ctas">
            <button className="btn-primary btn-hero-lg demo-trigger" id="hero-demo-btn" onClick={onOpenDemo}>
              <span className="btn-glow"></span>
              <span className="btn-text">Start Free Demo</span>
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            <button className="btn-ghost btn-hero-lg" id="hero-login-btn" onClick={onOpenLogin}>
              <span>Login</span>
            </button>
          </div>

          {/* Microcopy Trust Indicators */}
          <div className="hero-microcopy">
            <span className="micro-item">
              <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              No credit card required
            </span>
            <span className="micro-divider">•</span>
            <span className="micro-item">
              <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Quick 2-minute setup
            </span>
          </div>

          {/* Social Proof Strip */}
          <div className="hero-social-proof" ref={counterRef}>
            <div className="avatar-stack">
              <div className="avatar-bubble av-1">EV</div>
              <div className="avatar-bubble av-2">MS</div>
              <div className="avatar-bubble av-3">SK</div>
              <div className="avatar-bubble av-4">+</div>
            </div>
            <div className="proof-text-group">
              <div className="stars-row">★★★★★</div>
              <div className="proof-label">
                Trusted by <span className="counter-num">{count.toLocaleString()}</span>+ Photography Studios
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Photography CRM Solar System Visual */}
        <SolarSystem />
      </div>
    </main>
  );
};
