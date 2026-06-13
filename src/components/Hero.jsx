import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, Calendar, BookOpen, Smile } from 'lucide-react';

/* ─── floating pin tags (desktop only) ─── */
const TAGS = [
  { label: '🌿 Eco Packaging',  top: '12%', left: '55%', rotate: '-6deg', delay: 0.3 },
  { label: '⭐ Premium Chef',    top: '68%', left: '52%', rotate: '5deg',  delay: 0.5 },
  { label: '🍋 Fresh Produce',   top: '38%', left: '72%', rotate: '-3deg', delay: 0.65 },
  { label: '🌸 Bespoke Styling', top: '55%', left: '78%', rotate: '7deg',  delay: 0.4 },
  { label: '🥂 Chennai Events',  top: '22%', left: '76%', rotate: '4deg',  delay: 0.55 },
];

const STEPS = [
  { num: '01', icon: <Calendar size={20} />, color: '#7a5c2e', title: 'Share Your Occasion', desc: 'Tell us about your event date, guest count and preferences.' },
  { num: '02', icon: <BookOpen size={20} />, color: '#5c6d40', title: 'Custom Curation',     desc: 'Nivedita designs a personalised gourmet menu and tablescape.' },
  { num: '03', icon: <Smile size={20} />,    color: '#8e5c3a', title: 'You Host, We Handle', desc: 'From cooking to decor setup and cleanup — we handle it all.' },
];

function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

export default function Hero({ setView }) {
  const sectionRef = useRef(null);
  const howRef = useRef(null);
  const howInView = useInView(howRef, { once: true, amount: 0.1 });
  const isMobile = useWindowWidth() < 768;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <>
      {/* ══════════════════ HERO ══════════════════ */}
      <section
        id="hero"
        ref={sectionRef}
        style={{
          minHeight: isMobile ? 'auto' : '100vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: isMobile ? '5.5rem' : '7rem',
          paddingBottom: isMobile ? '2rem' : '3rem',
          position: 'relative',
          zIndex: 2,
          background: 'transparent',
          overflow: 'hidden',
        }}
      >
        {/* Decorative blobs */}
        <div style={{
          position: 'absolute', top: '-5%', right: '-8%',
          width: '55vw', height: '55vw', maxWidth: 660, maxHeight: 660,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(188,163,86,0.08) 0%, transparent 65%)',
          pointerEvents: 'none', zIndex: 0,
        }} />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity, width: '100%', position: 'relative', zIndex: 1 }}
        >
          {isMobile ? (
            /* ─────────────── MOBILE LAYOUT ─────────────── */
            <div style={{ padding: '0 1.1rem' }}>
              {/* Glass content card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: 'rgba(255,255,255,0.88)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderRadius: '24px',
                  padding: '1.8rem 1.5rem',
                  border: '1px solid rgba(188,163,86,0.2)',
                  boxShadow: '0 16px 48px rgba(0,0,0,0.08)',
                  marginBottom: '1.2rem',
                }}
              >
                {/* Location badge */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  background: 'rgba(188,163,86,0.1)',
                  border: '1px solid rgba(188,163,86,0.3)',
                  borderRadius: '50px', padding: '0.3rem 0.85rem',
                  color: '#8E7737', fontSize: '0.7rem', fontWeight: '700',
                  textTransform: 'uppercase', letterSpacing: '0.12em',
                  marginBottom: '1.1rem', whiteSpace: 'nowrap',
                }}>
                  <MapPin size={11} /> Chennai · Tamil Nadu
                </div>

                <h1 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 9vw, 2.8rem)',
                  lineHeight: 1.1, color: '#1C2E24',
                  marginBottom: '1rem',
                }}>
                  The Culinary<br />
                  <em style={{ color: '#8E7737' }}>Concierge</em>
                </h1>

                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.88rem', color: '#5C6D60',
                  lineHeight: 1.7, marginBottom: '1.4rem', fontStyle: 'italic',
                }}>
                  "Hosting is an Art & we are the Artists" — Bespoke gourmet menus, exquisite tablescape styling & premium gifting for intimate gatherings.
                </p>

                {/* Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <button
                    onClick={() => setView('offerings')}
                    className="btn-gold"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}
                  >
                    Explore Offerings <ArrowRight size={15} />
                  </button>
                  <button
                    onClick={() => setView('book')}
                    className="btn-outline"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}
                  >
                    Book a Consultation
                  </button>
                </div>

                {/* Stat strip */}
                <div style={{
                  display: 'flex', gap: '1.5rem',
                  marginTop: '1.4rem', paddingTop: '1.2rem',
                  borderTop: '1px solid rgba(188,163,86,0.15)',
                }}>
                  {[['50+', 'Events'], ['100%', 'Custom'], ['3', 'Services']].map(([n, l]) => (
                    <div key={l} style={{ textAlign: 'center', flex: 1 }}>
                      <div style={{ fontSize: '1.35rem', fontWeight: '800', color: '#8E7737', fontFamily: 'var(--font-display)', lineHeight: 1 }}>{n}</div>
                      <div style={{ fontSize: '0.65rem', color: '#5C6D60', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.2rem' }}>{l}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Full-bleed image below card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                style={{
                  borderRadius: '20px', overflow: 'hidden',
                  height: '220px', boxShadow: '0 12px 36px rgba(0,0,0,0.12)',
                  border: '2px solid rgba(255,255,255,0.8)',
                  position: 'relative',
                }}
              >
                <img
                  src="/images/hero_tablescape.png"
                  alt="Luxury tablescape"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                {/* Overlay with tag */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(28,46,36,0.5) 0%, transparent 60%)',
                }} />
                <div style={{
                  position: 'absolute', bottom: '1rem', left: '1rem',
                  display: 'flex', gap: '0.5rem', flexWrap: 'wrap',
                }}>
                  {['🌿 Eco', '⭐ Premium', '🥂 Chennai'].map(tag => (
                    <span key={tag} style={{
                      background: 'rgba(255,255,255,0.92)',
                      border: '1px solid rgba(188,163,86,0.4)',
                      borderRadius: '50px', padding: '0.25rem 0.65rem',
                      fontSize: '0.65rem', fontWeight: '700', color: '#3a4a3e',
                    }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            </div>

          ) : (
            /* ─────────────── DESKTOP LAYOUT ─────────────── */
            <div style={{
              maxWidth: '1200px', margin: '0 auto',
              padding: '0 2rem',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              alignItems: 'center',
            }}>
              {/* Left: content glass card */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: 'rgba(255,255,255,0.82)',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  borderRadius: '28px',
                  padding: 'clamp(2rem, 4vw, 3rem)',
                  border: '1px solid rgba(188,163,86,0.2)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.07)',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                {/* Decorative arc */}
                <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '160px', height: '160px', border: '1.5px solid rgba(188,163,86,0.12)', borderRadius: '50%', pointerEvents: 'none' }} />

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                    background: 'rgba(188,163,86,0.1)',
                    border: '1px solid rgba(188,163,86,0.28)',
                    borderRadius: '50px', padding: '0.38rem 0.95rem',
                    color: '#8E7737', fontSize: '0.73rem', fontWeight: '700',
                    textTransform: 'uppercase', letterSpacing: '0.14em',
                    marginBottom: '1.4rem',
                  }}
                >
                  <MapPin size={12} /> Chennai · Tamil Nadu
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.8 }}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
                    lineHeight: 1.08, color: '#1C2E24', marginBottom: '1.2rem',
                  }}
                >
                  The Culinary<br />
                  <em style={{ color: '#8E7737' }}>Concierge</em>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38, duration: 0.75 }}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem', color: '#5C6D60',
                    lineHeight: 1.7, marginBottom: '2rem', fontStyle: 'italic',
                  }}
                >
                  "Hosting is an Art & we are the Artists" —<br />
                  Bespoke gourmet menus, exquisite tablescape styling & premium gifting boxes for intimate gatherings across Chennai.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}
                >
                  <button onClick={() => setView('offerings')} className="btn-gold">
                    Explore Offerings <ArrowRight size={14} />
                  </button>
                  <button onClick={() => setView('book')} className="btn-outline">
                    Book a Consultation
                  </button>
                </motion.div>

                {/* Stat strip */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  style={{
                    display: 'flex', gap: '2rem',
                    marginTop: '2rem', paddingTop: '1.5rem',
                    borderTop: '1px solid rgba(188,163,86,0.15)',
                  }}
                >
                  {[['50+', 'Events Hosted'], ['100%', 'Custom Menus'], ['3', 'Service Types']].map(([n, l]) => (
                    <div key={l}>
                      <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#8E7737', fontFamily: 'var(--font-display)', lineHeight: 1 }}>{n}</div>
                      <div style={{ fontSize: '0.68rem', color: '#5C6D60', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.2rem' }}>{l}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right: floating pin tags + images (3D is behind) */}
              <div style={{ position: 'relative', height: '520px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Main image frame */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 1 }}
                  style={{
                    width: '74%', height: '420px', borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow: '0 24px 70px rgba(0,0,0,0.13)',
                    border: '3px solid rgba(255,255,255,0.8)',
                  }}
                >
                  <img src="/images/hero_tablescape.png" alt="Luxury tablescape" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>

                {/* Pin tags */}
                {TAGS.map(tag => (
                  <motion.div
                    key={tag.label}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: tag.delay, duration: 0.6, ease: 'backOut' }}
                    style={{
                      position: 'absolute', top: tag.top, left: tag.left,
                      transform: `rotate(${tag.rotate})`,
                      background: '#FFFFFF',
                      border: '1px solid rgba(188,163,86,0.35)',
                      borderRadius: '50px', padding: '0.45rem 0.9rem',
                      fontSize: '0.72rem', fontWeight: '700', color: '#3a4a3e',
                      boxShadow: '0 6px 18px rgba(0,0,0,0.10)',
                      whiteSpace: 'nowrap', zIndex: 5,
                    }}
                  >
                    {tag.label}
                  </motion.div>
                ))}

                {/* Mini image bottom-right */}
                <div style={{
                  position: 'absolute', bottom: '2rem', right: '0',
                  width: '44%', height: '155px', borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: '0 12px 36px rgba(0,0,0,0.12)',
                  border: '3px solid rgba(255,255,255,0.85)',
                }}>
                  <img src="/images/mini_box.png" alt="Mini Box" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </section>

      {/* ══════════════ HOW IT WORKS ══════════════ */}
      <section
        ref={howRef}
        style={{
          padding: isMobile ? '3rem 0' : '5rem 0',
          background: 'var(--bg-secondary)',
          position: 'relative', zIndex: 10,
        }}
      >
        <div style={{
          position: 'absolute', top: 0, left: '8%', right: '8%', height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(188,163,86,0.3), transparent)',
        }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.2rem' }}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={howInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}
          >
            <span style={{ color: '#8E7737', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.22em' }}>
              Our Process
            </span>
            <h2 className="title-decor" style={{ fontSize: isMobile ? '1.8rem' : 'clamp(1.8rem, 3vw, 2.4rem)', marginTop: '0.4rem', marginBottom: '0.5rem' }}>
              How It Works
            </h2>
            <p style={{ maxWidth: '420px', margin: '0 auto', fontSize: '0.88rem' }}>
              We manage every detail so you can focus entirely on your guests.
            </p>
          </motion.div>

          {isMobile ? (
            /* Mobile: vertical stacked cards */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '0 0.2rem' }}>
              {STEPS.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -24 }}
                  animate={howInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: '1.1rem',
                    background: '#FFFFFF', borderRadius: '18px',
                    padding: '1.4rem 1.2rem',
                    boxShadow: '0 4px 18px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(188,163,86,0.12)',
                  }}
                >
                  {/* Step icon circle */}
                  <div style={{
                    width: '48px', height: '48px', flexShrink: 0,
                    borderRadius: '50%', background: '#FFFFFF',
                    border: '2px solid rgba(188,163,86,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: step.color,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  }}>
                    {step.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'rgba(188,163,86,0.2)', fontWeight: '800', lineHeight: 1 }}>{step.num}</span>
                      <h3 style={{ fontSize: '0.98rem', color: '#1C2E24', lineHeight: 1.3 }}>{step.title}</h3>
                    </div>
                    <p style={{ fontSize: '0.83rem', color: '#5C6D60', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            /* Desktop: horizontal arrow timeline */
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              {STEPS.map((step, idx) => (
                <React.Fragment key={idx}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={howInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: idx * 0.2 }}
                    style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 1rem' }}
                  >
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '50%',
                      background: '#FFFFFF', border: '2px solid rgba(188,163,86,0.28)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: step.color, boxShadow: '0 8px 24px rgba(0,0,0,0.07)',
                      marginBottom: '1.5rem', position: 'relative', zIndex: 2,
                    }}>
                      {step.icon}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '3.2rem', color: 'rgba(188,163,86,0.13)', fontWeight: '800', lineHeight: 1, marginBottom: '-0.6rem' }}>
                      {step.num}
                    </div>
                    <div style={{ background: '#FFFFFF', borderRadius: '20px', padding: '1.6rem 1.4rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid rgba(188,163,86,0.12)', marginTop: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.05rem', color: '#1C2E24', marginBottom: '0.6rem' }}>{step.title}</h3>
                      <p style={{ fontSize: '0.86rem', lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
                    </div>
                  </motion.div>
                  {idx < STEPS.length - 1 && (
                    <div style={{ alignSelf: 'flex-start', marginTop: '2.2rem', color: 'rgba(188,163,86,0.4)', flexShrink: 0 }}>
                      <ArrowRight size={22} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
