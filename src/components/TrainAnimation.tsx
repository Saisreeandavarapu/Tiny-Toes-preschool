import React from 'react';
import { motion } from 'framer-motion';

export const TrainAnimation = () => {
  return (
    <div className="w-full relative h-[150px] overflow-hidden -mb-4 bg-transparent z-10 pointer-events-none pb-4 border-b-2 border-dashed border-gray-200">
      <motion.div
        animate={{ x: ["110vw", "-20vw"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 w-[200px] h-[100px] flex items-end drop-shadow-lg"
        style={{ scaleX: -1 }} // Flips the train to face left
      >
        {/* Simple SVG Toy Train drawing to match the colorful blocky train in reference */}
        <svg width="200" height="100" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Smoke */}
          <circle cx="45" cy="15" r="8" fill="#E5E7EB" className="animate-pulse" />
          <circle cx="35" cy="5" r="10" fill="#E5E7EB" className="animate-pulse" style={{ animationDelay: '200ms' }} />
          <circle cx="55" cy="2" r="6" fill="#E5E7EB" className="animate-pulse" style={{ animationDelay: '400ms' }} />
          
          {/* Main Engine Cab */}
          <rect x="10" y="30" width="50" height="50" rx="4" fill="#FDE047" />
          <rect x="25" y="40" width="20" height="20" rx="2" fill="#3B82F6" />
          
          {/* Engine front cylinder */}
          <rect x="60" y="50" width="60" height="30" rx="4" fill="#EF4444" />
          
          {/* Chimney */}
          <rect x="90" y="35" width="15" height="15" fill="#3B82F6" />
          
          {/* Cargo Carriage */}
          <rect x="130" y="50" width="60" height="30" rx="4" fill="#8B5CF6" />
          
          {/* Connection Link */}
          <rect x="120" y="65" width="10" height="5" fill="#4B5563" />

          {/* Wheels Engine */}
          <circle cx="30" cy="85" r="12" fill="#1F2937" />
          <circle cx="30" cy="85" r="4" fill="#FBBF24" />
          
          <circle cx="70" cy="85" r="10" fill="#1F2937" />
          <circle cx="70" cy="85" r="3" fill="#FBBF24" />
          
          <circle cx="100" cy="85" r="10" fill="#1F2937" />
          <circle cx="100" cy="85" r="3" fill="#FBBF24" />
          
          {/* Wheels Cargo */}
          <circle cx="145" cy="85" r="10" fill="#1F2937" />
          <circle cx="145" cy="85" r="3" fill="#FBBF24" />
          
          <circle cx="175" cy="85" r="10" fill="#1F2937" />
          <circle cx="175" cy="85" r="3" fill="#FBBF24" />
        </svg>
      </motion.div>
    </div>
  );
};
