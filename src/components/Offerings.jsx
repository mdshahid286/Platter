import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { UtensilsCrossed, Sparkles, Gift, ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react';

function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

export default function Offerings({ setView }) {
  const isMobile = useWindowWidth() < 768;
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.1 });

  const services = [
    {
      id: 'gourmet',
      icon: <UtensilsCrossed size={26} />,
      title: 'Private Menus & Gourmet Dishes',
      description: 'Turn your meals into fine-dining moments. Chef-curated gastronomy styled perfectly for your home table.',
      price: '₹2,500',
      priceUnit: 'per guest',
      scale: '5 to 30 guests',
      inclusions: [
        'Personalised menu design & tasting',
        'Premium ingredient sourcing',
        'On-site cooking & elegant plating',
        'Complete kitchen cleanup'
      ],
      image: '/images/private_cuisine.png',
      tag: 'Catering',
      accent: '#7a5c2e'
    },
    {
      id: 'tablescapes',
      icon: <Sparkles size={26} />,
      title: 'Tablescapes & Decor Styling',
      description: 'Exquisite themed tabletop styling, ambient setups, and custom floral design for beautiful celebrations.',
      price: '₹15,000',
      priceUnit: 'starting rate',
      scale: '10 to 150 guests',
      inclusions: [
        'Floral design & arrangement',
        'Premium tableware & cutlery rental',
        'Custom ambient lighting setup',
        'Full setup & post-event teardown'
      ],
      image: '/images/hero_tablescape.png',
      tag: 'Styling',
      accent: '#5c6d40'
    },
    {
      id: 'miniboxes',
      icon: <Gift size={26} />,
      title: 'Curated Mini Boxes',
      description: 'Elegant personal and corporate surprise boxes loaded with premium treats, monogram detailing, and charm.',
      price: '₹1,200',
      priceUnit: 'per box',
      scale: '1 to 15 boxes',
      inclusions: [
        'Artisanal treats & fresh pastries',
        'Fresh berries & organic honey',
        'Gold-monogrammed personalised card',
        'Eco-friendly aesthetic packaging'
      ],
      image: '/images/mini_box.png',
      tag: 'Gifting',
      accent: '#8e5c3a'
    }
  ];

  return (
    <section
      id="offerings"
      style={{
        overflow: 'hidden',
        paddingTop: isMobile ? '5.5rem' : '7rem',
        paddingBottom: isMobile ? '3rem' : '5rem',
        background: 'var(--bg-primary)'
      }}
    >
      <div className="container" style={{ padding: isMobile ? '0 1.1rem' : '0 2rem' }}>

        {/* Back */}
        <motion.button
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => setView('home')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: 'none',
            border: 'none',
            color: 'var(--accent-gold-dark)',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontSize: '0.88rem',
            fontWeight: '600',
            marginBottom: '2.5rem',
            letterSpacing: '0.02em'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateX(-4px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
        >
          <ArrowLeft size={15} /> Back to Home
        </motion.button>

        {/* Header */}
        <div ref={headerRef}>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <span style={{
              color: 'var(--accent-gold-dark)',
              fontSize: '0.78rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.22em'
            }}>
              Our Creations
            </span>
            <h2 className="title-decor" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', marginTop: '0.5rem' }}>
              Offerings & Pricing
            </h2>
            <p style={{ maxWidth: '580px', margin: '0 auto' }}>
              Transparent, honest starting prices for premium experiences in Chennai and across Tamil Nadu.
            </p>
          </motion.div>
        </div>

        {/* Cards */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: isMobile ? '1.4rem' : '2rem'
          }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={gridInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: index * 0.18 }}
              className="glass-panel"
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                background: '#FFFFFF',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                  src={service.image}
                  alt={service.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute', top: '1rem', right: '1rem',
                  background: 'rgba(255,255,255,0.9)',
                  color: service.accent,
                  padding: '0.3rem 0.85rem',
                  fontSize: '0.7rem', fontWeight: '700', borderRadius: '50px',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                }}>
                  {service.tag}
                </div>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(255,255,255,0.5) 0%, transparent 60%)'
                }} />
              </div>

              {/* Body */}
              <div style={{ padding: '1.8rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ color: service.accent }}>{service.icon}</div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '1.5rem', color: 'var(--accent-gold-dark)', fontWeight: '700', fontFamily: 'var(--font-display)' }}>
                      {service.price}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>
                      {service.priceUnit}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.25rem', lineHeight: 1.3 }}>
                    {service.title}
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: service.accent, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {service.scale}
                  </span>
                </div>

                <p style={{ fontSize: '0.88rem', lineHeight: '1.65', color: 'var(--text-secondary)' }}>
                  {service.description}
                </p>

                <hr style={{ border: 0, height: '1px', background: 'rgba(188,163,86,0.15)', margin: '0.2rem 0' }} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.73rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    What's Included
                  </span>
                  {service.inclusions.map((inc, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle size={12} style={{ color: service.accent, flexShrink: 0 }} />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setView('book')}
                  className="btn-gold"
                  style={{ marginTop: 'auto', justifyContent: 'center', padding: '0.75rem' }}
                >
                  Book Consultation <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Additional Content Section 1: The Curation Process ── */}
        <div style={{ marginTop: isMobile ? '4rem' : '7rem', borderTop: '1px solid rgba(188,163,86,0.18)', paddingTop: isMobile ? '3rem' : '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '2.5rem' : '4rem' }}>
            <span style={{
              color: 'var(--accent-gold-dark)',
              fontSize: '0.72rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.22em'
            }}>Process</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '1.8rem' : '2.4rem', color: 'var(--text-primary)', margin: '0.4rem 0 0' }}>
              How We Curate
            </h2>
            <p style={{ maxWidth: '560px', margin: '0.5rem auto 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              From initial vision to clean counters, our 3-step experience design process ensures effortless elegance.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '2rem' : '2.5rem' }}>
            {[
              { step: '01', title: 'Consult & Conceptualise', desc: 'We begin with an in-depth conversation to understand your guest profile, dietary preferences, space layout, and visual theme.' },
              { step: '02', title: 'Bespoke Design & Styling', desc: 'Nivedita drafts a custom culinary menu and pairs it with matching linen, tableware, and custom floral accents.' },
              { step: '03', title: 'Execution & Stewardship', desc: 'Our team handles on-site preparation, cooking, plating, table staging, and full cleanup. You simply host and enjoy.' }
            ].map((p, i) => (
              <div
                key={i}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '2rem 1.6rem',
                  border: '1px solid rgba(188,163,86,0.12)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute', top: '-1rem', right: '-0.5rem',
                  fontSize: '5rem', fontWeight: '900', color: 'rgba(188,163,86,0.06)',
                  fontFamily: 'var(--font-display)', userSelect: 'none', pointerEvents: 'none'
                }}>
                  {p.step}
                </div>
                <h3 style={{ fontSize: '1.1rem', color: '#1C2E24', fontFamily: 'var(--font-display)', fontWeight: '600', marginBottom: '0.6rem' }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#5C6D60', lineHeight: 1.65, margin: 0 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Additional Content Section 2: Why Choose Us / Guarantees ── */}
        <div style={{
          marginTop: isMobile ? '3.5rem' : '6rem',
          background: '#1C2E24',
          borderRadius: '24px',
          padding: isMobile ? '2.5rem 1.6rem' : '4rem',
          color: '#FAF9F6',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 16px 40px rgba(28,46,36,0.15)',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr',
          gap: isMobile ? '2rem' : '4rem',
          alignItems: 'center'
        }}>
          {/* Radial glow background */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 30%, rgba(188,163,86,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
          
          <div>
            <span style={{ color: '#BCA356', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.22em', display: 'block', marginBottom: '0.6rem' }}>
              Hosting Standard
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '1.8rem' : '2.6rem', color: '#FAF9F6', lineHeight: 1.2, margin: 0 }}>
              The Luxury of<br />Bespoke Stewardship
            </h2>
            <p style={{ color: 'rgba(250,249,246,0.65)', lineHeight: 1.78, marginTop: '1.2rem', marginBottom: 0, fontSize: '0.9rem' }}>
              We believe hosting should be a joyous, stress-free experience for the host. When you book a Platter curation, you are not just getting food and styling; you are acquiring the peace of mind that comes with complete on-site coordination and culinary stewardship.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {[
              { title: '🍃 Eco-First Commitments', desc: '100% biodegradable and organic materials for setups and gift packaging.' },
              { title: '👩‍🍳 Michelin-Style Integrity', desc: 'Ingredient transparency, hand-picked local produce, and premium presentation.' },
              { title: '✨ Complete Event Staging', desc: 'Rentals, setups, service coordinators, and total post-event cleanup included.' }
            ].map((item, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '0.8rem', alignItems: 'start' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#BCA356', marginTop: '0.5rem', flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#BCA356', margin: '0 0 0.15rem 0', fontFamily: 'var(--font-display)' }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(250,249,246,0.65)', margin: 0, lineHeight: 1.5 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
