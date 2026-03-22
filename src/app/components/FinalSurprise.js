'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import PageTransition from './PageTransition';

// ─── Choice card data ───────────────────────────────────────────────
const CHOICES = [
  {
    id: 'movie',
    title: 'Movie Night Together',
    description:
      "We'll stream your favorite movie, sit together, and just enjoy the moment like we always do.",
    meetLink: 'https://meet.google.com/xjb-bzad-zcf',
    icon: 'movie',
    sceneTexts: [
      'Getting the movie ready…',
      'Lights dimmed…',
      'Your seat is waiting…',
    ],
  },
  {
    id: 'paint',
    title: 'Paint & Chill',
    description:
      "We all bring our canvases and colors, and spend time painting, laughing, and just being together.",
    meetLink: 'https://meet.google.com/xjb-bzad-zcf',
    icon: 'paint',
    sceneTexts: [
      'Setting up the colors…',
      'Canvas is ready…',
      "Let's create something together…",
    ],
  },
];

// ─── Ambient particles ──────────────────────────────────────────────
function SurpriseParticles() {
  const particles = useRef(
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 2.5,
      dur: 10 + Math.random() * 10,
      delay: Math.random() * 5,
      opacity: 0.06 + Math.random() * 0.1,
    }))
  ).current;

  return (
    <div className="surprise-particles">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="surprise-particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            y: [-15, 15, -15],
            x: [-8, 8, -8],
            opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.4],
          }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// ─── SVG Icons ──────────────────────────────────────────────────────
function MovieIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="surprise-card-svg">
      <circle cx="40" cy="40" r="28" stroke="rgba(201,168,76,0.4)" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="22" stroke="rgba(201,168,76,0.25)" strokeWidth="1" />
      <circle cx="40" cy="40" r="6" fill="rgba(201,168,76,0.15)" stroke="rgba(201,168,76,0.35)" strokeWidth="1" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 40 + Math.cos(rad) * 25;
        const cy = 40 + Math.sin(rad) * 25;
        return <circle key={angle} cx={cx} cy={cy} r="2.5" fill="rgba(201,168,76,0.2)" stroke="rgba(201,168,76,0.3)" strokeWidth="0.5" />;
      })}
      <rect x="30" y="30" width="20" height="14" rx="2" fill="rgba(201,168,76,0.08)" stroke="rgba(201,168,76,0.3)" strokeWidth="1" />
      <path d="M38 33 L38 41 L44 37 Z" fill="rgba(201,168,76,0.25)" />
    </svg>
  );
}

function PaintIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="surprise-card-svg">
      <ellipse cx="38" cy="42" rx="22" ry="18" stroke="rgba(201,168,76,0.35)" strokeWidth="1.5" fill="rgba(201,168,76,0.04)" />
      <circle cx="28" cy="36" r="4" fill="rgba(232,180,184,0.3)" stroke="rgba(232,180,184,0.4)" strokeWidth="0.5" />
      <circle cx="36" cy="30" r="3.5" fill="rgba(201,168,76,0.25)" stroke="rgba(201,168,76,0.35)" strokeWidth="0.5" />
      <circle cx="46" cy="33" r="3" fill="rgba(242,212,215,0.3)" stroke="rgba(242,212,215,0.4)" strokeWidth="0.5" />
      <circle cx="48" cy="44" r="3.5" fill="rgba(160,124,40,0.2)" stroke="rgba(160,124,40,0.3)" strokeWidth="0.5" />
      <ellipse cx="32" cy="46" rx="4" ry="5" fill="rgba(10,10,10,0.3)" stroke="rgba(201,168,76,0.2)" strokeWidth="0.5" />
      <line x1="52" y1="20" x2="42" y2="38" stroke="rgba(201,168,76,0.35)" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="41" cy="39" rx="3" ry="4" fill="rgba(232,180,184,0.25)" transform="rotate(-25 41 39)" />
      <line x1="52" y1="20" x2="58" y2="12" stroke="rgba(90,70,50,0.4)" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 55 Q25 50 30 56" stroke="rgba(201,168,76,0.15)" strokeWidth="1" fill="none" />
      <path d="M45 54 Q50 48 56 52" stroke="rgba(232,180,184,0.15)" strokeWidth="1" fill="none" />
    </svg>
  );
}

// ─── Movie Scene Background ─────────────────────────────────────────
function MovieSceneBg() {
  return (
    <motion.div
      className="scene-bg scene-bg--movie"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Screen flicker glow */}
      <motion.div
        className="scene-screen-glow"
        animate={{
          opacity: [0.03, 0.08, 0.04, 0.07, 0.03],
          scale: [1, 1.02, 0.99, 1.01, 1],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}

// ─── Paint Scene Background ─────────────────────────────────────────
function PaintSceneBg() {
  return (
    <motion.div
      className="scene-bg scene-bg--paint"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated brush strokes */}
      <svg className="scene-paint-strokes" viewBox="0 0 400 400" fill="none">
        <motion.path
          d="M50 200 Q100 150 200 180 T350 160"
          stroke="rgba(201,168,76,0.08)"
          strokeWidth="40"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.3, ease: 'easeOut' }}
        />
        <motion.path
          d="M80 280 Q180 230 250 270 T380 250"
          stroke="rgba(232,180,184,0.06)"
          strokeWidth="30"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.8, ease: 'easeOut' }}
        />
        <motion.path
          d="M30 100 Q130 60 200 90 T370 70"
          stroke="rgba(160,124,40,0.05)"
          strokeWidth="25"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 1.3, ease: 'easeOut' }}
        />
      </svg>
    </motion.div>
  );
}

// ─── Scene Setup (storytelling after card selection) ─────────────────
function SceneSetup({ choice, onFarewell }) {
  const [scenePhase, setScenePhase] = useState(0);
  // 0→text1, 1→text2, 2→text3, 3→presence, 4→invite

  useEffect(() => {
    const timers = [
      setTimeout(() => setScenePhase(1), 1800),
      setTimeout(() => setScenePhase(2), 3600),
      setTimeout(() => setScenePhase(3), 5400),
      setTimeout(() => setScenePhase(4), 7200),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const [joining, setJoining] = useState(false);

  const handleJoin = useCallback(() => {
    setJoining(true);
    setTimeout(() => {
      window.open(choice.meetLink, '_blank');
    }, 1200);
    setTimeout(() => {
      if (onFarewell) onFarewell();
    }, 2000);
  }, [choice.meetLink, onFarewell]);

  return (
    <motion.div
      className="scene-setup"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Themed background */}
      {choice.icon === 'movie' ? <MovieSceneBg /> : <PaintSceneBg />}

      {/* Light burst when joining */}
      <AnimatePresence>
        {joining && (
          <motion.div
            className="scene-join-burst"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 3 }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          />
        )}
      </AnimatePresence>

      {/* Scene text sequence */}
      <div className="scene-text-area">
        <AnimatePresence mode="wait">
          {scenePhase <= 2 && (
            <motion.p
              key={scenePhase}
              className="scene-text"
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(4px)' }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              {choice.sceneTexts[scenePhase]}
            </motion.p>
          )}

          {scenePhase === 3 && (
            <motion.p
              key="presence"
              className="scene-text scene-text--presence"
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(4px)' }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              Everyone&apos;s almost here…
            </motion.p>
          )}

          {scenePhase >= 4 && !joining && (
            <motion.div
              key="invite"
              className="scene-invite"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <motion.button
                className="scene-join-btn"
                onClick={handleJoin}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(201,168,76,0.1)',
                    '0 0 40px rgba(201,168,76,0.2)',
                    '0 0 20px rgba(201,168,76,0.1)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                Join Your Birthday Surprise
              </motion.button>
              <motion.p
                className="scene-join-note"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Someone&apos;s been waiting to see you smile.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Choice Card ────────────────────────────────────────────────────
function ChoiceCard({ choice, index, onSelect, isSelected, otherSelected }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), { stiffness: 150, damping: 20 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, [mouseX, mouseY]);

  const isHidden = otherSelected;

  return (
    <motion.div
      ref={cardRef}
      className="surprise-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => !isSelected && !otherSelected && onSelect(choice.id)}
      style={{ rotateX: isSelected ? 0 : rotateX, rotateY: isSelected ? 0 : rotateY, perspective: 1000 }}
      initial={{ opacity: 0, y: 60, scale: 0.8 }}
      animate={
        isHidden
          ? { opacity: 0, scale: 0.8, y: 20, filter: 'blur(6px)', transition: { duration: 0.5 } }
          : isSelected
          ? { opacity: 1, scale: 1.05, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } }
          : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, delay: 0.3 + index * 0.15, ease: [0.23, 1, 0.32, 1] } }
      }
      whileHover={
        !isSelected && !otherSelected
          ? { scale: 1.04, y: -8, transition: { duration: 0.3 } }
          : {}
      }
    >
      <div className="surprise-card-glow" />

      <motion.div
        className="surprise-card-icon"
        animate={!isSelected ? { y: [-3, 3, -3] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {choice.icon === 'movie' ? <MovieIcon /> : <PaintIcon />}
      </motion.div>

      <h3 className="surprise-card-title">{choice.title}</h3>
      <p className="surprise-card-desc">{choice.description}</p>
    </motion.div>
  );
}

// ─── Farewell Message ───────────────────────────────────────────────
function FarewellMessage() {
  return (
    <motion.div
      className="farewell-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.5 }}
    >
      <motion.div
        className="farewell-heart"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path
            d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
            fill="rgba(201,168,76,0.25)"
            stroke="rgba(201,168,76,0.4)"
            strokeWidth="1"
          />
        </svg>
      </motion.div>

      <motion.h1
        className="farewell-heading"
        initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, delay: 1.2, ease: [0.23, 1, 0.32, 1] }}
      >
        Hope you&apos;re still smiling.
      </motion.h1>

      <motion.div
        className="farewell-divider"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      />

      <motion.p
        className="farewell-message"
        initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, delay: 2.2, ease: [0.23, 1, 0.32, 1] }}
      >
        This was just a small piece of how much you mean to us,
        <br />
        <span className="farewell-names">from Kanan, Nishika and Himanshu.</span>
      </motion.p>
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function FinalSurprise() {
  // Phases: dark → text1 → text2 → text3 → reveal → scene → farewell
  const [phase, setPhase] = useState('dark');
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('text1'), 1500),
      setTimeout(() => setPhase('text2'), 3500),
      setTimeout(() => setPhase('text3'), 5500),
      setTimeout(() => setPhase('reveal'), 7800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
    setTimeout(() => setPhase('scene'), 900);
  }, []);

  const handleFarewell = useCallback(() => {
    setPhase('farewell');
  }, []);

  const selectedChoice = CHOICES.find((c) => c.id === selectedId);

  const textLines = [
    { phase: 'text1', text: 'One last thing…' },
    { phase: 'text2', text: 'You thought this was it?' },
    { phase: 'text3', text: "We're not done celebrating you yet." },
  ];

  const phaseOrder = ['dark', 'text1', 'text2', 'text3', 'reveal', 'scene', 'farewell'];
  const currentIndex = phaseOrder.indexOf(phase);

  return (
    <PageTransition>
      <div className="surprise-page page-section">
        <SurpriseParticles />
        <div className="surprise-vignette" />

        {/* Ambient glow */}
        <motion.div
          className="surprise-ambient-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'dark' ? 0 : 0.6 }}
          transition={{ duration: 2 }}
        />

        {/* Text reveal sequence */}
        <AnimatePresence>
          {currentIndex >= 1 && currentIndex <= 3 && (
            <div className="surprise-text-area">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phase}
                  className="surprise-reveal-text"
                  initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                  transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
                >
                  {textLines[currentIndex - 1].text}
                </motion.p>
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>

        {/* Cards reveal */}
        <AnimatePresence>
          {phase === 'reveal' && (
            <motion.div
              className="surprise-cards-area"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
              transition={{ duration: 0.8 }}
            >
              <AnimatePresence>
                {!selectedId && (
                  <motion.div
                    className="surprise-cards-header"
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="surprise-cards-title">Choose Your Surprise</h2>
                    <div className="surprise-title-line" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="surprise-cards-row">
                {CHOICES.map((choice, i) => (
                  <ChoiceCard
                    key={choice.id}
                    choice={choice}
                    index={i}
                    onSelect={handleSelect}
                    isSelected={selectedId === choice.id}
                    otherSelected={selectedId !== null && selectedId !== choice.id}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase === 'scene' && selectedChoice && (
            <SceneSetup choice={selectedChoice} onFarewell={handleFarewell} />
          )}
        </AnimatePresence>

        {/* Farewell end note */}
        <AnimatePresence>
          {phase === 'farewell' && (
            <motion.div
              className="farewell-page-inner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(ellipse at center, #0E0C0A 0%, #050505 60%, #020202 100%)' }}
            >
              <FarewellMessage />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
