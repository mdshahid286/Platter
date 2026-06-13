import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, Gift, UtensilsCrossed } from 'lucide-react';

function useWindowWidth() {
  const [w, setW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);
  return w;
}

/* ── Private Menus image pool ── */
const MENU_IMAGES = [
  '/images/grazing_board.png',
  '/images/gourmet_dish.png',
  '/images/sushi_rolls.png',
  '/images/spring_rolls.png',
  '/images/private_cuisine.png',
  '/images/og_image.png',
];

/* Auto-cycling image slot */
function ImageSlot({ pool, startIndex, intervalMs, delay }) {
  const [current, setCurrent] = useState(startIndex % pool.length);
  const [prev, setPrev] = useState(null);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent(i => {
        setPrev(i);
        return (i + 1) % pool.length;
      });
    }, intervalMs + delay);
    return () => clearInterval(id);
  // eslint-disable-next-line
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 'inherit' }}>
      {/* Previous image fading out */}
      {prev !== null && (
        <motion.img
          key={`prev-${prev}`}
          src={pool[prev]}
          alt=""
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
      {/* Current image fading in */}
      <motion.img
        key={`curr-${current}`}
        src={pool[current]}
        alt=""
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  );
}

export default function GalleryShowcase({ setView }) {
  const isMobile = useWindowWidth() < 768;
  const menuRef = useRef(null);
  const boxRef = useRef(null);
  const menuInView = useInView(menuRef, { once: true, amount: 0.15 });
  const boxInView = useInView(boxRef, { once: true, amount: 0.15 });
  const [videoOpen, setVideoOpen] = useState(false);

  /* Parallax for section backgrounds */
  const { scrollYProgress: menuScroll } = useScroll({ target: menuRef, offset: ['start end', 'end start'] });
  const menuBgY = useTransform(menuScroll, [0, 1], ['-5%', '5%']);

  return (
    <>
      {/* ══════════════════════════════════════
          GALLERY INTRO HEADER
      ══════════════════════════════════════ */}
      <section
        style={{
          background: '#FDFBF7',
          paddingTop: isMobile ? '6.5rem' : '8.5rem',
          paddingBottom: isMobile ? '3.5rem' : '5rem',
          position: 'relative',
          borderBottom: '1px solid rgba(188, 163, 86, 0.12)',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: isMobile ? '0 1.4rem' : '0 2rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{
              color: '#8E7737',
              fontSize: '0.72rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.22em',
              display: 'block',
              marginBottom: '0.6rem'
            }}>Curated Moments</span>
            
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '2.8rem' : '4.5rem',
              fontWeight: '300',
              color: '#1C2E24',
              margin: '0 0 1.8rem',
              letterSpacing: '0.04em',
              lineHeight: 1.1,
            }}>
              Gallery
            </h1>

            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr',
              gap: isMobile ? '1.5rem' : '3.5rem',
              alignItems: 'start',
            }}>
              <p style={{
                fontSize: isMobile ? '1rem' : '1.15rem',
                color: '#1C2E24',
                lineHeight: 1.6,
                fontWeight: '500',
                fontFamily: 'var(--font-display)',
                margin: 0,
              }}>
                Step into our Gallery and explore the heart of our creations. Each image captures the essence of our curated experiences, from joyful celebrations to quiet, meaningful moments. Discover the artistry behind our tablescapes, private kitchen and mini boxes — the thoughtful details, and the smiles they inspire.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{
                  fontSize: '0.9rem',
                  color: '#5C6D60',
                  lineHeight: 1.75,
                  margin: 0,
                }}>
                  Whether you're seeking inspiration or simply admiring the beauty of intentional design, our gallery offers a glimpse into the magic we deliver. Let the visuals speak, and feel the story behind every carefully crafted memory.
                </p>
                
                <div style={{ width: '60px', height: '1px', background: '#BCA356' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 1: PRIVATE MENUS — AUTO SCROLL GRID
      ══════════════════════════════════════ */}
      <section
        ref={menuRef}
        style={{
          background: '#F7F3EC',
          position: 'relative',
          overflow: 'hidden',
          zIndex: 10,
          padding: 0,
        }}
      >
        <motion.div
          style={{
            position: 'absolute', inset: '-10%',
            background: 'radial-gradient(circle at 60% 50%, rgba(188,163,86,0.06) 0%, transparent 60%)',
            y: menuBgY, pointerEvents: 'none', zIndex: 0,
          }}
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          minHeight: isMobile ? 'auto' : '520px',
          position: 'relative', zIndex: 1,
        }}>

          {/* ── Left: 2×2 auto-scrolling image grid ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={menuInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: isMobile ? 'repeat(2, 160px)' : 'repeat(2, 260px)',
              gap: '4px',
              overflow: 'hidden',
            }}
          >
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                style={{
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <ImageSlot
                  pool={MENU_IMAGES}
                  startIndex={i}
                  intervalMs={2800}
                  delay={i * 700}
                />
                {/* Subtle hover overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, rgba(188,163,86,0.05) 0%, transparent 60%)',
                  pointerEvents: 'none',
                }} />
              </div>
            ))}
          </motion.div>

          {/* ── Right: headline + CTA ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={menuInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: isMobile ? 'flex-start' : 'center',
              padding: isMobile ? '2.5rem 1.4rem' : '3rem 4rem',
              textAlign: isMobile ? 'left' : 'center',
              background: '#EDE7D9',
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={menuInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                color: '#8E7737', fontSize: '0.7rem', fontWeight: '700',
                textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.2rem',
              }}
            >
              <UtensilsCrossed size={13} /> Featured Experience
            </motion.div>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '2rem' : 'clamp(2rem, 4vw, 3.2rem)',
              color: '#1C2E24', lineHeight: 1.15,
              marginBottom: '1.2rem',
            }}>
              Private Menus<br />
              <em style={{ color: '#8E7737' }}>&</em> Gourmet<br />
              Dishes
            </h2>

            <p style={{ color: '#5C6D60', lineHeight: 1.75, marginBottom: '2rem', maxWidth: '340px', fontSize: '0.9rem' }}>
              Chef-curated, multi-course private dining experiences designed specifically for you — from intimate dinners to curated corporate lunches, right in your home or venue.
            </p>

            {/* Scroll ticker removed */}

            <motion.button
              onClick={() => setView('book')}
              whileHover={{ scale: 1.03, boxShadow: '0 8px 28px rgba(0,0,0,0.18)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: '#1C2E24', color: '#FAF9F6',
                border: 'none', borderRadius: '4px',
                padding: '0.9rem 2.2rem',
                fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: '700',
                cursor: 'pointer', letterSpacing: '0.04em',
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              }}
            >
              Try Now! <ArrowRight size={15} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 2: CURATED MINI BOXES — VIDEO
      ══════════════════════════════════════ */}
      <section
        ref={boxRef}
        style={{
          background: '#FAF7F0',
          position: 'relative',
          overflow: 'hidden',
          zIndex: 10,
          padding: 0,
        }}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          minHeight: isMobile ? 'auto' : '500px',
        }}>

          {/* ── Left: text ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={boxInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            style={{
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center',
              padding: isMobile ? '2.5rem 1.4rem' : '3.5rem 4rem',
              order: isMobile ? 2 : 1,
            }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              color: '#8E7737', fontSize: '0.7rem', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.2rem',
            }}>
              <Gift size={13} /> Gifting Experience
            </div>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '1.9rem' : 'clamp(2rem, 3.5vw, 2.8rem)',
              color: '#1C2E24', lineHeight: 1.15,
              marginBottom: '1.2rem',
            }}>
              Curated<br />
              <em style={{ color: '#8E7737' }}>Mini Boxes</em>
            </h2>

            <p style={{ color: '#5C6D60', lineHeight: 1.78, marginBottom: '1.2rem', fontSize: '0.9rem' }}>
              Celebrate life's meaningful moments with our Curated Mini Boxes — perfect for birthdays, surprise meals, breakfast in bed, or anniversaries.
            </p>
            <p style={{ color: '#5C6D60', lineHeight: 1.78, marginBottom: '2rem', fontSize: '0.9rem' }}>
              Each box is thoughtfully designed with gourmet treats, elegant décor, and personalised touches that bring joy. Experience effortless luxury, wrapped with care.
            </p>

            {/* Feature pills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '2rem' }}>
              {['🎂 Birthdays & Celebrations', '☕ Breakfast in Bed Surprise', '💝 Anniversary & Milestones', '🏢 Corporate Gifting'].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={boxInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.6rem',
                    fontSize: '0.85rem', color: '#3a4a3e',
                  }}
                >
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#BCA356', flexShrink: 0 }} />
                  {item}
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={() => setView('book')}
              whileHover={{ scale: 1.03, boxShadow: '0 8px 28px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: '#1C2E24', color: '#FAF9F6',
                border: 'none', borderRadius: '4px',
                padding: '0.9rem 2.2rem',
                fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: '700',
                cursor: 'pointer', letterSpacing: '0.04em',
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                width: 'fit-content',
              }}
            >
              <Gift size={15} />
              Send a Surprise?
            </motion.button>
          </motion.div>

          {/* ── Right: video player ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={boxInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{
              position: 'relative',
              order: isMobile ? 1 : 2,
              background: '#F0EAE0',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: isMobile ? '2rem 1.4rem' : '2.5rem',
              minHeight: isMobile ? '300px' : 'auto',
            }}
          >
            {/* Video card */}
            <motion.div
              whileHover={{ scale: 1.02, boxShadow: '0 24px 60px rgba(0,0,0,0.18)' }}
              style={{
                width: '100%', maxWidth: '420px',
                borderRadius: '16px', overflow: 'hidden',
                boxShadow: '0 16px 48px rgba(0,0,0,0.14)',
                border: '3px solid rgba(255,255,255,0.9)',
                position: 'relative', cursor: 'pointer',
                aspectRatio: '4/3',
              }}
              onClick={() => setVideoOpen(true)}
            >
              {/* Scrolling mini box images */}
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <img
                  src="/images/minibox_unboxing.png"
                  alt="Curated Mini Box"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                {/* Mosaic overlay effect */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, rgba(188,163,86,0.08) 0%, rgba(92,109,64,0.05) 100%)',
                }} />
                {/* Mini thumbnails collage */}
                <div style={{
                  position: 'absolute', top: '0.8rem', right: '0.8rem',
                  display: 'grid', gridTemplateColumns: '1fr 1fr',
                  gap: '3px', width: '72px',
                }}>
                  {['/images/mini_box.png', '/images/og_image.png'].map((src, i) => (
                    <div key={i} style={{ width: '34px', height: '34px', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.6)' }}>
                      <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Play button */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  style={{
                    width: '64px', height: '64px', borderRadius: '50%',
                    background: 'rgba(28,46,36,0.82)',
                    border: '2.5px solid rgba(255,255,255,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 8px 28px rgba(0,0,0,0.35)',
                  }}
                >
                  <Play size={24} style={{ fill: '#FAF9F6', color: '#FAF9F6', marginLeft: '3px' }} />
                </motion.div>
              </div>

              {/* Duration badge */}
              <div style={{
                position: 'absolute', bottom: '0.9rem', left: '0.9rem',
                background: 'rgba(28,46,36,0.8)',
                borderRadius: '4px', padding: '0.2rem 0.55rem',
                color: '#FAF9F6', fontSize: '0.7rem', fontWeight: '700',
              }}>
                ▶ Watch Video
              </div>
            </motion.div>

            {/* Floating tag */}
            <motion.div
              initial={{ opacity: 0, rotate: -8, scale: 0.7 }}
              animate={boxInView ? { opacity: 1, rotate: -8, scale: 1 } : {}}
              transition={{ delay: 0.7, ease: 'backOut' }}
              style={{
                position: 'absolute',
                top: isMobile ? '1rem' : '1.5rem',
                left: isMobile ? '1rem' : '1.5rem',
                background: '#fff',
                border: '1px solid rgba(188,163,86,0.4)',
                borderRadius: '50px', padding: '0.35rem 0.8rem',
                fontSize: '0.68rem', fontWeight: '700', color: '#8E7737',
                boxShadow: '0 4px 14px rgba(0,0,0,0.09)',
                transform: 'rotate(-8deg)',
              }}
            >
              🎁 From ₹1,200 / box
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Video Modal ── */}
      <AnimatePresence>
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
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'backOut' }}
              onClick={e => e.stopPropagation()}
              style={{
                background: '#FAF9F6', borderRadius: '20px',
                overflow: 'hidden', width: '100%', maxWidth: '680px',
                boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
              }}
            >
              {/* 16:9 placeholder */}
              <div style={{ position: 'relative', paddingBottom: '56.25%', background: '#1C2E24' }}>
                <img
                  src="/images/minibox_unboxing.png"
                  alt="Mini box video"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
                />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}>
                  <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'rgba(188,163,86,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Play size={28} style={{ fill: '#fff', color: '#fff', marginLeft: '4px' }} />
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Add your video URL here
                  </p>
                </div>
              </div>
              <div style={{ padding: '1.2rem 1.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ color: '#1C2E24', fontFamily: 'var(--font-display)', marginBottom: '0.15rem' }}>Curated Mini Boxes</h4>
                  <p style={{ color: '#5C6D60', fontSize: '0.76rem', margin: 0 }}>Platter by Nivedita — The Unboxing Experience</p>
                </div>
                <button onClick={() => setVideoOpen(false)} style={{ background: '#F0EAE0', border: 'none', color: '#1C2E24', borderRadius: '8px', padding: '0.45rem 1rem', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: '600' }}>
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
