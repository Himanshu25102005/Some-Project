'use client';

import { motion } from 'framer-motion';

export default function PageTransition({ children, direction = 1 }) {
  return (
    <motion.div
      className="page-section"
      initial={{ opacity: 0, scale: 0.95, y: direction * 60 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: direction * -60 }}
      transition={{
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
