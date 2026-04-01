import React from 'react';
import { motion } from 'framer-motion';

export const SunAnimation = () => {
  return (
    <div className="absolute top-10 right-10 md:top-20 md:right-20 pointer-events-none z-0 opacity-80 mix-blend-multiply">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="relative w-32 h-32 md:w-48 md:h-48"
      >
        {/* Sun Core */}
        <div className="absolute inset-4 bg-secondary rounded-full shadow-[0_0_50px_rgba(255,217,61,0.8)] z-10"></div>
        
        {/* Rays */}
        <div className="absolute inset-0 border-[12px] border-dashed border-secondary/60 rounded-full z-0 animate-pulse"></div>
        <div className="absolute -inset-4 border-[8px] border-dashed border-secondary/40 rounded-full z-0" style={{ transform: 'rotate(15deg)' }}></div>
      </motion.div>
    </div>
  );
};
