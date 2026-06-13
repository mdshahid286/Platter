import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Scene3D from './components/Scene3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Offerings from './components/Offerings';
import Gallery from './components/Gallery';
import GalleryShowcase from './components/GalleryShowcase';
import AboutUs from './components/AboutUs';
import BehindTheScenes from './components/BehindTheScenes';
import Contact from './components/Contact';
import BookConsultation from './components/BookConsultation';
import { MessageCircle } from 'lucide-react';

// Page-level transition variants
const pageVariants = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -12, transition: { duration: 0.3, ease: 'easeIn' } }
};

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [mouseGlow, setMouseGlow] = useState({ x: 0, y: 0 });
  const [view, setView] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => setMouseGlow({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection observers for home-view sections only
  useEffect(() => {
    if (view !== 'home') return;
    const sections = ['hero', 'bts', 'contact'];
    const observers = [];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(id); }),
        { threshold: 0.3, rootMargin: '-10% 0px -40% 0px' }
      );
      obs.observe(el);
      observers.push({ obs, el });
    });
    return () => observers.forEach(({ obs, el }) => obs.unobserve(el));
  }, [view]);

  const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setActiveSection(id); }
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden', background: '#FAF9F6' }}>

      {/* 3D WebGL Background — kept but barely visible on light bg, adding gentle luxury depth */}
      <Scene3D scrollY={scrollY} />

      {/* Mouse glow spot */}
      <div
        className="bg-glow"
        style={{ left: `${mouseGlow.x}px`, top: `${mouseGlow.y}px`, transform: 'translate(-50%, -50%)' }}
      />

      {/* Sticky Navbar */}
      <Navbar
        view={view}
        setView={setView}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      {/* Page content with animated transitions */}
      <main style={{ position: 'relative', zIndex: 10, pointerEvents: 'auto' }}>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <Hero setView={setView} scrollToSection={scrollToSection} />
              <BehindTheScenes setView={setView} />
              <Contact setView={setView} />
            </motion.div>
          )}

          {view === 'offerings' && (
            <motion.div key="offerings" variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <Offerings setView={setView} />
            </motion.div>
          )}

          {view === 'gallery' && (
            <motion.div key="gallery" variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <GalleryShowcase setView={setView} />
              <Gallery />
            </motion.div>
          )}

          {view === 'about' && (
            <motion.div key="about" variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <AboutUs setView={setView} />
            </motion.div>
          )}

          {view === 'book' && (
            <motion.div key="book" variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <BookConsultation setCurrentPage={setView} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hi%20Nivedita%2C%20I'd%20like%20to%20enquire%20about%20booking%20a%20Platter%20experience!"
        target="_blank"
        rel="noreferrer"
        title="Chat on WhatsApp"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 100,
          background: '#25D366',
          borderRadius: '50%',
          width: '54px',
          height: '54px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          boxShadow: '0 6px 24px rgba(37, 211, 102, 0.35)',
          textDecoration: 'none',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(37,211,102,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(37,211,102,0.35)'; }}
      >
        <MessageCircle size={26} style={{ fill: 'white', strokeWidth: 0 }} />
      </a>

      {/* Floating Highlighted Instagram Button */}
      <a
        href="https://www.instagram.com/platter.by.nivedita/"
        target="_blank"
        rel="noreferrer"
        title="Connect on Instagram"
        style={{
          position: 'fixed',
          bottom: '2rem',
          left: '2rem',
          zIndex: 100,
          background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
          borderRadius: '50%',
          width: '54px',
          height: '54px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          boxShadow: '0 6px 24px rgba(220, 39, 67, 0.35)',
          textDecoration: 'none',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(220,39,67,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(220,39,67,0.35)'; }}
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      </a>

    </div>
  );
}
