'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import EnvelopePage from './components/EnvelopePage';
import MemoryLane from './components/MemoryLane';
import TheLetter from './components/TheLetter';
import Celebration from './components/Celebration';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);

  const goToPage = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  return (
    <main style={{ position: 'relative', width: '100%', height: '100vh', height: '100dvh', overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        {currentPage === 0 && (
          <EnvelopePage key="envelope" onComplete={() => goToPage(1)} />
        )}
        {currentPage === 1 && (
          <MemoryLane key="memory" onNext={() => goToPage(2)} />
        )}
        {currentPage === 2 && (
          <TheLetter key="letter" onNext={() => goToPage(3)} />
        )}
        {currentPage === 3 && (
          <Celebration key="celebration" onNext={() => goToPage(4)} />
        )}
        {currentPage === 4 && (
          <FinalSurprise key="surprise" />
        )}
      </AnimatePresence>
      <MusicPlayer />
    </main>
  );
}
