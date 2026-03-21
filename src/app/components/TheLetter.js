'use client';

import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import PageTransition from './PageTransition';

// Floating background SVG elements
function FloatingElements() {
  const elements = [
    // Chef hat
    { x: '8%', y: '15%', size: 60, delay: 0, content: (
      <svg viewBox="0 0 64 64" fill="currentColor" width="100%" height="100%">
        <path d="M16 40h32v6H16zM20 24c0-6.6 5.4-12 12-12s12 5.4 12 12c4.4 0 8 3.6 8 8s-3.6 8-8 8H20c-4.4 0-8-3.6-8-8s3.6-8 8-8z"/>
      </svg>
    )},
    // Utensils (fork)
    { x: '85%', y: '25%', size: 45, delay: 1, content: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" width="100%" height="100%">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2M7 2v20M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
      </svg>
    )},
    // Dubai-style tower silhouette
    { x: '90%', y: '70%', size: 80, delay: 2, content: (
      <svg viewBox="0 0 40 100" fill="currentColor" width="100%" height="100%">
        <path d="M18 100V30L20 5l2 25v70h-4zM10 100V55h8v45H10zM22 100V55h8v45h-8zM14 55l6-20 6 20H14z"/>
      </svg>
    )},
    // Whisk
    { x: '12%', y: '72%', size: 50, delay: 1.5, content: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" width="100%" height="100%">
        <path d="M12 22v-8M8 2c0 4 4 8 4 14M16 2c0 4-4 8-4 14M6 4c0 4 6 8 6 12M18 4c0 4-6 8-6 12"/>
      </svg>
    )},
    // Star/sparkle
    { x: '75%', y: '12%', size: 30, delay: 0.5, content: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
        <path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7z"/>
      </svg>
    )},
    // Heart (representing family/friends)
    { x: '5%', y: '45%', size: 35, delay: 2.5, content: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    )},
  ];

  return (
    <div className="letter-page-bg">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="floating-element"
          style={{ left: el.x, top: el.y, width: el.size, height: el.size }}
          animate={{
            y: [-10, 10, -10],
            rotate: [-3, 3, -3],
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

export default function TheLetter({ onNext }) {
  const [isUnfolded, setIsUnfolded] = useState(false);
  const letterRef = useRef(null);

  // 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), { stiffness: 100, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), { stiffness: 100, damping: 20 });

  const handleMouseMove = (e) => {
    if (!letterRef.current) return;
    const rect = letterRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <PageTransition>
      <div className="letter-page page-section">
        <FloatingElements />

        <motion.div
          className="letter-3d-container"
          ref={letterRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY }}
          initial={{ opacity: 0, rotateX: 30, scale: 0.85 }}
          animate={
            isUnfolded
              ? { opacity: 1, rotateX: 0, scale: 1 }
              : { opacity: 1, rotateX: 30, scale: 0.85 }
          }
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          onAnimationStart={() => {
            if (!isUnfolded) {
              setTimeout(() => setIsUnfolded(true), 400);
            }
          }}
        >
          <motion.div
            className="letter-3d"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="letter-greeting">To our Konika Didi,</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <p className="letter-body">
                There are people who quietly make the world better, not with grand gestures 
                but with steady, unwavering dedication. You are one of those people.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              <p className="letter-body">
                At 24, you have already accomplished what many only dream about. Working 
                as a professional chef in some of the most prestigious kitchens in 
                Dubai, you carry the weight of excellence every single day. The heat 
                of the kitchen, the relentless pace, the pressure to be flawless with 
                every plate that leaves your station — you handle it all with a grace 
                that makes it look effortless. But we know it is not.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.0 }}
            >
              <p className="letter-body">
                What makes you truly remarkable is not just your skill — it is your 
                heart. Even thousands of miles away from home, you have never stopped 
                caring. A phone call to check in, a message to ask how everyone is 
                doing, the way you worry about the people you love even when you 
                have every reason to be exhausted. That says more about who you are 
                than any title or kitchen could.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.4 }}
            >
              <p className="letter-body">
                You left home to chase a dream, and you caught it. But you never let 
                the distance change who you are. You still carry everyone with you, 
                in every dish you create, in every late-night conversation, in every 
                quiet moment when you miss home but choose to keep going.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.8 }}
            >
              <p className="letter-body">
                This birthday, I want you to know: you are seen, you are valued, 
                and you are deeply, deeply loved. Not for what you do, but for who 
                you are. The world became a more beautiful place the day you walked 
                into it, 24 years ago.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3.2 }}
            >
              <p className="letter-body">
                Happy Birthday, Chef. Keep shining.
              </p>
              <p className="letter-signature">
                With all the love in the world
                <span className="letter-heart">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#E8B4B8">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                  </svg>
                </span>
              </p>
            </motion.div>

            {/* Button to next section */}
            <motion.div
              style={{ textAlign: 'center', marginTop: '2rem' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 3.6 }}
            >
              <motion.button
                className="nav-button"
                onClick={onNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ margin: '0 auto' }}
              >
                The Celebration Awaits
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
