import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

// Import all relevant images from assets
import img1 from '../assets/image.png';
import img2 from '../assets/image copy.png';
import img3 from '../assets/image copy 2.png';
import img4 from '../assets/image copy 3.png';
import img5 from '../assets/image copy 4.png';
import img6 from '../assets/image copy 5.png';
import img7 from '../assets/image copy 6.png';

import img9 from '../assets/image copy 8.png';
import img10 from '../assets/image copy 9.png';


const galleryImages = [
  { src: img1, title: 'Creative Art Class', featured: true },
  { src: img2, title: 'Outdoor Playtime' },
  { src: img3, title: 'Storytelling Circle' },
  { src: img4, title: 'Learning Math' },
  { src: img5, title: 'Science Experiments' },
  { src: img6, title: 'Music & Dance' },
  { src: img7, title: 'Playful Learning' },

  { src: img9, title: 'Friendship Moments' },
  { src: img10, title: 'Graduation Day' },
];

/**
 * Animated Eyes Component for the yellow overlay
 */
const AnimatedEyes = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const eyeSize = size === "lg" ? "w-14 h-14" : size === "md" ? "w-10 h-10" : "w-8 h-8";
  const pupilSize = size === "lg" ? "w-6 h-6" : size === "md" ? "w-4 h-4" : "w-3 h-3";

  return (
    <div className="flex space-x-3 bg-white/30 p-4 md:p-6 rounded-full backdrop-blur-md">
      {[1, 2].map(i => (
        <div key={i} className={`${eyeSize} bg-white rounded-full border-[3px] border-black relative flex items-center justify-center overflow-hidden`}>
          <motion.div
            animate={{
              x: [-2, 2, -2],
              y: [-1, 1, -1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2
            }}
            className={`${pupilSize} bg-black rounded-full`}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * Individual Gallery Card Component
 */
const GalleryCard = ({
  img,
  onClick,
  isFeatured = false
}: {
  img: { src: string, title: string },
  onClick: () => void,
  isFeatured?: boolean
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative group cursor-pointer ${isFeatured ? 'col-span-1 md:col-span-2 lg:col-span-5 row-span-2' : 'col-span-1 md:col-span-1 lg:col-span-3'}`}
      onClick={onClick}
    >
      <div className={`relative w-full h-full overflow-hidden rounded-[2rem] md:rounded-[3rem] border-[6px] md:border-[10px] border-white shadow-xl group-hover:shadow-2xl transition-all duration-500 bg-white
        ${isFeatured ? 'aspect-square' : 'aspect-[4/3]'}`}>

        <img
          src={img.src}
          alt={img.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Universal Yellow Eye Overlay */}
        <div className="absolute inset-2 md:inset-4 bg-yellow-400/85 rounded-[1.5rem] md:rounded-[2.5rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100">
          <div className="flex flex-col items-center">
            <AnimatedEyes size={isFeatured ? "lg" : "md"} />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="mt-4 text-gray-900 font-bold hidden md:block uppercase tracking-widest text-sm"
            >
              {img.title}
            </motion.span>
          </div>
        </div>

        {/* Small Zoom Indicator for mobile */}
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-full md:hidden">
          <ZoomIn size={20} className="text-white" />
        </div>
      </div>
    </motion.div>
  );
};

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative py-16 md:py-24 w-full flex flex-col items-center justify-center bg-white overflow-hidden">

      {/* Dynamic Background Doodles */}
      <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none select-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodles-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M60 20 L 70 30 M 70 20 L 60 30" stroke="currentColor" strokeWidth="2" />
              <path d="M20 80 Q 40 60 60 80 T 100 80" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="80" y="20" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodles-pattern)" />
        </svg>
      </div>

      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center px-4 mb-12 md:mb-20 relative z-10">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -top-16 -left-16 opacity-60 hidden xl:block"
        >
          <div className="w-32 h-32 text-pink-400">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
              <path d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z" />
            </svg>
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-6xl font-heading text-blue-700 mb-6 drop-shadow-sm font-black"
        >
          Gallery of our classes
        </motion.h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Step into our colorful world! Explore the daily activities, creative projects, and joyful moments that make our academy a premium home for tiny toes.
        </p>
      </div>

      {/* Main Responsive Container */}
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* DESKTOP GRID: Visible on md and up */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8 px-4 md:px-8">
          {galleryImages.map((img, idx) => (
            <GalleryCard
              key={idx}
              img={img}
              isFeatured={img.featured}
              onClick={() => setSelectedImage(img.src)}
            />
          ))}
        </div>

        {/* MOBILE SCROLL: Visible only on sm screens */}
        <div className="md:hidden w-full flex flex-col space-y-8 overflow-hidden">
          <div className="flex overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory px-6 pb-8 space-x-6">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                className="flex-shrink-0 w-[85%] snap-center"
                onClick={() => setSelectedImage(img.src)}
              >
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl bg-white">
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                  
                  {/* Universal Yellow Eye Overlay for mobile */}
                  <div className="absolute inset-3 bg-yellow-400/85 rounded-[1.8rem] flex items-center justify-center opacity-0 hover:opacity-100 active:opacity-100 transition-all duration-500">
                    <AnimatedEyes size="md" />
                  </div>

                  {/* Small Zoom Indicator for mobile */}
                  <div className="absolute top-4 right-4 bg-black/10 backdrop-blur-sm p-2 rounded-full">
                    <ZoomIn size={20} className="text-white" />
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-gray-700 font-bold uppercase tracking-widest text-xs">{img.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile Scroll Indicator */}
          <div className="flex justify-center space-x-2 mt-4">
            {galleryImages.slice(0, 5).map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all ${i === 0 ? 'w-8 bg-blue-500' : 'w-2 bg-gray-200'}`} />
            ))}
          </div>
        </div>

        {/* Swipe Hint */}
        <div className="md:hidden mt-4 text-center text-gray-400 animate-pulse text-sm">
          <span>Swipe to explore! 🎨</span>
        </div>
      </div>

      {/* Decorative Bottom Train Animation */}
      <div className="w-full mt-24 relative overflow-hidden pointer-events-none opacity-80">
        <motion.div
          animate={{ x: ["-10%", "10%", "-10%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center"
        >
          <svg viewBox="0 0 1000 120" className="w-[120%] min-w-[1000px] h-auto">
            {/* Engine */}
            <rect x="100" y="40" width="90" height="50" rx="6" fill="#6366F1" />
            <rect x="115" y="15" width="40" height="25" fill="#6366F1" />
            {/* Carriages */}
            {[210, 310, 410, 510, 610, 710, 810].map((x, i) => (
              <rect key={x} x={x} y="50" width="80" height="40" rx="4" fill={['#F43F5E', '#FBBF24', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F97316'][i % 7]} />
            ))}
            {/* Wheels */}
            {[120, 170, 230, 275, 330, 375, 430, 475, 530, 575, 630, 675, 730, 775, 830, 875].map(cx => (
              <circle key={cx} cx={cx} cy="95" r="10" fill="#334155" />
            ))}
          </svg>
        </motion.div>
      </div>

      {/* Modern Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4 md:p-12 cursor-zoom-out"
          >
            <motion.button
              whileHover={{ rotate: 90, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-6 right-6 md:top-12 md:right-12 text-white hover:text-pink-500 transition-all bg-white/10 p-4 rounded-full backdrop-blur-md border border-white/20"
            >
              <X size={32} />
            </motion.button>
            <motion.img
              initial={{ scale: 0.8, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0, y: 100 }}
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              src={selectedImage}
              alt="Full screen viewer"
              className="max-w-[95%] max-h-[85vh] object-contain rounded-3xl shadow-[0_0_100px_rgba(255,255,255,0.1)] border-[4px] md:border-[10px] border-white/20"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Utility styling for scrollbars */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};



