'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';
import Confetti from './Confetti';

// Premium 3D Cake component
function Cake3D({ isCut }) {
  return (
    <div className="cake-3d">
      {/* Plate */}
      <div className="cake-plate" />

      {/* Bottom tier */}
      <motion.div
        className="cake-tier cake-tier-bottom"
        animate={isCut ? { x: [-2, 0] } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Gold bands */}
        <div className="cake-decoration">
          <div className="cake-gold-band" style={{ top: '20%' }} />
          <div className="cake-gold-band" style={{ top: '50%' }} />
          <div className="cake-gold-band" style={{ top: '80%' }} />
          {/* Gold drips */}
          <div className="cake-drip" style={{ left: '15%' }} />
          <div className="cake-drip" style={{ left: '35%', height: '25px' }} />
          <div className="cake-drip" style={{ left: '60%', height: '14px' }} />
          <div className="cake-drip" style={{ left: '80%', height: '20px' }} />
        </div>

        {/* Subtle side shading for 3D effect */}
        <div style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '30%',
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.06))',
          borderRadius: '0 12px 8px 0',
          pointerEvents: 'none',
        }} />
      </motion.div>

      {/* Middle tier */}
      <motion.div
        className="cake-tier cake-tier-middle"
        animate={isCut ? { x: [2, 0] } : {}}
        transition={{ duration: 0.3, delay: 0.05 }}
      >
        <div className="cake-decoration">
          <div className="cake-gold-band" style={{ top: '25%' }} />
          <div className="cake-gold-band" style={{ top: '65%' }} />
          <div className="cake-drip" style={{ left: '20%', height: '16px' }} />
          <div className="cake-drip" style={{ left: '50%' }} />
          <div className="cake-drip" style={{ left: '75%', height: '12px' }} />
        </div>

        {/* Pink rosette decorations */}
        {[15, 35, 55, 75, 90].map((left, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: `${left}%`,
            top: '42%',
            width: '8px',
            height: '8px',
            background: 'radial-gradient(circle, #F2D4D7, #E8B4B8)',
            borderRadius: '50%',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }} />
        ))}

        <div style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '30%',
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.05))',
          borderRadius: '0 10px 6px 0',
          pointerEvents: 'none',
        }} />
      </motion.div>

      {/* Top tier */}
      <motion.div
        className="cake-tier cake-tier-top"
        animate={isCut ? { x: [-1, 0] } : {}}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <div className="cake-decoration">
          <div className="cake-gold-band" style={{ top: '30%' }} />
          <div className="cake-gold-band" style={{ top: '70%' }} />
        </div>

        {/* Crown/topper decoration */}
        <motion.div
          style={{
            position: 'absolute',
            top: '-20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '30px',
            height: '20px',
          }}
          animate={isCut ? {} : { 
            y: [-1, 1, -1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 30 24" fill="var(--gold)" width="30" height="24">
            <path d="M2 20L5 8l6 6 4-12 4 12 6-6 3 12z"/>
            <rect x="1" y="20" width="28" height="3" rx="1"/>
          </svg>
        </motion.div>

        <div style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '30%',
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.04))',
          borderRadius: '0 10px 6px 0',
          pointerEvents: 'none',
        }} />
      </motion.div>

      {/* Candles */}
      {[30, 50, 70].map((left, i) => (
        <motion.div
          key={i}
          className="candle"
          style={{
            left: `${left}%`,
            height: '28px',
            transform: 'translateX(-50%)',
          }}
          animate={{ 
            scaleY: isCut ? [1, 0.5] : 1,
          }}
          transition={{ duration: 0.5, delay: isCut ? 0.3 + i * 0.1 : 0 }}
        >
          <AnimatePresence>
            {!isCut && (
              <motion.div
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="candle-flame"
                  animate={{
                    scaleX: [1, 0.85, 1.1, 0.9, 1],
                    scaleY: [1, 1.1, 0.9, 1.05, 1],
                    rotate: [-2, 2, -3, 1, -2],
                  }}
                  transition={{
                    duration: 0.8 + i * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <div className="candle-glow" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      {/* Ambient glow under cake */}
      <div style={{
        position: 'absolute',
        bottom: '-30px',
        left: '10%',
        right: '10%',
        height: '40px',
        background: 'radial-gradient(ellipse, rgba(201, 168, 76, 0.15), transparent)',
        borderRadius: '50%',
        filter: 'blur(8px)',
      }} />
    </div>
  );
}

// Knife component
function Knife({ isCutting }) {
  return (
    <motion.div
      className="knife-container"
      initial={{ rotate: -30, x: 40, y: -20 }}
      animate={
        isCutting
          ? {
              rotate: [null, 0, 0, 0],
              x: [null, 10, 10, 10],
              y: [null, 0, 80, 80],
            }
          : { rotate: -30, x: 40, y: -20 }
      }
      transition={{
        duration: 1.2,
        times: [0, 0.3, 0.8, 1],
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <svg width="20" height="120" viewBox="0 0 20 120">
        {/* Blade */}
        <defs>
          <linearGradient id="blade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C0C0C0" />
            <stop offset="40%" stopColor="#E8E8E8" />
            <stop offset="60%" stopColor="#F0F0F0" />
            <stop offset="100%" stopColor="#B0B0B0" />
          </linearGradient>
        </defs>
        <path d="M8 0 L12 0 L14 65 L6 65 Z" fill="url(#blade)" />
        {/* Bolster */}
        <rect x="4" y="63" width="12" height="5" rx="1" fill="#888" />
        {/* Handle */}
        <rect x="5" y="68" width="10" height="45" rx="3" fill="#4A3728" />
        <rect x="6" y="70" width="8" height="41" rx="2" fill="#5C4633" />
        {/* Rivets */}
        <circle cx="10" cy="78" r="1.5" fill="#C9A84C" />
        <circle cx="10" cy="92" r="1.5" fill="#C9A84C" />
        <circle cx="10" cy="106" r="1.5" fill="#C9A84C" />
      </svg>
    </motion.div>
  );
}

export default function Celebration() {
  const [isCut, setIsCut] = useState(false);
  const [isCutting, setIsCutting] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const cakeRef = useRef(null);

  const handleCutCake = () => {
    if (isCutting || isCut) return;
    setIsCutting(true);

    setTimeout(() => {
      setIsCut(true);
      setShowConfetti(true);
    }, 900);

    setTimeout(() => {
      setShowMessage(true);
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="celebration-page page-section">
        <Confetti active={showConfetti} originX="50vw" originY="40vh" />

        <motion.div
          className="cake-scene"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 0.3 }}
        >
          {/* Cake area */}
          <div className="cake-container" ref={cakeRef}>
            <Cake3D isCut={isCut} />
            <Knife isCutting={isCutting} />
          </div>

          {/* Cut button */}
          <AnimatePresence>
            {!isCut && !isCutting && (
              <motion.button
                className="cut-button"
                onClick={handleCutCake}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Cut the Cake
              </motion.button>
            )}
          </AnimatePresence>

          {/* Birthday message */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                className="birthday-message"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
              >
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Happy 25th Birthday, Konika
                </motion.h1>

                <motion.div
                  style={{
                    width: '60px',
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
                    margin: '1rem auto',
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />

                <motion.p
                  className="birthday-note"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  Here is to the next 25 years of incredible journeys, 
                  extraordinary dishes, and a life as beautiful and rich 
                  as the one you have already built. The best is yet to come.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Subtle ambient glow when message shows */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 50%, rgba(201, 168, 76, 0.06), transparent 70%)',
                pointerEvents: 'none',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            />
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
