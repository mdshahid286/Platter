import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Play, Film, ChevronRight } from 'lucide-react';

function useWindowWidth() {
  const [w, setW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);
  return w;
}

/* Behind-the-scenes moments */
const BTS_MOMENTS = [
  { image: '/images/behind_scenes.png',  label: 'Prep magic',      caption: 'Careful hands, beautiful results' },
  { image: '/images/private_cuisine.png', label: 'Plating art',    caption: 'Every plate tells a story' },
  { image: '/images/sustainable_decor.png', label: 'Table styling', caption: 'Detail-obsessed décor setup' },
  { image: '/images/hero_tablescape.png', label: 'Final reveal',   caption: 'The moment before guests arrive' },
];

export default function BehindTheScenes({ setView }) {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.2 });
  const [activeIdx, setActiveIdx] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const isMobile = useWindowWidth() < 768;

  /* Parallax scroll */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  /* Auto-cycle featured image */
  useEffect(() => {
    const id = setInterval(() => setActiveIdx(i => (i + 1) % BTS_MOMENTS.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="bts"
      style={{
        background: '#1C2E24',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 10,
        padding: isMobile ? '4rem 0' : '6rem 0',
      }}
    >
      {/* Parallax grain texture overlay */}
      <motion.div
        style={{
          position: 'absolute', inset: '-10%',
          backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(188,163,86,0.08) 0%, transparent 55%), radial-gradient(circle at 80% 70%, rgba(92,109,64,0.06) 0%, transparent 55%)',
          y: bgY,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 1.2rem' : '0 2rem', position: 'relative', zIndex: 1 }}>

        {/* ── Header ── */}
        <div ref={headerRef} style={{ textAlign: 'center', marginBottom: isMobile ? '2.5rem' : '4rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              color: '#BCA356', fontSize: '0.75rem', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.22em',
              marginBottom: '0.8rem',
            }}>
              <Film size={15} />
              Exclusive Access
            </div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '2rem' : 'clamp(2rem, 4vw, 3rem)',
              color: '#FAF9F6', lineHeight: 1.15,
              margin: '0 0 0.8rem',
            }}>
              Behind The Scenes
            </h2>
            <p style={{ color: 'rgba(250,249,246,0.55)', maxWidth: '480px', margin: '0 auto', fontSize: '0.9rem' }}>
              A glimpse into the magic that happens before your guests arrive — from prep to plating to the final reveal.
            </p>
          </motion.div>
        </div>

        {/* ── Main Layout ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '1.5rem' : '3rem',
          alignItems: 'center',
        }}>

          {/* Left: featured cycling image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{ position: 'relative' }}
          >
            {/* Main image with crossfade */}
            <div style={{
              position: 'relative', borderRadius: '20px', overflow: 'hidden',
              height: isMobile ? '260px' : '420px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
              border: '1px solid rgba(188,163,86,0.15)',
            }}>
              {BTS_MOMENTS.map((m, i) => (
                <motion.img
                  key={i}
                  src={m.image}
                  alt={m.label}
                  initial={false}
                  animate={{ opacity: i === activeIdx ? 1 : 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute', inset: 0,
                    width: '100%', height: '100%', objectFit: 'cover',
                  }}
                />
              ))}
              {/* Overlay gradient */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(28,46,36,0.75) 0%, rgba(28,46,36,0.1) 55%, transparent 100%)',
                zIndex: 2,
              }} />
              {/* Caption */}
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ position: 'absolute', bottom: '1.4rem', left: '1.4rem', zIndex: 3 }}
              >
                <span style={{
                  background: 'rgba(188,163,86,0.9)', color: '#1C2E24',
                  padding: '0.2rem 0.6rem', borderRadius: '4px',
                  fontSize: '0.62rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em',
                  display: 'block', marginBottom: '0.3rem', width: 'fit-content',
                }}>
                  {BTS_MOMENTS[activeIdx].label}
                </span>
                <p style={{ color: 'rgba(250,249,246,0.85)', fontSize: '0.8rem', margin: 0 }}>
                  {BTS_MOMENTS[activeIdx].caption}
                </p>
              </motion.div>

              {/* Play button overlay */}
              <motion.button
                onClick={() => setVideoOpen(true)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '62px', height: '62px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.18)',
                  backdropFilter: 'blur(8px)',
                  border: '2px solid rgba(255,255,255,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', zIndex: 3,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                }}
              >
                <Play size={22} style={{ color: '#fff', fill: '#fff', marginLeft: '3px' }} />
              </motion.button>
            </div>

            {/* Thumbnail strip */}
            <div style={{
              display: 'flex', gap: '0.6rem', marginTop: '0.9rem',
            }}>
              {BTS_MOMENTS.map((m, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  style={{
                    flex: 1, height: isMobile ? '48px' : '62px',
                    borderRadius: '8px', overflow: 'hidden',
                    border: i === activeIdx ? '2px solid #BCA356' : '2px solid transparent',
                    cursor: 'pointer', padding: 0,
                    transition: 'border-color 0.3s',
                    opacity: i === activeIdx ? 1 : 0.5,
                  }}
                >
                  <img src={m.image} alt={m.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right: text + highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(188,163,86,0.12)',
              border: '1px solid rgba(188,163,86,0.25)',
              borderRadius: '50px', padding: '0.3rem 0.85rem',
              color: '#BCA356', fontSize: '0.68rem', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '1.2rem',
            }}>
              <Film size={11} /> Exclusive Footage
            </div>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '1.6rem' : 'clamp(1.6rem, 3vw, 2.2rem)',
              color: '#FAF9F6', lineHeight: 1.2, marginBottom: '1.1rem',
            }}>
              Where the Magic<br />
              <em style={{ color: '#BCA356' }}>Happens</em>
            </h3>

            <p style={{ color: 'rgba(250,249,246,0.65)', lineHeight: 1.78, marginBottom: '1.8rem', fontSize: '0.9rem' }}>
              Every event is a labour of love. Watch how Nivedita transforms ordinary kitchens into gourmet studios, dining tables into art installations, and ingredients into memories.
            </p>

            {/* Highlight list */}
            {[
              '🌿 Ingredient sourcing & prep rituals',
              '✨ Live table styling time-lapses',
              '🍽️ On-site plating & final touches',
              '🎁 Gift box curating & packaging',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={headerInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.7rem',
                  marginBottom: '0.7rem', fontSize: '0.87rem',
                  color: 'rgba(250,249,246,0.8)',
                }}
              >
                <ChevronRight size={13} style={{ color: '#BCA356', flexShrink: 0 }} />
                {item}
              </motion.div>
            ))}

            <motion.button
              onClick={() => setVideoOpen(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                marginTop: '1.8rem',
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                background: 'linear-gradient(135deg, #8E7737, #BCA356)',
                color: '#FAF9F6', border: 'none', borderRadius: '50px',
                padding: '0.85rem 2rem', fontFamily: 'var(--font-body)',
                fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer',
                boxShadow: '0 6px 22px rgba(188,163,86,0.3)',
              }}
            >
              <Play size={15} style={{ fill: '#FAF9F6' }} />
              Watch Behind the Scenes
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* ── Video Modal ── */}
      {videoOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setVideoOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(6px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'backOut' }}
            onClick={e => e.stopPropagation()}
            style={{
              background: '#1C2E24', borderRadius: '20px',
              overflow: 'hidden', width: '100%', maxWidth: '780px',
              border: '1px solid rgba(188,163,86,0.2)',
              boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
            }}
          >
            {/* Video placeholder — replace src with actual video */}
            <div style={{
              position: 'relative', paddingBottom: '56.25%', background: '#111',
            }}>
              <img
                src="/images/behind_scenes.png"
                alt="Behind the scenes"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
              />
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: '0.8rem',
              }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'rgba(188,163,86,0.85)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Play size={28} style={{ fill: '#fff', color: '#fff', marginLeft: '4px' }} />
                </div>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Video coming soon
                </p>
              </div>
            </div>
            <div style={{ padding: '1.4rem 1.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ color: '#FAF9F6', fontFamily: 'var(--font-display)', marginBottom: '0.2rem' }}>Behind the Scenes</h4>
                <p style={{ color: 'rgba(250,249,246,0.5)', fontSize: '0.78rem', margin: 0 }}>Platter by Nivedita — Chennai</p>
              </div>
              <button
                onClick={() => setVideoOpen(false)}
                style={{
                  background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                  color: '#FAF9F6', borderRadius: '8px', padding: '0.45rem 1rem',
                  cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.8rem',
                }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
