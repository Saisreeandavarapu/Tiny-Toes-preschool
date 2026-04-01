import React from 'react';
import { motion } from 'framer-motion';

export const MoonAnimation = () => {
  return (
    <div className="absolute top-10 left-10 md:top-40 md:left-20 pointer-events-none z-0 opacity-40 mix-blend-screen">
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [15, 20, 15]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="relative w-24 h-24 md:w-40 md:h-40"
      >
        {/* Crescent Moon */}
        <div className="absolute inset-0 bg-yellow-100 rounded-full shadow-[0_0_80px_rgba(254,249,195,0.8)] opacity-90"></div>
        <div className="absolute inset-x-8 inset-y-0 bg-white rounded-full translate-x-4"></div>
        
        {/* Glow */}
        <div className="absolute -inset-4 bg-yellow-200/20 rounded-full blur-2xl animate-pulse"></div>
      </motion.div>
    </div>
  );
};
