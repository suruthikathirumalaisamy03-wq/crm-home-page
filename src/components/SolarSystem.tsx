import React, { useEffect, useRef } from 'react';

interface PlanetState {
  id: string;
  rx: number;
  ry: number;
  angle: number;
  speed: number;
  hovered: boolean;
  el: HTMLElement | null;
}

interface SatelliteDot {
  rx: number;
  ry: number;
  angle: number;
  speed: number;
  el: HTMLDivElement;
}

export const SolarSystem: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const systemRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const solarSystem = systemRef.current;
    if (!stage || !solarSystem) return;

    let animationFrameId: number;

    const getOrbitScaleFactor = () => {
      const width = window.innerWidth;
      if (width < 768) return 0.58;
      if (width < 1024) return 0.78;
      if (width < 1280) return 0.88;
      return 1.0;
    };

    const planetConfigs = [
      { id: 'planet-1', rx: 190, ry: 110, angle: 0.1, speed: 0.0050 },
      { id: 'planet-2', rx: 275, ry: 160, angle: 1.25, speed: 0.0038 },
      { id: 'planet-3', rx: 275, ry: 160, angle: 4.20, speed: 0.0038 },
      { id: 'planet-4', rx: 355, ry: 210, angle: 2.50, speed: 0.0028 },
      { id: 'planet-5', rx: 355, ry: 210, angle: 5.60, speed: 0.0028 },
      { id: 'planet-6', rx: 190, ry: 110, angle: 3.25, speed: 0.0050 },
    ];

    const planets: PlanetState[] = planetConfigs.map((cfg) => ({
      ...cfg,
      hovered: false,
      el: document.getElementById(cfg.id),
    }));

    const cleanups: (() => void)[] = [];

    planets.forEach((planet) => {
      if (planet.el) {
        const onEnter = () => { planet.hovered = true; };
        const onLeave = () => { planet.hovered = false; };
        planet.el.addEventListener('mouseenter', onEnter);
        planet.el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          planet.el?.removeEventListener('mouseenter', onEnter);
          planet.el?.removeEventListener('mouseleave', onLeave);
        });
      }
    });

    const floatingCards = document.querySelectorAll<HTMLElement>('.floating-story-card');

    const satelliteDots: SatelliteDot[] = [];
    const satelliteConfig = [
      { rx: 190, ry: 110, angle: 2.1, speed: 0.008 },
      { rx: 275, ry: 160, angle: 5.4, speed: 0.006 },
      { rx: 355, ry: 210, angle: 0.8, speed: 0.004 },
    ];

    satelliteConfig.forEach((cfg) => {
      const dot = document.createElement('div');
      dot.className = 'moving-satellite-dot';
      solarSystem.appendChild(dot);
      satelliteDots.push({ ...cfg, el: dot });
      cleanups.push(() => {
        if (solarSystem.contains(dot)) {
          solarSystem.removeChild(dot);
        }
      });
    });

    let mouseX = 0;
    let mouseY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const stageRect = stage.getBoundingClientRect();
      const centerX = stageRect.left + stageRect.width / 2;
      const centerY = stageRect.top + stageRect.height / 2;

      mouseX = (e.clientX - centerX) / (window.innerWidth / 2);
      mouseY = (e.clientY - centerY) / (window.innerHeight / 2);

      targetTiltY = mouseX * 8;
      targetTiltX = -mouseY * 8;
    };

    window.addEventListener('mousemove', handleMouseMove);
    cleanups.push(() => window.removeEventListener('mousemove', handleMouseMove));

    const animateOrbits = () => {
      const scaleFactor = getOrbitScaleFactor();

      currentTiltX += (targetTiltX - currentTiltX) * 0.05;
      currentTiltY += (targetTiltY - currentTiltY) * 0.05;

      solarSystem.style.transform = `rotateX(${currentTiltX}deg) rotateY(${currentTiltY}deg)`;

      floatingCards.forEach((card) => {
        const depth = parseFloat(card.getAttribute('data-depth') || '0.3');
        const cardX = mouseX * 22 * depth;
        const cardY = mouseY * 22 * depth;
        card.style.transform = `translate3d(${cardX}px, ${cardY}px, 0px)`;
      });

      satelliteDots.forEach((sat) => {
        sat.angle += sat.speed;
        const sx = Math.cos(sat.angle) * (sat.rx * scaleFactor);
        const sy = Math.sin(sat.angle) * (sat.ry * scaleFactor);
        sat.el.style.transform = `translate3d(${sx}px, ${sy}px, 60px)`;
      });

      planets.forEach((planet) => {
        if (!planet.el) return;

        if (!planet.hovered) {
          planet.angle += planet.speed;
          if (planet.angle > Math.PI * 2) planet.angle -= Math.PI * 2;
        }

        const currentRx = planet.rx * scaleFactor;
        const currentRy = planet.ry * scaleFactor;

        const x = Math.cos(planet.angle) * currentRx;
        const y = Math.sin(planet.angle) * currentRy;

        const sinVal = Math.sin(planet.angle);

        let zIndex = 50;
        let scale = 1.0;
        let opacity = 1.0;
        let blurVal = 0;

        if (sinVal >= 0) {
          zIndex = Math.round(100 + sinVal * 120);
          scale = 0.88 + 0.22 * sinVal;
          opacity = 0.82 + 0.18 * sinVal;
        } else {
          const absSin = Math.abs(sinVal);
          zIndex = Math.round(40 - absSin * 30);
          scale = 0.88 - 0.18 * absSin;
          opacity = 0.82 - 0.32 * absSin;
          if (absSin > 0.4) blurVal = 1.2;
        }

        planet.el.style.zIndex = `${zIndex}`;
        planet.el.style.opacity = `${opacity}`;
        planet.el.style.filter = blurVal > 0 ? `blur(${blurVal}px)` : 'none';
        planet.el.style.transform = `translate3d(${x}px, ${y}px, 0px) scale(${scale})`;
      });

      animationFrameId = requestAnimationFrame(animateOrbits);
    };

    animationFrameId = requestAnimationFrame(animateOrbits);

    return () => {
      cancelAnimationFrame(animationFrameId);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="hero-visual" id="solar-stage" ref={stageRef}>
      {/* EXPLICIT DARK RADIAL SPACE WINDOW ZONE WITH TWINKLING STARS & NEBULAS */}
      <div className="space-window-box">
        {/* Distant Soft-Glow Nebulas */}
        <div className="nebula-orb nebula-violet"></div>
        <div className="nebula-orb nebula-amber"></div>
        <div className="nebula-orb nebula-pink"></div>

        {/* Visible Twinkling Starfield Layer */}
        <div className="starfield-layer" id="starfield-space-window">
          <span className="sparkle-star" style={{ top: '12%', left: '18%', animationDelay: '0.2s' }}>✦</span>
          <span className="sparkle-star" style={{ top: '22%', right: '15%', animationDelay: '0.8s' }}>✦</span>
          <span className="sparkle-star" style={{ top: '68%', left: '12%', animationDelay: '1.4s' }}>✦</span>
          <span className="sparkle-star" style={{ top: '78%', right: '22%', animationDelay: '0.5s' }}>✦</span>
          <span className="sparkle-star" style={{ top: '42%', right: '8%', animationDelay: '1.1s' }}>✦</span>

          <svg className="aperture-star" style={{ top: '18%', right: '32%' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" /><path d="M14.31 8l5.74 9.94" /><path d="M9.69 8h11.48" />
          </svg>
          <svg className="aperture-star" style={{ top: '72%', left: '35%' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" /><path d="M7.38 12l5.74-9.94" /><path d="M9.69 16L3.95 6.06" />
          </svg>

          <div className="twinkle-star" style={{ width: 2, height: 2, top: '8%', left: '15%', animationDelay: '0.1s' }}></div>
          <div className="twinkle-star" style={{ width: 3, height: 3, top: '14%', left: '45%', animationDelay: '0.7s' }}></div>
          <div className="twinkle-star" style={{ width: 2, height: 2, top: '25%', left: '85%', animationDelay: '1.2s' }}></div>
          <div className="twinkle-star" style={{ width: 3, height: 3, top: '32%', left: '28%', animationDelay: '0.4s' }}></div>
          <div className="twinkle-star" style={{ width: 2, height: 2, top: '48%', left: '14%', animationDelay: '1.8s' }}></div>
          <div className="twinkle-star" style={{ width: 3, height: 3, top: '55%', left: '88%', animationDelay: '0.9s' }}></div>
          <div className="twinkle-star" style={{ width: 2, height: 2, top: '65%', left: '42%', animationDelay: '0.3s' }}></div>
          <div className="twinkle-star" style={{ width: 3, height: 3, top: '82%', left: '18%', animationDelay: '1.5s' }}></div>
          <div className="twinkle-star" style={{ width: 2, height: 2, top: '88%', left: '75%', animationDelay: '0.6s' }}></div>
          <div className="twinkle-star" style={{ width: 3, height: 3, top: '10%', right: '20%', animationDelay: '1.1s' }}></div>
          <div className="twinkle-star" style={{ width: 2, height: 2, top: '38%', right: '30%', animationDelay: '0.5s' }}></div>
          <div className="twinkle-star" style={{ width: 3, height: 3, top: '75%', right: '12%', animationDelay: '1.3s' }}></div>
        </div>
      </div>

      <div className="solar-system-container" id="solar-system" ref={systemRef}>
        <div className="sun-ambient-aura"></div>

        <svg className="orbit-rings-svg" viewBox="0 0 800 800">
          <ellipse className="orbit-ring ring-1" cx="400" cy="400" rx="190" ry="110" />
          <ellipse className="orbit-ring ring-2" cx="400" cy="400" rx="275" ry="160" />
          <ellipse className="orbit-ring ring-3" cx="400" cy="400" rx="355" ry="210" />
        </svg>

        {/* Central Sun Dashboard */}
        <div className="central-sun" id="central-sun">
          <div className="sun-core-glow"></div>

          <div className="crm-card">
            <div className="crm-card-header">
              <div className="crm-brand">
                <div className="crm-logo-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <div>
                  <span className="crm-title">Photography Studio CRM</span>
                  <div className="crm-subtitle">Aperture Luxe Studio</div>
                </div>
              </div>
              <div className="crm-status-pill">
                <span className="status-dot"></span>
                <span>Studio Active</span>
              </div>
            </div>

            <div className="crm-widget widget-booking">
              <div className="widget-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div className="widget-details">
                <div className="widget-title">Elena &amp; Marcus Wedding</div>
                <div className="widget-sub">Golden Hour • Tomorrow 5:30 PM</div>
                <div className="widget-meta">📍 Pinecrest Estate • $4,800 Total</div>
              </div>
              <div className="widget-badge badge-gold">Confirmed</div>
            </div>

            <div className="crm-proofing-grid">
              <div className="proofing-label">
                <span>Client Proofing Gallery</span>
                <span className="proofing-count">142 HD Delivered</span>
              </div>
              <div className="proofing-thumbs">
                <div className="thumb-box">
                  <svg viewBox="0 0 40 40" className="photo-svg">
                    <defs>
                      <linearGradient id="grad-wedding-mini" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6C5CE7" />
                        <stop offset="100%" stopColor="#F2C98A" />
                      </linearGradient>
                    </defs>
                    <rect width="40" height="40" fill="url(#grad-wedding-mini)" />
                    <circle cx="20" cy="14" r="5" fill="#FFFFFF" />
                    <path d="M8 32 C10 24, 26 24, 28 32" stroke="#FFFFFF" strokeWidth="2" fill="none" />
                  </svg>
                </div>

                <div className="thumb-box">
                  <svg viewBox="0 0 40 40" className="photo-svg">
                    <defs>
                      <linearGradient id="grad-portrait-mini" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1E1B38" />
                        <stop offset="100%" stopColor="#E5A965" />
                      </linearGradient>
                    </defs>
                    <rect width="40" height="40" fill="url(#grad-portrait-mini)" />
                    <circle cx="28" cy="12" r="4" fill="#F2C98A" />
                    <polygon points="6,34 18,20 28,34" fill="#6C5CE7" />
                    <polygon points="18,34 27,24 36,34" fill="#FFFFFF" opacity="0.85" />
                  </svg>
                </div>

                <div className="thumb-box">
                  <svg viewBox="0 0 40 40" className="photo-svg">
                    <defs>
                      <linearGradient id="grad-event-mini" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8C7CF0" />
                        <stop offset="100%" stopColor="#F8F7FF" />
                      </linearGradient>
                    </defs>
                    <rect width="40" height="40" fill="url(#grad-event-mini)" />
                    <circle cx="20" cy="20" r="9" stroke="#F2C98A" strokeWidth="2.5" fill="none" />
                    <circle cx="20" cy="20" r="3" fill="#6C5CE7" />
                  </svg>
                </div>
                <div className="thumb-status">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Approved</span>
                </div>
              </div>
            </div>

            <div className="crm-widget widget-metrics">
              <div className="metric-item">
                <div className="metric-value">$<span className="counter-num" data-target="4800">4,800</span></div>
                <div className="metric-label">Paid Collection</div>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-item">
                <div className="metric-value">+<span className="counter-num" data-target="38">38</span>% YoY</div>
                <div className="metric-label">Revenue Growth</div>
              </div>
              <div className="sparkline-wrap">
                <svg className="sparkline-svg" viewBox="0 0 60 24">
                  <path d="M 2 20 Q 15 18 25 10 T 45 12 T 58 4" fill="none" stroke="url(#amberIndigoGrad)" strokeWidth="2.5" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="amberIndigoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6C5CE7" />
                      <stop offset="100%" stopColor="#E5A965" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Story Cards */}
        <div className="floating-story-card card-camera" data-depth="0.3">
          <div className="camera-flash-ring"></div>
          <div className="story-card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
          <div className="story-card-text">
            <span className="story-title">DSLR Live Tether</span>
            <span className="story-sub">RAW Auto-Ingest Active</span>
          </div>
        </div>

        <div className="floating-story-card card-preset" data-depth="0.5">
          <div className="story-card-icon lens-iris-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
              <line x1="9.69" y1="8" x2="21.17" y2="8" />
              <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
            </svg>
          </div>
          <div className="story-card-text">
            <span className="story-title">Golden Hour Preset</span>
            <span className="story-sub">Batch Edit • 142 Photos</span>
          </div>
        </div>

        <div className="floating-story-card card-filmstrip" data-depth="0.4">
          <div className="photo-stack-wrap">
            <div className="stack-photo stack-1" style={{ background: '#6C5CE7' }}></div>
            <div className="stack-photo stack-2" style={{ background: '#E5A965' }}></div>
            <div className="stack-photo stack-3" style={{ background: '#1E1B38' }}></div>
          </div>
          <div className="story-card-text">
            <span className="story-title">Album Proofing</span>
            <span className="story-sub">48 Selected Favorites</span>
          </div>
        </div>

        <div className="floating-story-card card-location" data-depth="0.2">
          <div className="venue-thumb-mini">
            <svg viewBox="0 0 30 30" fill="none">
              <rect width="30" height="30" fill="#6C5CE7" />
              <circle cx="15" cy="10" r="4" fill="#F2C98A" />
              <polygon points="4,28 15,16 26,28" fill="#1E1B38" />
            </svg>
          </div>
          <div className="story-card-text">
            <span className="story-title">Pinecrest Estate</span>
            <span className="story-sub">Golden Hour Shoot Site</span>
          </div>
        </div>

        {/* 6 Orbiting Capability Node Planets */}
        <div className="planet-node planet-clients" id="planet-1">
          <div className="planet-halo"></div>
          <div className="planet-card">
            <div className="planet-photo-thumb thumb-wedding">
              <svg viewBox="0 0 40 40" className="photo-svg">
                <rect width="40" height="40" rx="8" fill="url(#grad-wedding-mini)" />
                <circle cx="20" cy="15" r="6" fill="#FFFFFF" opacity="0.9" />
                <path d="M10 32 C12 24, 28 24, 30 32" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
              </svg>
            </div>
            <div className="planet-text">
              <span className="planet-label">Client Portal</span>
              <span className="planet-sub">Elena &amp; Marcus • Signed</span>
            </div>
          </div>
        </div>

        <div className="planet-node planet-bookings" id="planet-2">
          <div className="planet-halo"></div>
          <div className="planet-card">
            <div className="planet-icon-wrap icon-calendar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="planet-text">
              <span className="planet-label">Shoot Bookings</span>
              <span className="planet-sub">Wedding Shoot • Tomorrow</span>
            </div>
          </div>
        </div>

        <div className="planet-node planet-gallery" id="planet-3">
          <div className="planet-halo"></div>
          <div className="planet-card">
            <div className="planet-photo-thumb thumb-portrait">
              <svg viewBox="0 0 40 40" className="photo-svg">
                <rect width="40" height="40" rx="8" fill="url(#grad-portrait-mini)" />
                <circle cx="27" cy="13" r="4" fill="#F0EDFF" />
                <polygon points="6,34 18,20 28,34" fill="#6C5CE7" opacity="0.9" />
                <polygon points="18,34 27,24 36,34" fill="#FFFFFF" opacity="0.75" />
              </svg>
            </div>
            <div className="planet-text">
              <span className="planet-label">Client Gallery</span>
              <span className="planet-sub">142 HD Delivered</span>
            </div>
          </div>
        </div>

        <div className="planet-node planet-payments" id="planet-4">
          <div className="planet-halo"></div>
          <div className="planet-card">
            <div className="planet-icon-wrap icon-payment">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </div>
            <div className="planet-text">
              <span className="planet-label">Invoicing &amp; Retainers</span>
              <span className="planet-sub">$4,800 Cleared</span>
            </div>
          </div>
        </div>

        <div className="planet-node planet-analytics" id="planet-5">
          <div className="planet-halo"></div>
          <div className="planet-card">
            <div className="planet-icon-wrap icon-analytics">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <div className="planet-text">
              <span className="planet-label">Studio Analytics</span>
              <span className="planet-sub">+38% YoY Growth</span>
            </div>
          </div>
        </div>

        <div className="planet-node planet-portal" id="planet-6">
          <div className="planet-halo"></div>
          <div className="planet-card">
            <div className="planet-icon-wrap icon-portal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="planet-text">
              <span className="planet-label">Proofing Portal</span>
              <span className="planet-sub">Client Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
