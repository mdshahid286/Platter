import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, Calendar, Users, Briefcase, Phone, Mail, User, Sparkles, DollarSign } from 'lucide-react';

function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

export default function BookConsultation({ setCurrentPage }) {
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '',
    eventType: 'gourmet', eventDate: '',
    guestCount: '', budget: 'mid', message: ''
  });
  const isMobile = useWindowWidth() < 768;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(formData.name);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', eventType: 'gourmet', eventDate: '', guestCount: '', budget: 'mid', message: '' });
      setCurrentPage('home');
    }, 3500);
  };

  const inputStyle = {
    background: '#FFFFFF',
    border: '1px solid rgba(188,163,86,0.2)',
    borderRadius: '10px',
    padding: '0.85rem 1.1rem',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.92rem',
    transition: 'var(--transition-fast)',
    width: '100%',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
  };

  const labelStyle = {
    fontSize: '0.72rem', color: 'var(--text-secondary)',
    fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase',
    marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.3rem'
  };

  const focus = e => { e.target.style.borderColor = 'var(--accent-gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(188,163,86,0.1)'; };
  const blur = e => { e.target.style.borderColor = 'rgba(188,163,86,0.2)'; e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; };

  return (
    <section style={{ minHeight: '100vh', paddingTop: isMobile ? '5rem' : '7rem', paddingBottom: '4rem', background: 'var(--bg-secondary)' }}>
      <div className="container" style={{ maxWidth: '780px', padding: isMobile ? '0 1.1rem' : '0 2rem' }}>

        <motion.button
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setCurrentPage('home')}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
            background: 'none', border: 'none', color: 'var(--accent-gold-dark)',
            cursor: 'pointer', fontFamily: 'var(--font-body)',
            fontSize: '0.88rem', fontWeight: '600', marginBottom: '2rem'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateX(-4px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
        >
          <ArrowLeft size={15} /> Back to Home
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: '#FFFFFF',
            borderRadius: '24px',
            boxShadow: '0 12px 48px rgba(0,0,0,0.07)',
            overflow: 'hidden',
            border: '1px solid rgba(188,163,86,0.12)'
          }}
        >
          {/* Header Banner */}
          <div style={{
            background: 'linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%)',
            padding: isMobile ? '1.8rem 1.4rem' : '2.5rem 3rem',
            borderBottom: '1px solid rgba(188,163,86,0.15)'
          }}>
            <span style={{
              color: 'var(--accent-gold-dark)',
              fontSize: '0.75rem', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.22em'
            }}>
              Book a Consultation
            </span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', marginTop: '0.4rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              Let's Design Your Occasion
            </h2>
            <p style={{ marginTop: '0.5rem', maxWidth: '500px' }}>
              Share your event vision below. We'll craft a personalised proposal covering gourmet menus and exquisite styling.
            </p>
          </div>

          {/* Form / Success */}
          <div style={{ padding: isMobile ? '1.6rem 1.4rem' : '2.5rem 3rem' }}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  style={{
                    textAlign: 'center', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', gap: '1.4rem', padding: '3rem 0'
                  }}
                >
                  <div style={{
                    width: '68px', height: '68px', borderRadius: '50%',
                    background: 'rgba(188,163,86,0.1)',
                    color: 'var(--accent-gold-dark)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Sparkles size={32} className="floating-element" />
                  </div>
                  <h2 style={{ fontSize: '1.9rem', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                    Consultation Request Received!
                  </h2>
                  <p style={{ maxWidth: '460px', margin: '0 auto', fontSize: '0.95rem' }}>
                    Thank you, <strong>{submittedName}</strong>. Nivedita and her team will review your event and reach out within 24 hours.
                  </p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    Redirecting you to the home page...
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}
                >
                  {/* Row 1: Name, Email, Phone */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.2rem' }}>
                    {[
                      { label: 'Full Name', icon: <User size={11} />, key: 'name', type: 'text', placeholder: 'Rahul Sharma' },
                      { label: 'Email Address', icon: <Mail size={11} />, key: 'email', type: 'email', placeholder: 'rahul@example.com' },
                      { label: 'Contact Number', icon: <Phone size={11} />, key: 'phone', type: 'tel', placeholder: '+91 98765 43210' }
                    ].map(field => (
                      <div key={field.key} style={{ display: 'flex', flexDirection: 'column' }}>
                        <label style={labelStyle}>{field.icon} {field.label}</label>
                        <input
                          required type={field.type} placeholder={field.placeholder}
                          value={formData[field.key]}
                          onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                          style={inputStyle} onFocus={focus} onBlur={blur}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Row 2: Event Type, Date, Guest Count */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.2rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <label style={labelStyle}><Briefcase size={11} /> Experience Type</label>
                      <select
                        value={formData.eventType}
                        onChange={e => setFormData({ ...formData, eventType: e.target.value })}
                        style={{ ...inputStyle, cursor: 'pointer' }}
                      >
                        <option value="gourmet">Private Menus & Gourmet</option>
                        <option value="decor">Tablescapes & Decor</option>
                        <option value="minibox">Curated Mini Boxes</option>
                        <option value="corporate">Corporate Collaboration</option>
                        <option value="other">Other Celebration</option>
                      </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <label style={labelStyle}><Calendar size={11} /> Preferred Date</label>
                      <input
                        required type="date" value={formData.eventDate}
                        onChange={e => setFormData({ ...formData, eventDate: e.target.value })}
                        style={inputStyle}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <label style={labelStyle}><Users size={11} /> Guest Count</label>
                      <input
                        required type="number" min="1" placeholder="e.g. 15"
                        value={formData.guestCount}
                        onChange={e => setFormData({ ...formData, guestCount: e.target.value })}
                        style={inputStyle} onFocus={focus} onBlur={blur}
                      />
                    </div>
                  </div>

                  {/* Budget Tiers */}
                  <div>
                    <label style={{ ...labelStyle, marginBottom: '0.8rem' }}><DollarSign size={11} /> Budget Scale</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.9rem' }}>
                      {[
                        { id: 'standard', label: 'Bespoke Standard', desc: 'Starting ranges' },
                        { id: 'mid', label: 'Premium Selection', desc: 'Custom styling' },
                        { id: 'elite', label: 'Signature Grandeur', desc: 'Top-tier curation' }
                      ].map(tier => {
                        const sel = formData.budget === tier.id;
                        return (
                          <div
                            key={tier.id}
                            onClick={() => setFormData({ ...formData, budget: tier.id })}
                            style={{
                              background: sel ? 'rgba(188,163,86,0.08)' : '#FAFAFA',
                              border: sel ? '1.5px solid var(--accent-gold)' : '1px solid rgba(188,163,86,0.2)',
                              borderRadius: '12px', padding: '1rem',
                              cursor: 'pointer', textAlign: 'center',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            <div style={{ color: sel ? 'var(--accent-gold-dark)' : 'var(--text-primary)', fontWeight: '600', fontSize: '0.88rem' }}>
                              {tier.label}
                            </div>
                            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                              {tier.desc}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={labelStyle}>Dietary Preferences & Styling Inspirations</label>
                    <textarea
                      required rows="4"
                      placeholder="Describe your vision (e.g. Mogra theme, Mediterranean small plates, vegan options, specific table styles)..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      style={{ ...inputStyle, resize: 'none' }}
                      onFocus={focus} onBlur={blur}
                    />
                  </div>

                  <button type="submit" className="btn-gold" style={{ justifyContent: 'center', padding: '1rem', fontSize: '1rem' }}>
                    Send Consultation Request <Send size={15} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
