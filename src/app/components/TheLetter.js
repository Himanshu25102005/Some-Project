'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import PageTransition from './PageTransition';

// ─── Letter content data ────────────────────────────────────────────
const LETTERS = [
  {
    id: 'best-friend',
    label: 'From Someone Who Knows You Best',
    image: '/images/nishu.jpeg',
    heading: 'To Konu,',
    paragraphs: [
      `Oyeee motiii\nBhaisahab… 24 ho gayi?! Baapre.`,
      `But okay, whatever — HAPPIESTTTT BIRTHDAYYYYYYY TO YOUUUU 🥳💖\nAaj full cringe hone ka day hai, deal with it.`,
      `I reallllyyy, realllyyy, reallllyyyy miss you, man.\nLike genuinely, I cannot wait to see you.`,
      `And on this very important 24th birthday, let me confess something I don’t think I’ve ever properly said—\nI truly, really look up to you.\nThe way you work, how disciplined and focused you are… it honestly inspires me so much.`,
      `You’ve set such high standards for me (bechara Shree, lol 😭),\nbut seriously you just get me.\nI’m SUCH a picky person, yet you somehow always know exactly what I’ll love, what I’ll cherish the most.`,
      `And godddd I miss your fooddddd 😭\nDay 1627289 of thinking, “If Konu was here, usko aglio olio banane bolti.”\nAnd day 28839299 of thinking, “When are me and my sister going on a trippp?”`,
      `I swear, every place I go, everything I try, everything I eat—\nI keep thinking, “Can’t wait for Konu to experience this with me.”`,
      `Okay wtv fine… lets just admit\nHai tu meri favourite.\nFavouritesttt person on the planettttt 🥺💖 (badi wali geeli pappi 😘)`,
      `I cannot wait for the day we move in together—\ngoing on small dates, trying new things, eating EVERYTHING,\ntravelling everywhere, exploring life together like we always imagined.`,
      `Manifesting this SO hard— it has to happen soon ✨`,
      `But today is all about YOU.\nAnd I’m sooooo glad you were born (Yes, make that “ew cringe” face now 😌).`,
      `God bless you, always.\nYou have NO idea how many beautiful things are coming your way—\nyou’re so close to your dream life, I can literally see it for you.`,
      `May Ganpati Bappa always protect you and guide you 🧡`,
      `Also. Just remember you already are living one of your dreams. Maybe sit and acknowledge this 24th birthday. How far you have come. Little konika is soooo proud of you.\nSo just have a party for yourself. Have your favourite food (coz bitchh can afford anything now)`,
      `I love you sooo much.\nCan’t wait to hug you soon. (Tight wali jhappi) 🫶🏻`,
    ],
    signoff: 'With all the love in the world',
    zIndex: 3,
    position: 'center',
  },
  {
    id: 'home',
    label: 'From friend of your lil one ',
    image: '/images/himanshu.jpeg',
    heading: 'Dear Didi,',
    paragraphs: [
      `There are people who quietly make the world better, not with grand gestures but with steady, unwavering dedication. You are one of those people.`,
      `At 24, you have already accomplished what many only dream about. Working as a professional chef in some of the most prestigious kitchens in Dubai, you carry the weight of excellence every single day. The heat of the kitchen, the relentless pace, the pressure to be flawless with every plate that leaves your station — you handle it all with a grace that makes it look effortless. But we know it is not.`,
      `What makes you truly remarkable is not just your skill — it is your heart. Even thousands of miles away from home, you have never stopped caring. A phone call to check in, a message to ask how everyone is doing, the way you worry about the people you love even when you have every reason to be exhausted. That says more about who you are than any title or kitchen could.`,
      `You left home to chase a dream, and you caught it. But you never let the distance change who you are. You still carry everyone with you, in every dish you create, in every late-night conversation, in every quiet moment when you miss home but choose to keep going.`,
      `Happy Birthday didii. Keep shining.`,
    ],
    signoff: 'Himanshuuuu',
    zIndex: 2,
    position: 'left',
  },
  {
    id: 'love',
    label: 'From Someone Who Loves You',
    image: '/images/kanan.jpeg',
    heading: 'Heii Kona,',
    paragraphs: [
      `By profession, you’re an amazing chef, but with me, you make every single day feel so much more beautiful and special.`,
      `I truly love you not just for what you do, but for who you are and the determination you have to achieve anything you set your mind to.`,
      `Thank you for being there through all my ups and highs, and for all the moments still to come, we’ll figure everything out together. You mean everything to me.`,
      `Happy 24th, my love. Soon we’ll celebrate together.\nI love you the mostestststststdtst my loveee 🧿🫂💕`,
    ],
    signoff: 'Yours, always and completely',
    zIndex: 2,
    position: 'right',
  },
];

// ─── Ambient Particles ──────────────────────────────────────────────
function AmbientParticles() {
  const particles = useRef(
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 3,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 6,
      opacity: 0.08 + Math.random() * 0.15,
    }))
  ).current;

  return (
    <div className="voices-particles">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="voices-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [p.opacity * 0.5, p.opacity, p.opacity * 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// ─── Wax Seal SVG ───────────────────────────────────────────────────
function WaxSeal({ breaking }) {
  return (
    <div className="voices-wax-seal">
      <motion.div
        className="voices-wax-seal-body"
        animate={
          breaking
            ? { scale: [1, 1.2, 0], opacity: [1, 1, 0] }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="voices-wax-seal-ring" />
        <svg viewBox="0 0 60 60" className="voices-wax-seal-icon">
          <path
            d="M30 10 L33 22 L45 22 L35 29 L39 42 L30 34 L21 42 L25 29 L15 22 L27 22 Z"
            fill="rgba(255,220,200,0.6)"
            stroke="rgba(255,220,200,0.3)"
            strokeWidth="0.5"
          />
        </svg>
      </motion.div>
      {/* Seal-break particles */}
      <AnimatePresence>
        {breaking && (
          <>
            {Array.from({ length: 10 }).map((_, i) => {
              const angle = (i / 10) * Math.PI * 2;
              const dist = 40 + Math.random() * 30;
              return (
                <motion.div
                  key={i}
                  className="voices-seal-particle"
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    scale: 0,
                    opacity: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: 'easeOut', delay: i * 0.03 }}
                />
              );
            })}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Single Envelope ────────────────────────────────────────────────
function Envelope({ letter, index, state, onSelect, isSelected, totalEnvelopes }) {
  const envelopeRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const reflectX = useTransform(mouseX, [0, 1], [0, 100]);
  const reflectY = useTransform(mouseY, [0, 1], [0, 100]);

  const handleMouseMove = useCallback((e) => {
    if (!envelopeRef.current) return;
    const rect = envelopeRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }, [mouseX, mouseY]);

  const positionVariants = {
    center: { x: 0, y: 0, z: 40, rotateY: 0 },
    left: { x: '-110%', y: 15, z: -20, rotateY: 8 },
    right: { x: '110%', y: 15, z: -20, rotateY: -8 },
  };

  const mobilePositionVariants = {
    center: { x: 0, y: 0, z: 20, rotateY: 0 },
    left: { x: 0, y: '-120%', z: -10, rotateY: 0 },
    right: { x: 0, y: '120%', z: -10, rotateY: 0 },
  };

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const positions = isMobile ? mobilePositionVariants : positionVariants;
  const pos = positions[letter.position];

  // States: idle, selected-zooming, fading-out (other envelopes)
  const isHidden = state !== 'idle' && !isSelected;

  return (
    <motion.div
      ref={envelopeRef}
      className={`voices-envelope voices-envelope--${letter.position}`}
      onMouseMove={handleMouseMove}
      onClick={() => state === 'idle' && onSelect(letter.id)}
      style={{ zIndex: letter.zIndex }}
      initial={{
        opacity: 0,
        y: 80,
        scale: 0.7,
      }}
      animate={
        isHidden
          ? {
            opacity: 0,
            scale: 0.7,
            y: 30,
            filter: 'blur(8px)',
            transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
          }
          : state === 'idle'
            ? {
              opacity: 1,
              x: pos.x,
              y: pos.y,
              scale: 1,
              filter: 'blur(0px)',
              transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: index * 0.15 },
            }
            : isSelected
              ? {
                opacity: 1,
                x: 0,
                y: 0,
                scale: isMobile ? 1.05 : 1.15,
                filter: 'blur(0px)',
                transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
              }
              : {}
      }
      whileHover={
        state === 'idle'
          ? {
            y: (typeof pos.y === 'number' ? pos.y : 0) - 12,
            scale: 1.06,
            transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] },
          }
          : {}
      }
    >
      {/* Light reflection overlay */}
      <motion.div
        className="voices-envelope-reflect"
        style={{
          background: useTransform(
            [reflectX, reflectY],
            ([rx, ry]) =>
              `radial-gradient(circle at ${rx}% ${ry}%, rgba(255,255,255,0.08) 0%, transparent 60%)`
          ),
        }}
      />

      {/* Envelope body + seal wrapper */}
      <div className="voices-envelope-visual">
        <div className="voices-envelope-body">
          <div className="voices-envelope-front" />
          <div className="voices-envelope-flap">
            <div className="voices-envelope-flap-inner" />
          </div>
        </div>

        {/* Wax seal */}
        <WaxSeal breaking={false} />
      </div>

      {/* Label — positioned clearly below the seal */}
      <motion.p
        className="voices-envelope-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 + index * 0.2, duration: 0.8 }}
      >
        {letter.label}
      </motion.p>
    </motion.div>
  );
}

// ─── Letter Display ─────────────────────────────────────────────────
function LetterDisplay({ letter, onClose }) {
  const paperRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2, 2]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMouseMove = useCallback((e) => {
    if (!paperRef.current) return;
    const rect = paperRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  // Multi-stage unfold animation
  const [unfoldStage, setUnfoldStage] = useState(0);

  useEffect(() => {
    // Stage 0: initial (folded) → Stage 1: top half unfolds
    const t1 = setTimeout(() => setUnfoldStage(1), 200);
    // Stage 2: bottom half unfolds → fully open
    const t2 = setTimeout(() => setUnfoldStage(2), 700);
    // Stage 3: content fades in
    const t3 = setTimeout(() => setUnfoldStage(3), 1100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <motion.div
      className="voices-letter-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Blurred backdrop */}
      <motion.div
        className="voices-letter-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Unfold container */}
      <motion.div
        className="voices-letter-paper-container"
        ref={paperRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, perspective: 1200 }}
        initial={{ opacity: 0, scale: 0.6, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.7, y: 40 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Top fold — unfolds from center upward */}
        <motion.div
          className="voices-unfold-top"
          initial={{ rotateX: -180, originY: '100%' }}
          animate={{ rotateX: unfoldStage >= 1 ? 0 : -180 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformOrigin: 'bottom center', perspective: 1200 }}
        >
          <div className="voices-unfold-top-face" />
        </motion.div>

        {/* Main paper body */}
        <motion.div
          className="voices-letter-paper-wrapper"
          initial={{ scaleY: 0.5, originY: '0%' }}
          animate={{ scaleY: unfoldStage >= 2 ? 1 : 0.5 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformOrigin: 'top center' }}
        >
          {/* Paper crease line that fades */}
          <motion.div
            className="voices-paper-crease"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: unfoldStage >= 3 ? 0 : 0.6 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          <div className="voices-letter-paper">
            <div className="voices-letter-paper-lines" />

            {/* Avatar + heading */}
            <motion.div
              className="voices-letter-header"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="voices-letter-avatar">
                <img src={letter.image} alt="" />
              </div>
              <h3 className="voices-letter-heading">{letter.heading}</h3>
            </motion.div>

            {letter.paragraphs.map((text, i) => (
              <motion.p
                key={i}
                className="voices-letter-body"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + i * 0.12, duration: 0.6 }}
              >
                {text}
              </motion.p>
            ))}

            <motion.p
              className="voices-letter-signoff"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.45 + letter.paragraphs.length * 0.12,
                duration: 0.6,
              }}
            >
              {letter.signoff}
              <span className="voices-letter-heart">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#E8B4B8">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                </svg>
              </span>
            </motion.p>

            <motion.div
              className="voices-close-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.6 + letter.paragraphs.length * 0.12,
                duration: 0.5,
              }}
            >
              <motion.button
                className="voices-close-btn"
                onClick={onClose}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Close Letter
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function TheLetter({ onNext }) {
  const [state, setState] = useState('idle'); // idle | selected | reading
  const [selectedId, setSelectedId] = useState(null);
  const [sealBreaking, setSealBreaking] = useState(false);

  const handleSelect = useCallback((id) => {
    setState('selected');
    setSelectedId(id);
    setSealBreaking(true);

    // After envelope zooms and seal breaks → show letter
    setTimeout(() => {
      setState('reading');
      setSealBreaking(false);
    }, 1000);
  }, []);

  const handleClose = useCallback(() => {
    setState('closing');
    setTimeout(() => {
      setState('idle');
      setSelectedId(null);
    }, 700);
  }, []);

  const selectedLetter = LETTERS.find((l) => l.id === selectedId);

  return (
    <PageTransition>
      <div className="voices-page page-section">
        <AmbientParticles />

        {/* Vignette overlay */}
        <div className="voices-vignette" />

        {/* Title */}
        <motion.div
          className="voices-title-area"
          initial={{ opacity: 0, y: -20 }}
          animate={{
            opacity: state === 'idle' ? 1 : 0,
            y: state === 'idle' ? 0 : -20,
          }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="voices-title">Voices For You</h2>
          <div className="voices-title-line" />
          <p className="voices-subtitle">Choose whose words you want to feel first</p>
        </motion.div>

        {/* Envelope scene */}
        <div className="voices-scene">
          {LETTERS.map((letter, i) => (
            <Envelope
              key={letter.id}
              letter={letter}
              index={i}
              state={state === 'closing' ? 'idle' : state}
              onSelect={handleSelect}
              isSelected={selectedId === letter.id}
              totalEnvelopes={LETTERS.length}
            />
          ))}
        </div>

        {/* Letter display */}
        <AnimatePresence>
          {state === 'reading' && selectedLetter && (
            <LetterDisplay
              key={selectedLetter.id}
              letter={selectedLetter}
              onClose={handleClose}
            />
          )}
        </AnimatePresence>

        {/* Next page button */}
        <motion.div
          className="voices-next-area"
          initial={{ opacity: 0 }}
          animate={{
            opacity: state === 'idle' ? 1 : 0,
            pointerEvents: state === 'idle' ? 'auto' : 'none',
          }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <motion.button
            className="nav-button"
            onClick={onNext}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            The Celebration Awaits
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </PageTransition>
  );
}
