'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import PageTransition from './PageTransition';

// Premium floating SVG elements — cooking, Dubai, family, friends
function FloatingElements() {
  const elements = [
    // Chef hat
    { x: '5%', y: '8%', size: 50, delay: 0, content: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" width="100%" height="100%">
        <path d="M16 42h32v4a2 2 0 01-2 2H18a2 2 0 01-2-2v-4z" fill="currentColor" opacity="0.3"/>
        <path d="M20 42V28c0-6.6 5.4-12 12-12s12 5.4 12 12c4.4 0 8 3.6 8 8s-3.6 8-8 8H20c-4.4 0-8-3.6-8-8s3.6-8 8-8z"/>
        <path d="M24 42v-8M32 42v-10M40 42v-8" strokeOpacity="0.4"/>
      </svg>
    )},
    // Whisk
    { x: '90%', y: '15%', size: 40, delay: 1.2, content: (
      <svg viewBox="0 0 24 48" fill="none" stroke="currentColor" strokeWidth="1" width="100%" height="100%">
        <path d="M12 48v-20"/>
        <path d="M8 2c0 6 4 12 4 26M16 2c0 6-4 12-4 26" strokeLinecap="round"/>
        <path d="M6 4c0 6 6 10 6 24M18 4c0 6-6 10-6 24" strokeLinecap="round" strokeOpacity="0.6"/>
        <path d="M10 3c0 6 2 10 2 25M14 3c0 6-2 10-2 25" strokeLinecap="round" strokeOpacity="0.4"/>
      </svg>
    )},
    // Fork and knife (utensils)
    { x: '88%', y: '55%', size: 45, delay: 0.5, content: (
      <svg viewBox="0 0 32 48" fill="none" stroke="currentColor" strokeWidth="1.2" width="100%" height="100%">
        <path d="M8 2v12c0 2 2 4 4 4v28" strokeLinecap="round"/>
        <path d="M4 2v8M8 2v8M12 2v8" strokeLinecap="round" strokeOpacity="0.6"/>
        <path d="M24 2v0c0 8-4 12-4 18h4v26" strokeLinecap="round"/>
      </svg>
    )},
    // Burj Khalifa silhouette
    { x: '92%', y: '35%', size: 65, delay: 2, content: (
      <svg viewBox="0 0 30 80" fill="currentColor" opacity="0.7" width="100%" height="100%">
        <path d="M14 80V25L15 2l1 23v55h-2z"/>
        <path d="M10 80V50h4v30h-4z" opacity="0.6"/>
        <path d="M16 80V50h4v30h-4z" opacity="0.6"/>
        <path d="M12 50l3-15 3 15h-6z" opacity="0.5"/>
        <path d="M7 80V60h3v20H7z" opacity="0.4"/>
        <path d="M20 80V60h3v20h-3z" opacity="0.4"/>
      </svg>
    )},
    // Airplane (taking the leap)
    { x: '8%', y: '52%', size: 38, delay: 1.8, content: (
      <svg viewBox="0 0 48 48" fill="currentColor" opacity="0.6" width="100%" height="100%">
        <path d="M46 2L20 22l-8-4L2 24l12 4 4 12 6-10 4 8L46 2z"/>
        <path d="M20 22l8 8" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4"/>
      </svg>
    )},
    // Heart (family & love)
    { x: '4%', y: '75%', size: 32, delay: 2.5, content: (
      <svg viewBox="0 0 24 24" fill="currentColor" opacity="0.6" width="100%" height="100%">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    )},
    // Star (success / aspiration)
    { x: '85%', y: '80%', size: 28, delay: 0.8, content: (
      <svg viewBox="0 0 24 24" fill="currentColor" opacity="0.5" width="100%" height="100%">
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/>
      </svg>
    )},
    // Cooking pot
    { x: '6%', y: '30%', size: 42, delay: 1.5, content: (
      <svg viewBox="0 0 48 40" fill="none" stroke="currentColor" strokeWidth="1.5" width="100%" height="100%">
        <ellipse cx="24" cy="14" rx="18" ry="4" opacity="0.6"/>
        <path d="M6 14v14c0 6 8 10 18 10s18-4 18-10V14" strokeLinecap="round"/>
        <path d="M2 14h4M42 14h4" strokeLinecap="round" strokeOpacity="0.7"/>
        <path d="M18 4c0-2 2-3 3-3s3 1 3 3" strokeLinecap="round" strokeOpacity="0.5"/>
        <path d="M22 5c0-2 1-4 2-4s2 2 2 4" strokeLinecap="round" strokeOpacity="0.4"/>
        <path d="M26 4c0-2 1-3 2-3s3 1 3 3" strokeLinecap="round" strokeOpacity="0.3"/>
      </svg>
    )},
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
      {elements.map((el, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute', left: el.x, top: el.y,
            width: el.size, height: el.size,
            color: 'var(--gold)', opacity: 0,
          }}
          animate={{
            y: [-8, 8, -8],
            rotate: [-2, 2, -2],
            opacity: [0.12, 0.20, 0.12],
          }}
          transition={{
            duration: 6 + i * 0.5,
            repeat: Infinity,
            delay: el.delay,
            ease: 'easeInOut',
          }}
        >
          {el.content}
        </motion.div>
      ))}
    </div>
  );
}

const memories = [
  {
    year: 'The Beginning',
    caption: 'Where it all started... the first chapter of a beautiful story that would take you across the world.',
    images: ['/images/pic 1.jpeg', '/images/pic 2.jpeg'],
  },
  {
    year: 'Growing Up',
    caption: 'Those days of discovering your passion for cooking, turning simple ingredients into something magical.',
    images: ['/images/pic 3.jpeg', '/images/pic4 .jpeg'],
  },
  {
    year: 'The Kitchen Dream',
    caption: 'When the kitchen became your stage, and every dish became a masterpiece waiting to happen.',
    images: ['/images/pic 5.jpeg'],
  },
  {
    year: 'Taking The Leap',
    caption: 'The courage to pack your dreams and fly to Dubai, chasing a future most only imagine.',
    images: ['/images/pic 6.jpeg', '/images/pic7.jpeg'],
  },
  {
    year: 'Dubai Days',
    caption: 'Where five-star kitchens became your playground and the world recognized your talent.',
    images: ['/images/pic8.jpeg', '/images/pic9.jpeg'],
  },
  {
    year: 'Today',
    caption: 'Standing tall at 24, a professional chef, an inspiration, and someone we are endlessly proud of.',
    images: ['/images/pic10.jpeg'],
  },
];

function TimelineCard({ memory, index, isMobile }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="timeline-item"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      {/* Glowing node */}
      <motion.div
        className="timeline-node"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
      />

      {/* Card */}
      <motion.div
        className="timeline-card"
        initial={{
          opacity: 0,
          x: isMobile ? 30 : (index % 2 === 0 ? -40 : 40),
          y: 20,
        }}
        animate={
          isInView
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: isMobile ? 30 : (index % 2 === 0 ? -40 : 40), y: 20 }
        }
        transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
      >
        <span className="timeline-year">{memory.year}</span>

        {/* Image(s) */}
        <div className={memory.images.length > 1 ? 'timeline-image-grid' : ''}>
          {memory.images.map((src, imgIdx) => (
            <div key={imgIdx} className="timeline-image-wrapper">
              <img
                src={src}
                alt={`${memory.year} - Photo ${imgIdx + 1}`}
                className="timeline-image"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <p className="timeline-caption">{memory.caption}</p>
      </motion.div>
    </motion.div>
  );
}

export default function MemoryLane({ onNext }) {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const timelineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <PageTransition>
      <div className="memory-page page-section">
        <FloatingElements />
        <div className="memory-content" ref={containerRef}>
          {/* Header */}
          <motion.div
            className="memory-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2>A Walk Through Our Beautiful Memories</h2>
            <div className="memory-header-line" />
          </motion.div>

          {/* Timeline */}
          <div className="timeline">
            {/* Animated timeline progress line */}
            <motion.div
              style={{
                position: 'absolute',
                left: isMobile ? '20px' : '50%',
                top: 0,
                width: '2px',
                height: timelineHeight,
                background: 'linear-gradient(180deg, var(--gold), var(--gold-light))',
                transform: 'translateX(-50%)',
                zIndex: 1,
                boxShadow: '0 0 10px rgba(201, 168, 76, 0.4)',
              }}
            />

            {memories.map((memory, index) => (
              <TimelineCard key={index} memory={memory} index={index} isMobile={isMobile} />
            ))}
          </div>

          {/* Continue button */}
          <div className="nav-button-center">
            <motion.button
              className="nav-button"
              onClick={onNext}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Read Your Letter
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
