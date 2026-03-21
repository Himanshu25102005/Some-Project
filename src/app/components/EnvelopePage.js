'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';

export default function EnvelopePage({ onComplete }) {
  const [phase, setPhase] = useState('sealed'); // sealed, breaking, opening, revealing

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
        {/* Ambient particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              width: 2 + Math.random() * 4,
              height: 2 + Math.random() * 4,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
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
            March 22, 2026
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
              {/* Back flap (behind) */}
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

              {/* Wax seal */}
              <AnimatePresence>
                {(phase === 'sealed' || phase === 'breaking') && (
                  <motion.div
                    className="wax-seal"
                    onClick={handleSealClick}
                    exit={{
                      scale: [1, 1.3, 0],
                      opacity: [1, 0.8, 0],
                      rotate: [0, 15, -10],
                    }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    whileHover={phase === 'sealed' ? { scale: 1.08 } : {}}
                    whileTap={phase === 'sealed' ? { scale: 0.95 } : {}}
                    style={{ 
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div className="wax-seal-ring" />
                    <span className="wax-seal-text">
                      Open<br />Me
                    </span>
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
