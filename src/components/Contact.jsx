import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Sparkles, Phone, ChevronDown } from 'lucide-react';

function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

export default function Contact({ setView }) {
  const faqRef = useRef(null);
  const ctaRef = useRef(null);
  const faqInView = useInView(faqRef, { once: true, amount: 0.1 });
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.1 });
  const [openFaq, setOpenFaq] = useState(null);
  const isMobile = useWindowWidth() < 768;

  const faqs = [
    {
      q: 'What is the minimum scale for a private chef experience?',
      a: 'Our private chef dining experiences are curated for intimate gatherings starting from 5 guests up to 30 guests to maintain absolute culinary perfection and plating quality.'
    },
    {
      q: 'Do you accommodate dietary restrictions and allergies?',
      a: 'Absolutely. We curate custom menus for vegetarian, vegan, gluten-free, Jain, and allergen-specific requirements. All dietary details are discussed during the menu styling phase.'
    },
    {
      q: 'How far in advance should we make a booking?',
      a: 'We recommend 7–10 days for mini boxes, and 2–3 weeks for bespoke private dinners and tablescape styling, as custom menu and floral/table design mockups take time.'
    },
    {
      q: 'Do you serve areas outside of Chennai?',
      a: 'Yes! We\'re based in Chennai but serve private and corporate events across Tamil Nadu. Out-of-station logistics are finalised during our initial consultation call.'
    },
    {
      q: 'What are your payment terms?',
      a: 'We require a 50% advance to confirm the booking, with the balance due 48 hours before the event. We accept UPI, bank transfer, and online payments.'
    }
  ];

  const contactItems = [
    {
      icon: <svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
      label: 'Follow @platter.by.nivedita',
      href: 'https://www.instagram.com/platter.by.nivedita/'
    },
    { icon: <Phone size={17} />, label: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: <Mail size={17} />, label: 'hello@platterbynivedita.com', href: 'mailto:hello@platterbynivedita.com' },
    { icon: <MapPin size={17} />, label: 'Chennai, Tamil Nadu, India', href: null }
  ];

  return (
    <section
      id="contact"
      style={{ background: 'var(--bg-secondary)', paddingBottom: '3rem', overflow: 'hidden', paddingTop: isMobile ? '2rem' : '4rem' }}
    >
      <div className="container" style={{ padding: isMobile ? '0 1.1rem' : '0 2rem' }}>

        {/* ── FAQs ── */}
        <div ref={faqRef} style={{ marginBottom: '5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <span style={{
              color: 'var(--accent-gold-dark)',
              fontSize: '0.78rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.22em'
            }}>FAQs</span>
            <h2 className="title-decor" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', marginTop: '0.5rem' }}>
              Common Enquiries
            </h2>
          </motion.div>

          <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid rgba(188,163,86,0.18)',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: isMobile ? '1.1rem 1.3rem' : '1.3rem 1.6rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-body)',
                      fontWeight: '600',
                      fontSize: isMobile ? '0.92rem' : '1.05rem',
                      color: 'var(--text-primary)',
                      gap: '1rem'
                    }}
                  >
                    <span>{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ color: 'var(--accent-gold-dark)', flexShrink: 0 }}
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div style={{
                          padding: isMobile ? '0 1.3rem 1.2rem' : '0 1.6rem 1.4rem',
                          fontSize: isMobile ? '0.84rem' : '0.92rem',
                          lineHeight: '1.65',
                          color: 'var(--text-secondary)',
                          borderTop: '1px solid rgba(188,163,86,0.08)'
                        }}>
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Get in Touch ── */}
        <div ref={ctaRef}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1fr',
            gap: isMobile ? '2.5rem' : '4rem',
            alignItems: 'start',
            marginBottom: '5rem'
          }}>
            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={ctaInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              style={{
                padding: '2.8rem 2.5rem',
                borderRadius: '20px',
                border: '1px solid rgba(188,163,86,0.2)',
                textAlign: 'center',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: '1.4rem',
                background: '#FFFFFF',
                boxShadow: '0 8px 32px rgba(0,0,0,0.06)'
              }}
            >
              <div style={{
                width: '58px', height: '58px', borderRadius: '50%',
                background: 'rgba(188,163,86,0.1)',
                color: 'var(--accent-gold-dark)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Sparkles size={26} className="floating-element" />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                Book a Consultation
              </h3>
              <p style={{ fontSize: '0.9rem' }}>
                Fill our detailed reservation request form with your event type, date, guest count, and styling vision.
              </p>
              <button
                onClick={() => setView('book')}
                className="btn-gold"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Start Curation Form
              </button>
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={ctaInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}
            >
              <div>
                <h3 style={{ fontSize: '1.65rem', marginBottom: '0.8rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)', lineHeight: 1.25 }}>
                  Let's Curate<br />Something Beautiful
                </h3>
                <p>
                  Whether it's an intimate home dinner, a brand event, or a bridal shower in Chennai — we bring bespoke culinary art and styling to your table.
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
                {contactItems.map((item, idx) => {
                  const isInstagram = item.href && item.href.includes('instagram.com');
                  const inner = (
                    <>
                      <div style={{
                        width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
                        background: isInstagram ? 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366)' : 'rgba(188,163,86,0.08)',
                        border: isInstagram ? 'none' : '1px solid rgba(188,163,86,0.18)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: isInstagram ? '#FFFFFF' : 'var(--accent-gold-dark)'
                      }}>
                        {isInstagram ? (
                          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        ) : item.icon}
                      </div>
                      <span style={{
                        fontSize: '0.95rem',
                        fontWeight: isInstagram ? '700' : '400',
                        color: isInstagram ? '#1C2E24' : 'var(--text-primary)'
                      }}>
                        {item.label}
                      </span>
                    </>
                  );
                  return item.href ? (
                    <a
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.9rem',
                        textDecoration: 'none', transition: 'all 0.3s ease',
                        background: isInstagram ? 'linear-gradient(45deg, rgba(240, 148, 51, 0.08) 0%, rgba(220, 39, 67, 0.08) 50%, rgba(188, 24, 136, 0.08) 100%)' : 'transparent',
                        border: isInstagram ? '1px solid rgba(220, 39, 67, 0.25)' : '1px solid transparent',
                        borderRadius: isInstagram ? '50px' : '0',
                        padding: isInstagram ? '0.35rem 1rem 0.35rem 0.45rem' : '0',
                        boxShadow: isInstagram ? '0 4px 12px rgba(220, 39, 67, 0.08)' : 'none',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.opacity = '0.85';
                        if (isInstagram) e.currentTarget.style.transform = 'scale(1.03)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.opacity = '1';
                        if (isInstagram) e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <hr style={{ border: 0, height: '1px', background: 'rgba(188,163,86,0.18)', marginBottom: '2.5rem' }} />
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '1rem',
          color: 'var(--text-secondary)', fontSize: '0.8rem'
        }}>
          <div>&copy; {new Date().getFullYear()} Platter by Nivedita · Chennai, Tamil Nadu. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>Terms of Service</span>
          </div>
        </div>
      </div>
    </section>
  );
}
