import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Heart, Shield, Star } from 'lucide-react';
import imgLeft from '../assets/image copy 4.png';
import imgRight from '../assets/image copy 5.png';
import { MoonAnimation } from './MoonAnimation';
import { StarsAnimation } from './StarsAnimation';

export const WhyChooseUs = () => {
  return (
    <section id="why-us" className="relative py-16 sm:py-20 md:py-24 bg-[#0F172A] overflow-hidden">

      {/* Magical Floating Animations */}
      <MoonAnimation />
      <StarsAnimation />

      {/* Decorative background vectors */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-40 left-10 w-72 h-72 bg-purple-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-24 px-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-yellow-400 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Why Choose Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-heading text-white mb-6 sm:mb-8 leading-tight"
          >
            A <span className="text-yellow-400">Magical World</span> For <br className="hidden md:block" /> Your Little Ones
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-blue-100/70 font-sans max-w-2xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed"
          >
            We offer a balanced curriculum combining academics, play, and creative arts, ensured in a premium, safe, and loving environment.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">

          {/* Images Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative h-[400px] sm:h-[500px] md:h-[600px]"
          >
            {/* Main Image */}
            <div className="absolute top-0 left-0 w-4/5 h-[280px] sm:h-[350px] md:h-[450px] rounded-[3rem] overflow-hidden border-[12px] border-white/10 shadow-2xl z-10 backdrop-blur-md">
              <img src={imgLeft} alt="Children learning" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-blue-900/20"></div>
            </div>

            {/* Overlapping Image */}
            <div className="absolute bottom-0 right-0 w-[65%] h-[220px] sm:h-[280px] md:h-[350px] rounded-[3rem] overflow-hidden border-[12px] border-white shadow-2xl z-20">
              <img src={imgRight} alt="Children playing" className="w-full h-full object-cover" />
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-1/2 left-[-20px] sm:left-[-30px] bg-white/90 backdrop-blur-xl rounded-3xl p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-30 flex items-center border border-white/50 hidden sm:flex"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-yellow-100 rounded-2xl flex items-center justify-center mr-4 sm:mr-5 shadow-inner">
                <Star className="text-yellow-500" size={24} fill="currentColor" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-blue-950 leading-none">15+</p>
                <p className="text-xs sm:text-sm text-blue-900/60 font-bold uppercase tracking-widest mt-1">
                  Years of Excellence
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Features */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8">

            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="group flex flex-col sm:flex-row items-start sm:items-center bg-white/5 hover:bg-white/10 p-6 sm:p-8 rounded-[2.5rem] border border-white/10 transition-all duration-500"
            >
              <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen size={32} />
              </div>
              <div className="mt-4 sm:mt-0 sm:ml-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3 font-heading">Smart Curriculum</h3>
                <p className="text-blue-100/60 leading-relaxed font-sans text-base sm:text-lg">
                  Designed by global experts to stimulate cognitive and social development perfectly.
                </p>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="group flex flex-col sm:flex-row items-start sm:items-center bg-white/5 hover:bg-white/10 p-6 sm:p-8 rounded-[2.5rem] border border-white/10 transition-all duration-500"
            >
              <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-pink-500/20 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart size={32} />
              </div>
              <div className="mt-4 sm:mt-0 sm:ml-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3 font-heading">Loving Environment</h3>
                <p className="text-blue-100/60 leading-relaxed font-sans text-base sm:text-lg">
                  We nurture every child like family, prioritizing emotional safety and warmth.
                </p>
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="group flex flex-col sm:flex-row items-start sm:items-center bg-white/5 hover:bg-white/10 p-6 sm:p-8 rounded-[2.5rem] border border-white/10 transition-all duration-500"
            >
              <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield size={32} />
              </div>
              <div className="mt-4 sm:mt-0 sm:ml-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3 font-heading">Safety First</h3>
                <p className="text-blue-100/60 leading-relaxed font-sans text-base sm:text-lg">
                  24/7 security and certified staff keep your child completely safe and happy.
                </p>
              </div>
            </motion.div>

            {/* Button */}
            <button className="bg-yellow-400 hover:bg-yellow-500 text-blue-950 px-8 sm:px-12 py-4 sm:py-5 rounded-3xl font-black text-lg sm:text-xl shadow-[0_15px_30px_rgba(250,204,21,0.3)] hover:shadow-[0_20px_40px_rgba(250,204,21,0.4)] transition-all transform hover:-translate-y-2 active:scale-95 w-full sm:w-full md:w-max mt-6">
              Explore Our Campus
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};