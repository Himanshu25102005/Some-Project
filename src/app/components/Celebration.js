'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';
import Confetti from './Confetti';

// Fondant flower SVG
function FondantFlower({ x, y, size, color, delay }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: x, top: y, width: size, height: size,
        zIndex: 3, pointerEvents: 'none',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <svg viewBox="0 0 24 24" width="100%" height="100%">
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <ellipse
            key={i}
            cx="12" cy="5"
            rx="4" ry="6"
            fill={color}
            opacity="0.9"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
        <circle cx="12" cy="12" r="3.5" fill="#C9A84C" opacity="0.8" />
        <circle cx="12" cy="12" r="2" fill="#E8D48B" opacity="0.6" />
      </svg>
    </motion.div>
  );
}

// Pearl dot
function Pearl({ x, y, delay }) {
  return (
    <motion.div
      style={{
        position: 'absolute', left: x, top: y,
        width: '5px', height: '5px', borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 35%, #FFF, #EEE 40%, #DDD)',
        boxShadow: '0 1px 2px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.8)',
        zIndex: 3,
      }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.4, delay, ease: [0.34, 1.56, 0.64, 1] }}
    />
  );
}

// Premium 3D Cake component
function Cake3D({ isCut }) {
  return (
    <div className="cake-3d">
      {/* Plate */}
      <div className="cake-plate" />

      {/* Bottom tier */}
      <motion.div
        className="cake-tier cake-tier-bottom"
        animate={isCut ? {
          clipPath: 'polygon(0 0, 85% 0, 80% 100%, 0 100%)',
        } : {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Gold bands */}
        <div className="cake-decoration">
          <div className="cake-gold-band" style={{ top: '15%' }} />
          <div className="cake-gold-band" style={{ top: '50%' }} />
          <div className="cake-gold-band" style={{ top: '85%' }} />
          {/* Gold drips */}
          <div className="cake-drip" style={{ left: '12%' }} />
          <div className="cake-drip" style={{ left: '30%', height: '25px' }} />
          <div className="cake-drip" style={{ left: '55%', height: '14px' }} />
          <div className="cake-drip" style={{ left: '75%', height: '22px' }} />
          <div className="cake-drip" style={{ left: '92%', height: '16px' }} />
        </div>

        {/* Swirl piping across bottom tier */}
        <div style={{
          position: 'absolute', bottom: '3%', left: '5%', right: '5%',
          height: '12px', pointerEvents: 'none', overflow: 'hidden',
        }}>
          <svg viewBox="0 0 200 14" width="100%" height="100%" preserveAspectRatio="none">
            <path
              d="M0 7 Q10 0 20 7 T40 7 T60 7 T80 7 T100 7 T120 7 T140 7 T160 7 T180 7 T200 7"
              fill="none" stroke="rgba(201,168,76,0.35)" strokeWidth="2.5"
            />
          </svg>
        </div>

        {/* Side shading */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '30%',
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.08))',
          borderRadius: '0 12px 8px 0', pointerEvents: 'none',
        }} />
        {/* Left highlight */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '15%',
          background: 'linear-gradient(90deg, rgba(255,255,255,0.06), transparent)',
          borderRadius: '12px 0 0 8px', pointerEvents: 'none',
        }} />
      </motion.div>

      {/* Cut slice */}
      <AnimatePresence>
        {isCut && (
          <motion.div
            style={{
              position: 'absolute', bottom: 0, right: '2%',
              width: '22%', height: '35%',
              background: 'linear-gradient(180deg, #F5E6D0 0%, #E8D4B8 50%, #D4BFA0 100%)',
              borderRadius: '4px', boxShadow: '2px 4px 15px rgba(0,0,0,0.2)',
              transformOrigin: 'bottom left', overflow: 'hidden',
            }}
            initial={{ rotate: 0, x: 0, y: 0, opacity: 0 }}
            animate={{ rotate: 15, x: 15, y: 5, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Inner sponge layers visible */}
            <div style={{
              position: 'absolute', left: 0, top: '8%', bottom: '8%', width: '100%',
              background: 'repeating-linear-gradient(180deg, #FCEBD5 0px, #FCEBD5 8px, #F5DCC0 8px, #F5DCC0 10px, #FCEBD5 10px)',
              opacity: 0.7,
            }} />
            <div className="cake-gold-band" style={{ top: '20%', left: '10%', right: '10%' }} />
            <div className="cake-gold-band" style={{ top: '80%', left: '10%', right: '10%' }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Middle tier */}
      <motion.div
        className="cake-tier cake-tier-middle"
        animate={isCut ? {
          clipPath: 'polygon(0 0, 85% 0, 80% 100%, 0 100%)',
        } : {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="cake-decoration">
          <div className="cake-gold-band" style={{ top: '20%' }} />
          <div className="cake-gold-band" style={{ top: '70%' }} />
          <div className="cake-drip" style={{ left: '18%', height: '16px' }} />
          <div className="cake-drip" style={{ left: '45%' }} />
          <div className="cake-drip" style={{ left: '72%', height: '12px' }} />
        </div>

        {/* Rosette decorations with gradient petals */}
        {[12, 30, 50, 70, 88].map((left, i) => (
          <div key={i} style={{
            position: 'absolute', left: `${left}%`, top: '42%', transform: 'translate(-50%, -50%)',
            width: '10px', height: '10px',
          }}>
            <svg viewBox="0 0 12 12" width="10" height="10">
              {[0, 72, 144, 216, 288].map((angle, j) => (
                <ellipse key={j} cx="6" cy="2" rx="2" ry="3"
                  fill={i % 2 === 0 ? '#F2D4D7' : '#E8B4B8'}
                  transform={`rotate(${angle} 6 6)`} opacity="0.9"
                />
              ))}
              <circle cx="6" cy="6" r="1.5" fill="#F9E3E6" />
            </svg>
          </div>
        ))}

        {/* Swirl piping */}
        <div style={{
          position: 'absolute', bottom: '3%', left: '6%', right: '6%',
          height: '10px', pointerEvents: 'none', overflow: 'hidden',
        }}>
          <svg viewBox="0 0 200 12" width="100%" height="100%" preserveAspectRatio="none">
            <path
              d="M0 6 Q8 0 16 6 T32 6 T48 6 T64 6 T80 6 T96 6 T112 6 T128 6 T144 6 T160 6 T176 6 T192 6"
              fill="none" stroke="rgba(232,180,184,0.4)" strokeWidth="2"
            />
          </svg>
        </div>

        {/* Side shading */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '30%',
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.06))',
          borderRadius: '0 10px 6px 0', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '12%',
          background: 'linear-gradient(90deg, rgba(255,255,255,0.05), transparent)',
          borderRadius: '10px 0 0 6px', pointerEvents: 'none',
        }} />
      </motion.div>

      {/* Top tier */}
      <motion.div
        className="cake-tier cake-tier-top"
        animate={isCut ? {
          clipPath: 'polygon(0 0, 85% 0, 80% 100%, 0 100%)',
        } : {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="cake-decoration">
          <div className="cake-gold-band" style={{ top: '25%' }} />
          <div className="cake-gold-band" style={{ top: '75%' }} />
        </div>

        {/* Elegant "K" monogram */}
        <div style={{
          position: 'absolute', top: '35%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 700,
          color: 'rgba(201,168,76,0.35)', textShadow: '0 1px 0 rgba(255,255,255,0.3)',
          pointerEvents: 'none', lineHeight: 1,
        }}>K</div>

        {/* Crown/topper — larger and more detailed */}
        <motion.div
          style={{
            position: 'absolute', top: '-24px', left: '50%',
            transform: 'translateX(-50%)', width: '36px', height: '26px',
          }}
          animate={isCut ? {} : { y: [-1, 1, -1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 36 28" width="36" height="28">
            <defs>
              <linearGradient id="crownGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E8D48B" />
                <stop offset="100%" stopColor="#C9A84C" />
              </linearGradient>
            </defs>
            <path d="M3 22L6 8l7 7 5-14 5 14 7-7 3 14z" fill="url(#crownGrad)" />
            <rect x="2" y="22" width="32" height="4" rx="1.5" fill="url(#crownGrad)" />
            {/* Crown jewels */}
            <circle cx="18" cy="5" r="2" fill="#E8B4B8" opacity="0.7" />
            <circle cx="10" cy="13" r="1.5" fill="#F2D4D7" opacity="0.6" />
            <circle cx="26" cy="13" r="1.5" fill="#F2D4D7" opacity="0.6" />
          </svg>
        </motion.div>

        {/* Side shading */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '30%',
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.05))',
          borderRadius: '0 10px 6px 0', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '12%',
          background: 'linear-gradient(90deg, rgba(255,255,255,0.04), transparent)',
          borderRadius: '10px 0 0 6px', pointerEvents: 'none',
        }} />
      </motion.div>

      {/* 3D Fondant flowers on cake */}
      <FondantFlower x="-6%" y="22%" size={18} color="#F2D4D7" delay={0.5} />
      <FondantFlower x="82%" y="28%" size={15} color="#E8B4B8" delay={0.7} />
      <FondantFlower x="88%" y="55%" size={20} color="#F2D4D7" delay={0.9} />
      <FondantFlower x="-8%" y="60%" size={16} color="#E8B4B8" delay={0.6} />
      <FondantFlower x="40%" y="56%" size={12} color="#F9E3E6" delay={0.8} />

      {/* Pearl chain between tiers */}
      {[15, 25, 35, 45, 55, 65, 75, 85].map((left, i) => (
        <Pearl key={`p1-${i}`} x={`${left}%`} y="31%" delay={0.4 + i * 0.05} />
      ))}
      {[20, 32, 44, 56, 68, 80].map((left, i) => (
        <Pearl key={`p2-${i}`} x={`${left}%`} y="56%" delay={0.6 + i * 0.05} />
      ))}

      {/* Candles — taller, with wax drips */}
      {[30, 50, 70].map((left, i) => (
        <motion.div
          key={i}
          className="candle"
          style={{
            left: `${left}%`, height: '32px',
            transform: 'translateX(-50%)',
          }}
        >
          {/* Wax drip on candle */}
          <div style={{
            position: 'absolute', top: '4px',
            left: i === 1 ? '-1px' : '3px',
            width: '4px', height: '8px',
            background: 'linear-gradient(180deg, #FFF, #F5E6D0)',
            borderRadius: '0 0 3px 3px', opacity: 0.6,
          }} />
          <AnimatePresence>
            {!isCut && (
              <motion.div
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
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
        position: 'absolute', bottom: '-30px', left: '5%', right: '5%',
        height: '50px',
        background: 'radial-gradient(ellipse, rgba(201, 168, 76, 0.18), transparent)',
        borderRadius: '50%', filter: 'blur(10px)',
      }} />
    </div>
  );
}

// Knife component
function Knife({ isCutting, isCut }) {
  return (
    <motion.div
      className="knife-container"
      initial={{ rotate: -35, x: 30, y: -30, opacity: 0.8 }}
      animate={
        isCut
          ? { rotate: -35, x: 30, y: -30, opacity: 0.3 }
          : isCutting
            ? {
                rotate: [null, -5, -5, -5],
                x: [null, -5, -5, -5],
                y: [null, 0, 100, 100],
                opacity: 1,
              }
            : { rotate: -35, x: 30, y: -30, opacity: 0.8 }
      }
      transition={
        isCutting
          ? { duration: 1.4, times: [0, 0.25, 0.75, 1], ease: [0.23, 1, 0.32, 1] }
          : { duration: 0.6, ease: [0.23, 1, 0.32, 1] }
      }
    >
      <svg width="20" height="120" viewBox="0 0 20 120">
        <defs>
          <linearGradient id="blade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C0C0C0" />
            <stop offset="40%" stopColor="#E8E8E8" />
            <stop offset="60%" stopColor="#F0F0F0" />
            <stop offset="100%" stopColor="#B0B0B0" />
          </linearGradient>
        </defs>
        <path d="M8 0 L12 0 L14 65 L6 65 Z" fill="url(#blade)" />
        <rect x="4" y="63" width="12" height="5" rx="1" fill="#888" />
        <rect x="5" y="68" width="10" height="45" rx="3" fill="#4A3728" />
        <rect x="6" y="70" width="8" height="41" rx="2" fill="#5C4633" />
        <circle cx="10" cy="78" r="1.5" fill="#C9A84C" />
        <circle cx="10" cy="92" r="1.5" fill="#C9A84C" />
        <circle cx="10" cy="106" r="1.5" fill="#C9A84C" />
      </svg>
    </motion.div>
  );
}

export default function Celebration({ onNext }) {
  const [isCut, setIsCut] = useState(false);
  const [isCutting, setIsCutting] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const cakeRef = useRef(null);

  const handleCutCake = () => {
    if (isCutting || isCut) return;
    setIsCutting(true);
    setTimeout(() => { setIsCut(true); setShowConfetti(true); }, 1000);
    setTimeout(() => { setShowMessage(true); }, 1800);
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
          <div className="cake-container" ref={cakeRef}>
            <Cake3D isCut={isCut} isCutting={isCutting} />
            <Knife isCutting={isCutting} isCut={isCut} />
          </div>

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
                  Happy 24th Birthday, Konika
                </motion.h1>
                <motion.div
                  style={{
                    width: '60px', height: '2px',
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
                  Here is to the next chapter of incredible journeys,
                  extraordinary dishes, and a life as beautiful and rich
                  as the one you have already built. The best is yet to come.
                </motion.p>

                {onNext && (
                  <motion.button
                    className="nav-button"
                    onClick={onNext}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 2.5 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ margin: '2rem auto 0' }}
                  >
                    One More Surprise
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {showMessage && (
            <motion.div
              style={{
                position: 'absolute', inset: 0,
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
