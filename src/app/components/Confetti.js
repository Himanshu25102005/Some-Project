'use client';

import { motion } from 'framer-motion';
import { useState, useCallback, useMemo } from 'react';

function ConfettiPiece({ index, originX, originY }) {
  const config = useMemo(() => {
    const colors = [
      '#C9A84C', '#E8D48B', '#A07C28', '#F2D4D7',
      '#E8B4B8', '#FFF8F0', '#D4A854', '#FFD700'
    ];
    const shapes = ['circle', 'square', 'strip'];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 4 + Math.random() * 8;
    const angle = Math.random() * 360;
    const velocity = 200 + Math.random() * 400;
    const radians = (angle * Math.PI) / 180;
    const xEnd = Math.cos(radians) * velocity;
    const yEnd = Math.sin(radians) * velocity - 200;
    const rotation = Math.random() * 720 - 360;
    const duration = 1.5 + Math.random() * 2;

    return { color, shape, size, xEnd, yEnd, rotation, duration };
  }, []);

  const style = {
    width: config.shape === 'strip' ? config.size * 0.4 : config.size,
    height: config.shape === 'strip' ? config.size * 2 : config.size,
    backgroundColor: config.color,
    borderRadius: config.shape === 'circle' ? '50%' : config.shape === 'strip' ? '1px' : '1px',
    left: originX,
    top: originY,
  };

  return (
    <motion.div
      className="confetti-piece"
      style={style}
      initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
      animate={{
        x: config.xEnd,
        y: config.yEnd + 300,
        opacity: [1, 1, 0.8, 0],
        rotate: config.rotation,
        scale: [1, 1.2, 0.8, 0.3],
      }}
      transition={{
        duration: config.duration,
        ease: [0.23, 1, 0.32, 1],
      }}
    />
  );
}

export default function Confetti({ active, originX = '50%', originY = '50%' }) {
  if (!active) return null;

  const pieces = Array.from({ length: 60 }, (_, i) => (
    <ConfettiPiece
      key={i}
      index={i}
      originX={originX}
      originY={originY}
    />
  ));

  return <>{pieces}</>;
}
