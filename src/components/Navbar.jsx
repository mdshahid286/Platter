import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar({ view, setView, activeSection, scrollToSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check viewport width for responsive rendering
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'offerings', label: 'Offerings' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About Us' },
    { id: 'book', label: 'Book Consultation' }
  ];

  const handleNavClick = (id) => {
    setIsOpen(false);
    if (id === 'home') {
      setView('home');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    } else if (id === 'offerings') {
      setView('offerings');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'gallery') {
      setView('gallery');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'book') {
      setView('book');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'about') {
      setView('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(188, 163, 86, 0.12)',
        background: 'rgba(250, 249, 246, 0.8)' // Off-white translucent
      }}
    >
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '1.1rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo Image */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <img
            src="/images/a.jpg"
            alt="Platter by Nivedita"
            style={{
              height: isMobile ? '48px' : '56px',
              width: 'auto',
              objectFit: 'contain',
              borderRadius: '50%',
              display: 'block'
            }}
          />
        </div>

        {/* Desktop Navigation */}
        {!isMobile ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.8rem' }}>
            <nav style={{ display: 'flex', gap: '1.8rem' }}>
              {navItems.map((item) => {
                let isActive = false;
                if (item.id === 'home' && view === 'home' && activeSection !== 'about') {
                  isActive = true;
                } else if (item.id === 'about' && view === 'home' && activeSection === 'about') {
                  isActive = true;
                } else if (item.id === view) {
                  isActive = true;
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: isActive ? 'var(--accent-gold-dark)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.85rem',
                      fontWeight: isActive ? '600' : '400',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      position: 'relative',
                      padding: '0.5rem 0',
                      transition: 'color 0.3s ease'
                    }}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavLine"
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          width: '100%',
                          height: '1.5px',
                          background: 'var(--accent-gold-dark)'
                        }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
            
            {/* Highlighted Instagram Button */}
            <a
              href="https://www.instagram.com/platter.by.nivedita/"
              target="_blank"
              rel="noreferrer"
              title="Connect on Instagram"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 1.05rem',
                borderRadius: '50px',
                background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                color: '#FFFFFF',
                fontSize: '0.75rem',
                fontWeight: '700',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                boxShadow: '0 4px 12px rgba(220, 39, 67, 0.25)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              <span>Instagram</span>
            </a>
          </div>
        ) : (
          /* Hamburger Menu Icon for Mobile */
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.3rem'
            }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </div>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: '100%',
              background: 'rgba(250, 249, 246, 0.98)',
              borderBottom: '1px solid rgba(188, 163, 86, 0.15)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              padding: '1.5rem 2rem 2.5rem'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {navItems.map((item, idx) => {
                let isActive = false;
                if (item.id === 'home' && view === 'home' && activeSection !== 'about') {
                  isActive = true;
                } else if (item.id === 'about' && view === 'home' && activeSection === 'about') {
                  isActive = true;
                } else if (item.id === view) {
                  isActive = true;
                }

                return (
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: isActive ? 'var(--accent-gold-dark)' : 'var(--text-primary)',
                      textAlign: 'left',
                      fontSize: '1.3rem',
                      fontFamily: 'var(--font-display)',
                      fontWeight: isActive ? '600' : '400',
                      padding: '0.5rem 0',
                      borderBottom: '1px solid rgba(188, 163, 86, 0.05)',
                      cursor: 'pointer'
                    }}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
              
              {/* Mobile Instagram highlighted button */}
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                href="https://www.instagram.com/platter.by.nivedita/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.55rem',
                  padding: '0.8rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                  color: '#FFFFFF',
                  fontSize: '0.92rem',
                  fontFamily: 'var(--font-body)',
                  fontWeight: '700',
                  textDecoration: 'none',
                  textAlign: 'center',
                  marginTop: '0.8rem',
                  boxShadow: '0 6px 18px rgba(220, 39, 67, 0.22)',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                <span>Follow on Instagram</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
