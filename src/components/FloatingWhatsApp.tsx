import React from 'react';
import { Sun } from 'lucide-react'; 
import { motion } from 'framer-motion';

export const FloatingWhatsApp = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group cursor-pointer">
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="mr-3 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 hidden md:block"
      >
        <span className="text-gray-800 font-bold whitespace-nowrap">Drop a message 👋</span>
      </motion.div>
      
      <motion.a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-16 h-16 bg-gradient-to-tr from-yellow-300 to-orange-400 rounded-full shadow-xl flex items-center justify-center relative overflow-hidden group-hover:shadow-2xl transition-all"
      >
        <Sun size={32} className="text-white z-10" />
        <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 rounded-full transition-transform duration-300 ease-out"></div>
      </motion.a>
    </div>
  );
};
