import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const isMobile = useWindowWidth() < 768;
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 });

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'decor', label: 'Tablescapes & Decor' },
    { id: 'gourmet', label: 'Private Kitchen' },
    { id: 'gifting', label: 'Mini Boxes' }
  ];

  const galleryItems = [
    { id: 1,  category: 'decor',    title: 'Forrest Essentials Launch',       subtitle: 'Mogra & Sheer Sunscreen Spray brand event tablescape.',           image: '/images/sustainable_decor.png' },
    { id: 2,  category: 'decor',    title: 'Goutham Jewelers Showcase',        subtitle: 'Tablescape for Chennai\'s 130-year legacy jewellery brand.',       image: '/images/hero_tablescape.png' },
    { id: 3,  category: 'decor',    title: 'ECR Bridal Shower',                subtitle: 'Organic pastel floral tablescape and ambient candle setting.',      image: '/images/og_image.png' },
    { id: 4,  category: 'decor',    title: 'Mediterranean Sun Lunch',          subtitle: 'Citrus baskets, lemon oil and fresh rosemary tablescape.',          image: '/images/sustainable_decor.png' },
    { id: 5,  category: 'gourmet',  title: 'Graze & Gather Wedding Stall',     subtitle: 'Premium grazing board with artisanal cheeses, nuts & berries.',     image: '/images/private_cuisine.png' },
    { id: 6,  category: 'gourmet',  title: 'Intimate Mediterranean Soirée',    subtitle: 'Chef-curated 5-course plated dinner with local ingredients.',       image: '/images/private_cuisine.png' },
    { id: 7,  category: 'gourmet',  title: 'Truffle Risotto Plating',          subtitle: 'Creamy Arborio, black truffle paste, gold leaf & microgreens.',     image: '/images/og_image.png' },
    { id: 8,  category: 'gourmet',  title: 'Mushroom Truffle Tagliatelle',     subtitle: 'Handcrafted pasta with sautéed wild mushrooms and cream sauce.',    image: '/images/private_cuisine.png' },
    { id: 9,  category: 'gifting',  title: 'Aesthetic Breakfast Mini Box',     subtitle: 'Croissants, honey jars & fresh berries for a birthday surprise.',   image: '/images/mini_box.png' },
    { id: 10, category: 'gifting',  title: 'Corporate Curation Pack',          subtitle: 'Sustainable gifting with organic treats and monogramming.',          image: '/images/mini_box.png' },
    { id: 11, category: 'gifting',  title: 'Anniversary Hamper Curation',      subtitle: 'Pastries, rosebuds, and gold calligraphed personalised cards.',     image: '/images/mini_box.png' },
    { id: 12, category: 'gifting',  title: 'Housewarming Grazing Box',         subtitle: 'Crackers, olives, brie, and a hand-poured soy wax candle.',         image: '/images/mini_box.png' }
  ];

  const filteredItems = filter === 'all' ? galleryItems : galleryItems.filter(i => i.category === filter);

  const categoryLabel = { decor: 'Tablescapes & Decor', gourmet: 'Gourmet Menu', gifting: 'Mini Box' };

  return (
    <section
      id="portfolio-grid"
      style={{
        background: '#FAF9F6',
        overflow: 'hidden',
        paddingTop: isMobile ? '3rem' : '4.5rem',
        paddingBottom: isMobile ? '3.5rem' : '6rem',
        borderTop: '1px solid rgba(188, 163, 86, 0.15)',
      }}
    >
      <div className="container" style={{ padding: isMobile ? '0 1.2rem' : '0 2rem' }}>

        {/* Clean, minimalist Collection Header */}
        <div ref={headerRef}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ textAlign: 'center', marginBottom: '2.5rem' }}
          >
            <span style={{
              color: '#8E7737',
              fontSize: '0.72rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.22em',
              display: 'block',
              marginBottom: '0.4rem'
            }}>Collection</span>
            
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: '#1C2E24',
              margin: '0 0 1rem 0'
            }}>
              Curated Portfolio
            </h2>
            
            <div style={{ width: '40px', height: '1px', background: 'rgba(188,163,86,0.5)', margin: '0 auto' }} />
          </motion.div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map(cat => {
            const selected = filter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                style={{
                  background: selected ? '#1C2E24' : 'transparent',
                  border: selected ? '1px solid #1C2E24' : '1px solid rgba(28, 46, 36, 0.15)',
                  color: selected ? '#FAF9F6' : '#5C6D60',
                  padding: '0.5rem 1.2rem',
                  borderRadius: '30px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div layout style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: isMobile ? '0.8rem' : '1.5rem'
        }}>
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
                style={{
                  borderRadius: isMobile ? '12px' : '16px',
                  overflow: 'hidden',
                  position: 'relative',
                  height: isMobile ? '200px' : '340px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                  background: '#fff'
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    position: 'absolute', inset: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover', zIndex: 0,
                    transition: 'transform 0.7s ease'
                  }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(28,46,36,0.88) 0%, rgba(28,46,36,0.2) 55%, transparent 100%)',
                  zIndex: 1
                }} />
                <div style={{ padding: isMobile ? '0.9rem' : '1.8rem', position: 'relative', zIndex: 2, width: '100%' }}>
                  <span style={{
                    color: 'var(--accent-gold-light)',
                    fontSize: isMobile ? '0.58rem' : '0.7rem', fontWeight: '700',
                    textTransform: 'uppercase', letterSpacing: '0.14em',
                    display: 'block', marginBottom: '0.3rem'
                  }}>
                    {categoryLabel[item.category]}
                  </span>
                  <h3 style={{ fontSize: isMobile ? '0.85rem' : '1.2rem', color: '#FAF9F6', marginBottom: isMobile ? '0' : '0.4rem', lineHeight: 1.25 }}>
                    {item.title}
                  </h3>
                  {!isMobile && (
                    <p style={{ fontSize: '0.8rem', color: 'rgba(250,249,246,0.75)', lineHeight: '1.4' }}>
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
