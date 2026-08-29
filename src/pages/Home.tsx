import React, { useState } from 'react';
import { StardustCanvas } from '../components/StardustCanvas';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { DemoModal } from '../components/DemoModal';
import { LoginModal } from '../components/LoginModal';

export const Home: React.FC = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleOpenDemo = () => {
    setIsLoginOpen(false);
    setIsDemoOpen(true);
  };

  const handleOpenLogin = () => {
    setIsDemoOpen(false);
    setIsLoginOpen(true);
  };

  const handleSwitchToDemo = () => {
    setIsLoginOpen(false);
    setTimeout(() => setIsDemoOpen(true), 200);
  };

  return (
    <>
      {/* Ambient Luxury Space & Global Stardust Canvas */}
      <StardustCanvas />

      {/* Transparent Glassmorphism Sticky Navigation Bar */}
      <Navbar onOpenDemo={handleOpenDemo} onOpenLogin={handleOpenLogin} />

      {/* Main Hero Section */}
      <Hero onOpenDemo={handleOpenDemo} onOpenLogin={handleOpenLogin} />

      {/* Interactive Modals */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onSwitchToDemo={handleSwitchToDemo} />
    </>
  );
};

export default Home;
