import React from 'react';
import { motion } from 'framer-motion';

export const ToyAnimation = () => {
  return (
    <div className="absolute bottom-20 left-1/4 md:bottom-32 md:left-[10%] pointer-events-none z-0 opacity-40">
      <motion.div
        animate={{ 
          y: [0, -25, 0],
          rotate: [-5, 5, -5]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="w-32 h-32 md:w-56 md:h-56 filter drop-shadow-2xl"
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Simple Teddy Bear Silhouette */}
          <circle cx="100" cy="110" r="55" fill="#92400E" /> {/* Body */}
          <circle cx="100" cy="55" r="40" fill="#92400E" />  {/* Head */}
          <circle cx="65" cy="35" r="20" fill="#92400E" />   {/* Left Ear */}
          <circle cx="135" cy="35" r="20" fill="#92400E" />  {/* Right Ear */}
          
          {/* Inner Ears */}
          <circle cx="65" cy="35" r="12" fill="#FDE68A" opacity="0.6" />
          <circle cx="135" cy="35" r="12" fill="#FDE68A" opacity="0.6" />
          
          {/* Snout */}
          <ellipse cx="100" cy="65" rx="15" ry="12" fill="#FDE68A" opacity="0.8" />
          
          {/* Eyes */}
          <circle cx="85" cy="50" r="4" fill="#000" />
          <circle cx="115" cy="50" r="4" fill="#000" />
          
          {/* Bowtie */}
          <path d="M85 85 L115 105 M115 85 L85 105" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  );
};
