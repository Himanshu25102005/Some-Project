'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';

// Generate particle data once on client
function useParticles(count) {
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    setParticles(
      Array.from({ length: count }, () => ({
        left: `${10 + Math.random() * 80}%`,
        top: `${10 + Math.random() * 80}%`,
        width: 2 + Math.random() * 4,
        height: 2 + Math.random() * 4,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 3,
      }))
    );
  }, [count]);
  return particles;
}

export default function EnvelopePage({ onComplete }) {
  const [phase, setPhase] = useState('sealed');
  const particles = useParticles(12);

  const handleSealClick = useCallback(() => {
    if (phase !== 'sealed') return;
    setPhase('breaking');
    setTimeout(() => setPhase('opening'), 600);
    setTimeout(() => setPhase('revealing'), 1600);
    setTimeout(() => onComplete(), 2800);
  }, [phase, onComplete]);

  return (
    <PageTransition>
      <div className="envelope-page page-section">
        {/* Ambient particles - generated client-side to avoid hydration mismatch */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.width,
              height: p.height,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        <motion.div
          className="envelope-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1], delay: 0.3 }}
        >
          {/* Title above envelope */}
          <motion.p
            className="envelope-subtitle"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            March 23, 2026
          </motion.p>

          {/* Main envelope */}
          <motion.div
            className="envelope-wrapper"
            animate={
              phase === 'revealing'
                ? { scale: 1.05 }
                : {}
            }
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="envelope-body">
              {/* Back flap */}
              <div className="envelope-back-flap">
                <div className="envelope-back-flap-inner" />
              </div>

              {/* Letter inside */}
              <motion.div
                className="letter-preview"
                animate={
                  phase === 'opening' || phase === 'revealing'
                    ? { y: -80, opacity: 1 }
                    : { y: 0, opacity: 0.5 }
                }
                transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 0.3 }}
              >
                <span className="letter-preview-text">
                  A letter written with love...
                </span>
              </motion.div>

              {/* Envelope front face */}
              <div className="envelope-front" />

              {/* Opening flap */}
              <motion.div
                className="envelope-flap"
                animate={
                  phase === 'opening' || phase === 'revealing'
                    ? { rotateX: 180 }
                    : { rotateX: 0 }
                }
                transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
                style={{ transformOrigin: 'top center' }}
              >
                <div className="envelope-flap-inner" />
              </motion.div>

              {/* Wax seal - centered with flexbox wrapper */}
              <AnimatePresence>
                {(phase === 'sealed' || phase === 'breaking') && (
                  <motion.div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 5,
                      pointerEvents: phase === 'sealed' ? 'auto' : 'none',
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.div
                      className="wax-seal"
                      onClick={handleSealClick}
                      exit={{
                        scale: [1, 1.3, 0],
                        opacity: [1, 0.8, 0],
                        rotate: [0, 15, 30],
                      }}
                      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                      whileHover={phase === 'sealed' ? { scale: 1.08 } : {}}
                      whileTap={phase === 'sealed' ? { scale: 0.95 } : {}}
                    >
                      <div className="wax-seal-ring-outer" />
                      <div className="wax-seal-ring" />
                      <div className="wax-seal-stamp">
                        {/* Embossed heart SVG */}
                        <svg width="26" height="24" viewBox="0 0 24 24" style={{
                          filter: 'drop-shadow(0 1px 0 rgba(0,0,0,0.3))',
                          opacity: 0.55,
                          marginBottom: '2px',
                        }}>
                          <path
                            d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                            fill="rgba(255,200,180,0.4)"
                            stroke="rgba(255,200,180,0.25)"
                            strokeWidth="0.5"
                          />
                        </svg>
                        <span className="wax-seal-text">
                          Open Me
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Instruction text */}
          <AnimatePresence>
            {phase === 'sealed' && (
              <motion.p
                style={{
                  fontFamily: 'var(--font-elegant)',
                  fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
                  color: 'var(--warm-gray)',
                  fontStyle: 'italic',
                  letterSpacing: '1px',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
              >
                Click the seal to open
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageTransition>
  );
}
