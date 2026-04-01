import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
// Using the generated AI banner for the background
import heroBg from '../assets/hero_banner_1_1775020608468.png';

export const Hero = () => {
  return (
    <section id="home" className="relative pt-[120px] md:pt-[180px] pb-20 lg:pb-[200px] w-full flex items-center overflow-hidden bg-rose-50/30">

      {/* Background Image placed beautifully on the right side using clip paths or absolute positioning */}
      <div className="absolute top-0 right-0 w-full md:w-[65%] h-full z-0 opacity-20 md:opacity-100" style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)',
        maskImage: 'linear-gradient(to right, transparent, black 40%)',
      }}></div>

      {/* Decorative floating shapes matching Image 1 */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-40 left-10 md:left-20 z-0 pointer-events-none"
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="30" fill="#F59E0B" />
          <path d="M50 5 L50 15 M50 85 L50 95 M5 50 L15 50 M85 50 L95 50 M18 18 L25 25 M75 75 L82 82 M18 82 L25 75 M75 18 L82 25" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 45 Q50 60 60 45" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="43" cy="40" r="3" fill="#78350F" />
          <circle cx="57" cy="40" r="3" fill="#78350F" />
        </svg>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 right-10 md:right-1/3 z-20 pointer-events-none"
      >
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 10 L61 35 L88 35 L66 51 L74 77 L50 61 L26 77 L34 51 L12 35 L39 35 L50 10Z" fill="#FCD34D" />
          <path d="M40 55 Q50 65 60 55" stroke="#451A03" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="43" cy="48" r="3" fill="#451A03" />
          <circle cx="57" cy="48" r="3" fill="#451A03" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="w-full md:w-3/5 lg:w-1/2 flex flex-col">

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-heading text-blue-600 leading-[1.1] mb-6 drop-shadow-sm"
          >
            Tiny Toes <br /> Academy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 font-sans mb-10 max-w-lg leading-relaxed"
          >
            At Tiny Toes Preschool, we believe every child is a unique learner.
            Our curriculum is designed to spark curiosity, encourage creativity, and
            build a strong foundation for lifelong learning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12"
          >
            {/* Join Us Button matching Image 1 */}
            <button
              onClick={() => document.getElementById('enrollment-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative group"
            >
              <div className="absolute inset-0 border-2 border-dashed border-[#F6529E] rounded-xl transform translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"></div>
              <div className="relative bg-[#F6529E] text-white px-10 py-4 rounded-xl font-bold tracking-wide text-lg transform transition-transform group-hover:bg-[#e03b87]">
                Join us
              </div>
            </button>

            {/* Watch Video Button */}
            <button className="flex items-center group">
              <div className="w-14 h-14 rounded-full bg-indigo-200 text-indigo-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                <Play size={24} fill="currentColor" className="ml-1" />
              </div>
              <span className="font-bold text-gray-800 text-lg group-hover:text-indigo-600 transition-colors">Watch Video</span>
            </button>
          </motion.div>

          {/* Supportive Parents Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center"
          >
            <div className="flex -space-x-4">
              <img className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-sm grayscale" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Parent" />
              <img className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-sm bg-pink-100" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" alt="Parent" />
              <img className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-sm grayscale" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jace" alt="Parent" />
            </div>
            <p className="ml-4 font-bold text-gray-800 text-lg md:ps-1 ps-8">20K+ Supportive Parents</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
