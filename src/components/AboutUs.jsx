import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Leaf, Award, Compass, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

const VALUES = [
  { icon: <Leaf size={22} />, color: '#5c6d40', image: '/images/mini_box.png',           tag: '🌿 Eco Certified',   title: 'Eco-Friendly Packaging',    desc: 'Bespoke packing designed from recyclable, biodegradable materials. Every element represents our green philosophy.' },
  { icon: <Compass size={22} />, color: '#7a5c2e', image: '/images/sustainable_decor.png', tag: '♻️ Zero Waste',      title: 'Sustainable Decor',         desc: 'Artisanal organic tablescapes — wood, dried flowers, and reusable accents for mindful luxury.' },
  { icon: <Award size={22} />, color: '#8e5c3a', image: '/images/private_cuisine.png',    tag: '🥦 Farm to Table',   title: 'Authentic Ingredients',     desc: 'Fresh, organic produce and handpicked local herbs for pure culinary creations.' },
];

const TESTIMONIALS = [
  { quote: "Nivedita transformed our Mogra Range launch into a living piece of art. The tablescape was absolute poetry.", author: "Forrest Essentials", role: "Corporate Launch Event", initials: "FE", color: '#5c6d40' },
  { quote: "The most beautiful breakfast surprise I have ever witnessed. Everything felt incredibly premium.", author: "Priya Sundaram", role: "Anniversary Surprise", initials: "PS", color: '#7a5c2e' },
  { quote: "Our wedding graze table was flawless. Guests were wowed. Platter truly treats hosting as an art form.", author: "Gautham J.", role: "Wedding Festivity Stall", initials: "GJ", color: '#8e5c3a' },
  { quote: "An unforgettable Mediterranean dinner in our home. The custom menu felt like a Michelin-starred experience.", author: "Rohan & Sneha", role: "Intimate Home Dinner", initials: "RS", color: '#5c6d40' },
];

export default function AboutUs() {
  const isMobile = useWindowWidth() < 768;
  
  // States for Mobile Carousels
  const [activeValIdx, setActiveValIdx] = useState(0);
  const [activeTestIdx, setActiveTestIdx] = useState(0);

  const introRef = useRef(null);
  const valuesRef = useRef(null);
  const testimonialsRef = useRef(null);

  const introInView = useInView(introRef, { once: true, amount: 0.15 });
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.1 });
  const testimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.1 });

  return (
    <div style={{ background: '#FAF9F6', minHeight: '100vh', overflow: 'hidden' }}>
      
      {/* ══════════════════════════════════════
          SECTION 1: SAGE GREEN HEADER (Reference 1 style)
      ══════════════════════════════════════ */}
      <section
        style={{
          background: '#B2B68F', // Sage green background
          paddingTop: isMobile ? '6.5rem' : '8.5rem',
          paddingBottom: isMobile ? '3rem' : '5.5rem',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '1100px', width: '100%', padding: '0 1.5rem' }}>
          {/* Logo Heading */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '3.2rem' : '5.8rem',
              fontWeight: '400',
              color: '#1C2E24',
              margin: 0,
              letterSpacing: '0.08em',
              lineHeight: 1.0,
            }}
          >
            PLATTER
          </h1>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: isMobile ? '1.3rem' : '2rem',
              color: '#1C2E24',
              marginTop: '0.25rem',
              marginBottom: isMobile ? '2.5rem' : '4rem',
              textAlign: 'center',
              paddingLeft: isMobile ? '3.5rem' : '14rem',
            }}
          >
            by Nivedita
          </div>

          {/* Patio Courtyard Image with Rounded Corners */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: '100%',
              maxWidth: '850px',
              margin: '0 auto',
              borderRadius: isMobile ? '20px' : '32px',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(28, 46, 36, 0.18)',
              aspectRatio: isMobile ? '16/10' : '16/9',
            }}
          >
            <img
              src="/images/behind_scenes.png"
              alt="Platter Courtyard Patio"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 2: INTRODUCTION & COLLAGE (Reference 2 style)
      ══════════════════════════════════════ */}
      <section
        ref={introRef}
        style={{
          background: '#FAF9F6',
          paddingTop: isMobile ? '3.5rem' : '6.5rem',
          paddingBottom: isMobile ? '4rem' : '8.5rem',
        }}
      >
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1.5rem' }}>
          
          {/* Intro Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={introInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ maxWidth: '680px', margin: '0 auto 4.5rem', textAlign: 'center' }}
          >
            <span style={{
              color: '#8E7737',
              fontSize: '0.72rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.22em',
              display: 'block',
              marginBottom: '0.6rem'
            }}>Our Philosophy</span>
            
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '2rem' : '2.8rem',
              color: '#1C2E24',
              lineHeight: 1.2,
              marginBottom: '1.5rem',
            }}>
              Designed to <em style={{ color: '#8E7737' }}>Delight</em>
            </h2>
            
            <p style={{
              fontSize: isMobile ? '0.98rem' : '1.12rem',
              color: '#3a4a3e',
              lineHeight: 1.75,
              fontWeight: '400',
              margin: '0 0 1.2rem',
            }}>
              At Platter by Nivedita, we treat hosting as a fine art and we are the artists. We design culinary experiences that reflect your vision, bringing together curated gourmet menus, sustainable decor, and intentional details.
            </p>
            <p style={{
              fontSize: '0.9rem',
              color: '#5C6D60',
              lineHeight: 1.8,
              margin: 0,
            }}>
              Based in Chennai and serving Tamil Nadu, we oversee every element of your event. From intimate home dinners to brand events and custom gifting mini boxes, we create moments that feel personal, intentional, and uniquely yours.
            </p>
          </motion.div>

          {/* Staggered Scattered Organic Collage */}
          {isMobile ? (
            /* Mobile Staggered Masonry Grid */
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.8rem',
              alignItems: 'start',
            }}>
              {/* Column A (Left) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.05)', aspectRatio: '3/4' }}>
                  <img src="/images/sustainable_decor.png" alt="Decor" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.05)', aspectRatio: '3/4' }}>
                  <img src="/images/grazing_board.png" alt="Graze Board" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>

              {/* Column B (Right) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1.5rem' }}>
                <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.05)', aspectRatio: '4/3' }}>
                  <img src="/images/mini_box.png" alt="Mini Box" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.05)', aspectRatio: '3/4' }}>
                  <img src="/images/spring_rolls.png" alt="Vietnamese Rolls" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.05)', aspectRatio: '4/3' }}>
                  <img src="/images/gourmet_dish.png" alt="Gourmet Plating" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </div>
          ) : (
            /* Desktop Staggered Organic Collage */
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.15fr 1fr',
              gap: '2rem',
              alignItems: 'start',
              position: 'relative',
            }}>
              {/* Column 1 (Left - Offset Upward) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', transform: 'translateY(-20px)' }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={introInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', aspectRatio: '3/4' }}
                >
                  <img src="/images/sustainable_decor.png" alt="Decor" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={introInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                  style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', aspectRatio: '3/4' }}
                >
                  <img src="/images/spring_rolls.png" alt="Rolls" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>
              </div>

              {/* Column 2 (Center - Offset Downward) */}
              <div style={{ display: 'flex', flexDirection: 'column', transform: 'translateY(40px)' }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={introInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  style={{ borderRadius: '28px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.08)', aspectRatio: '3/4' }}
                >
                  <img src="/images/grazing_board.png" alt="Hummus Board" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>
              </div>

              {/* Column 3 (Right - Neutral Offset) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', transform: 'translateY(10px)' }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={introInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.25 }}
                  whileHover={{ scale: 1.02 }}
                  style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', aspectRatio: '4/3' }}
                >
                  <img src="/images/mini_box.png" alt="Mini Box" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={introInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                  style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', aspectRatio: '4/3' }}
                >
                  <img src="/images/gourmet_dish.png" alt="Gourmet Dish" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 3: VALUES (The PLATTER Way)
      ══════════════════════════════════════ */}
      <section
        ref={valuesRef}
        style={{
          background: '#FAF7F0',
          padding: isMobile ? '3.5rem 1.4rem' : '6.5rem 2rem',
          borderTop: '1px solid rgba(188,163,86,0.15)',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: isMobile ? '1.8rem' : '4.0rem' }}
          >
            <span style={{ color: '#8E7737', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.22em' }}>What We Stand For</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '1.8rem' : '2.4rem', color: '#1C2E24', margin: '0.4rem 0 0' }}>
              The PLATTER Way
            </h2>
          </motion.div>

          {isMobile ? (
            /* Mobile Swipeable Deck */
            <div style={{ position: 'relative', width: '100%' }}>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.06)',
                  border: '1px solid rgba(188,163,86,0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: '370px',
                }}
              >
                {/* Value Card Image */}
                <div style={{ height: '160px', position: 'relative', overflow: 'hidden' }}>
                  <img src={VALUES[activeValIdx].image} alt={VALUES[activeValIdx].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, transparent 40%, rgba(28,46,36,0.4) 100%)` }} />
                  <span style={{
                    position: 'absolute', top: '0.8rem', left: '0.8rem',
                    background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(188,163,86,0.3)',
                    borderRadius: '50px', padding: '0.25rem 0.7rem',
                    fontSize: '0.65rem', fontWeight: '700', color: VALUES[activeValIdx].color,
                  }}>{VALUES[activeValIdx].tag}</span>
                </div>
                {/* Value Card Content */}
                <div style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '10px',
                      background: `${VALUES[activeValIdx].color}15`, border: `1px solid ${VALUES[activeValIdx].color}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: VALUES[activeValIdx].color,
                    }}>
                      {VALUES[activeValIdx].icon}
                    </div>
                    <h3 style={{ fontSize: '1rem', color: '#1C2E24', margin: 0, fontFamily: 'var(--font-display)', fontWeight: '600' }}>
                      {VALUES[activeValIdx].title}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#5C6D60', lineHeight: 1.65, margin: 0 }}>
                    {VALUES[activeValIdx].desc}
                  </p>
                </div>
              </div>

              {/* Progress Navigation Dots */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.55rem', marginTop: '1.2rem' }}>
                {VALUES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveValIdx(i)}
                    style={{
                      width: i === activeValIdx ? '22px' : '8px',
                      height: '8px',
                      borderRadius: '50px',
                      background: i === activeValIdx ? '#8E7737' : 'rgba(142,119,55,0.25)',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Desktop Grid */
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {VALUES.map((val, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
                    border: '1px solid rgba(188,163,86,0.12)',
                  }}
                >
                  <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                    <img src={val.image} alt={val.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span style={{
                      position: 'absolute', top: '0.8rem', left: '0.8rem',
                      background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(188,163,86,0.3)',
                      borderRadius: '50px', padding: '0.25rem 0.7rem',
                      fontSize: '0.65rem', fontWeight: '700', color: val.color,
                    }}>{val.tag}</span>
                  </div>
                  <div style={{ padding: '1.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '10px',
                        background: `${val.color}15`, border: `1px solid ${val.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: val.color,
                      }}>
                        {val.icon}
                      </div>
                      <h3 style={{ fontSize: '1rem', color: '#1C2E24', margin: 0, fontFamily: 'var(--font-display)', fontWeight: '600' }}>{val.title}</h3>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#5C6D60', lineHeight: 1.65, margin: 0 }}>{val.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 4: TESTIMONIALS
      ══════════════════════════════════════ */}
      <section
        ref={testimonialsRef}
        style={{
          background: '#FAF9F6',
          padding: isMobile ? '3.5rem 1.4rem' : '6.5rem 2rem',
          borderTop: '1px solid rgba(188,163,86,0.15)',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: isMobile ? '1.8rem' : '4rem' }}
          >
            <span style={{ color: '#8E7737', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.22em' }}>Kind Words</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '1.8rem' : '2.4rem', color: '#1C2E24', margin: '0.4rem 0 0' }}>
              Client Testimonials
            </h2>
          </motion.div>

          {isMobile ? (
            /* Mobile Testimonials Fade Carousel */
            <div style={{ position: 'relative', width: '100%' }}>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  padding: '1.8rem 1.4rem',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                  border: '1px solid rgba(188,163,86,0.12)',
                  minHeight: '270px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Quote size={28} style={{ color: 'rgba(188,163,86,0.18)', marginBottom: '0.4rem' }} />
                
                <p style={{
                  fontSize: '0.92rem',
                  fontStyle: 'italic',
                  color: '#1C2E24',
                  lineHeight: 1.68,
                  margin: '0 0 1.5rem 0',
                  flexGrow: 1,
                  fontFamily: 'var(--font-display)',
                }}>
                  "{TESTIMONIALS[activeTestIdx].quote}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyStyle: 'flex-end', paddingTop: '1rem', borderTop: '1px solid rgba(188,163,86,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '38px', height: '38px', borderRadius: '50%', flexShrink: 0,
                      background: `linear-gradient(135deg, ${TESTIMONIALS[activeTestIdx].color}, ${TESTIMONIALS[activeTestIdx].color}80)`,
                      color: '#FAF9F6', fontWeight: '700', fontSize: '0.78rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {TESTIMONIALS[activeTestIdx].initials}
                    </div>
                    <div>
                      <div style={{ color: '#8E7737', fontSize: '0.85rem', fontWeight: '700' }}>{TESTIMONIALS[activeTestIdx].author}</div>
                      <div style={{ fontSize: '0.67rem', color: '#5C6D60', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{TESTIMONIALS[activeTestIdx].role}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slider Controls */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', marginTop: '1.2rem' }}>
                <button
                  onClick={() => setActiveTestIdx(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '1px solid rgba(188,163,86,0.25)',
                    color: '#8E7737',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                  }}
                >
                  <ChevronLeft size={16} />
                </button>
                
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#8E7737', fontFamily: 'var(--font-display)' }}>
                  {activeTestIdx + 1} / {TESTIMONIALS.length}
                </span>

                <button
                  onClick={() => setActiveTestIdx(prev => (prev + 1) % TESTIMONIALS.length)}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '1px solid rgba(188,163,86,0.25)',
                    color: '#8E7737',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            /* Desktop Grid */
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.6rem' }}>
              {TESTIMONIALS.map((t, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    padding: '2rem',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.03)',
                    border: '1px solid rgba(188,163,86,0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Quote size={28} style={{ color: 'rgba(188,163,86,0.15)', marginBottom: '0.8rem' }} />
                  <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#1C2E24', lineHeight: 1.7, flexGrow: 1, margin: '0 0 1.5rem 0' }}>
                    "{t.quote}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', paddingTop: '1rem', borderTop: '1px solid rgba(188,163,86,0.08)' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}80)`,
                      color: '#FAF9F6', fontWeight: '700', fontSize: '0.8rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ color: '#8E7737', fontSize: '0.88rem', fontWeight: '700' }}>{t.author}</div>
                      <div style={{ fontSize: '0.7rem', color: '#5C6D60', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
