'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import PageTransition from './PageTransition';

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
