'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function MusicPlayer() {
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef(null);
  const hasStartedRef = useRef(false);

  // Create audio once
  useEffect(() => {
    const audio = new Audio('/audio/blue-yung-kai_18Uk4EL1.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  // Keep trying to autoplay on ANY user interaction until successful
  useEffect(() => {
    const tryPlay = () => {
      if (hasStartedRef.current || !audioRef.current) return;
      audioRef.current.play().then(() => {
        hasStartedRef.current = true;
        setHasStarted(true);
        // Once started, stop listening
        document.removeEventListener('click', tryPlay, true);
        document.removeEventListener('touchstart', tryPlay, true);
        document.removeEventListener('keydown', tryPlay, true);
      }).catch(() => {
        // Still blocked — will retry on next interaction
      });
    };

    // Use capture phase to fire before other handlers
    document.addEventListener('click', tryPlay, true);
    document.addEventListener('touchstart', tryPlay, true);
    document.addEventListener('keydown', tryPlay, true);

    // Also try immediately (works in some browsers)
    tryPlay();

    return () => {
      document.removeEventListener('click', tryPlay, true);
      document.removeEventListener('touchstart', tryPlay, true);
      document.removeEventListener('keydown', tryPlay, true);
    };
  }, []);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;

    if (!hasStartedRef.current) {
      // First interaction — start playing
      audioRef.current.play().then(() => {
        hasStartedRef.current = true;
        setHasStarted(true);
        setIsMuted(false);
      }).catch(() => {});
      return;
    }

    const newMuted = !isMuted;
    audioRef.current.muted = newMuted;
    setIsMuted(newMuted);
  }, [isMuted]);

  return (
    <motion.button
      className="mute-button"
      onClick={toggleMute}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 2 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      title={isMuted ? 'Unmute' : 'Mute'}
    >
      {isMuted ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 010 7.07" />
          <path d="M19.07 4.93a10 10 0 010 14.14" />
        </svg>
      )}
    </motion.button>
  );
}
