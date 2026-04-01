import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send } from 'lucide-react';

export const AdmissionsBanner = ({ onEnter }: { onEnter?: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="relative w-full max-w-lg bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/50 overflow-hidden"
      >
        {/* Floating animated sparkles */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 via-yellow-400 to-blue-500"></div>
        
        {/* Close Button */}
        <button 
          onClick={onEnter}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600 z-50"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-10 pt-12 text-center">
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-pink-100 text-pink-500">
            <Sparkles size={32} />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-heading text-gray-900 mb-2">Admissions Open 2026</h2>
          <p className="text-gray-500 font-sans mb-8">Join the Tiny Toes family where imagination grows!</p>

          <form className="space-y-4 text-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Parent's Name</label>
                <input type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 focus:outline-none transition-all" placeholder="Enter name" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Child's Name</label>
                <input type="text" className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 focus:outline-none transition-all" placeholder="Enter name" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Phone Number</label>
              <input type="tel" className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 focus:outline-none transition-all" placeholder="+91 98765 43210" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Program</label>
              <select className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 focus:outline-none transition-all text-gray-600 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%20stroke%3D%22currentColor%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22M6%208l4%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_1rem_center] bg-no-repeat">
                <option>Select Program</option>
                <option>Toddler</option>
                <option>Pre-K</option>
                <option>Kindergarten</option>
              </select>
            </div>

            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-2xl font-bold text-lg transition-transform active:scale-95 shadow-lg mt-4 group">
              <span>Apply Now</span>
              <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <button 
            onClick={onEnter}
            className="mt-6 text-sm font-bold text-gray-400 hover:text-pink-500 transition-colors uppercase tracking-widest underline underline-offset-4"
          >
            Enter Website
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
