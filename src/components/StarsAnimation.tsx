import React from 'react';
import { motion } from 'framer-motion';

export const StarsAnimation = () => {
  const stars = [...Array(12)];
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%", 
            scale: Math.random() * 0.5 + 0.5,
            opacity: 0
          }}
          animate={{ 
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.2, 0.5],
            y: [null, Math.random() * -100 - 50] // move up
          }}
          transition={{ 
            duration: Math.random() * 5 + 5, 
            repeat: Infinity, 
            delay: Math.random() * 10,
            ease: "easeInOut"
          }}
          className="absolute"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2 L14.5 9 H22 L16 14 L18.5 21 L12 17 L5.5 21 L8 14 L2 9 H9.5 L12 2Z" fill="#FDE68A" fillOpacity="0.8" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
