import React from 'react';
import { motion } from 'framer-motion';
import aboutImg from '../assets/about_us_image_1775020714712.png';
import { SunAnimation } from './SunAnimation';
import { ToyAnimation } from './ToyAnimation';

export const AboutUs = () => {
  return (
    <section id="about" className="relative min-h-screen w-full flex items-center justify-center bg-white px-4 py-20 overflow-hidden">
      
      {/* Premium Floating Animations */}
      <SunAnimation />
      <div className="absolute top-1/4 left-[-5%] opacity-30 scale-75 rotate-12">
        <ToyAnimation />
      </div>

      {/* Background decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-pink-50/50 rounded-bl-[200px] z-0"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <span className="text-pink-500 font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
          <h2 className="text-5xl md:text-7xl font-heading text-blue-900 mb-8 leading-tight">
            Nurturing <span className="text-pink-500">Creativity</span> <br /> & Curiosity
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed font-sans mb-8 max-w-lg">
            At Tiny Toes Preschool, we believe every child is a unique learner. 
            Our curriculum is designed to spark curiosity, encourage creativity, and 
            build a strong foundation for lifelong learning. 
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {['Play-based Learning', 'Highly Qualified Staff', 'Safe Environment', 'Art & Craft'].map((item, i) => (
              <div key={i} className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-2xl bg-secondary/20 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all transform group-hover:scale-110 shadow-sm">
                  <span className="font-bold">✓</span>
                </div>
                <span className="text-lg font-bold text-gray-800">{item}</span>
              </div>
            ))}
          </div>
          
          <button className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-5 rounded-3xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 active:scale-95">
            Learn More About Us
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2 relative"
        >
          {/* Visual Container */}
          <div className="relative p-4">
             <div className="absolute inset-0 bg-yellow-400/20 rounded-[4rem] blur-3xl -z-10 animate-pulse"></div>
             
             {/* Main Image with Premium Frame */}
             <div className="relative w-full aspect-square rounded-[3.5rem] overflow-hidden border-[12px] border-white shadow-[0_32px_64px_rgba(0,0,0,0.15)] z-10 transform hover:scale-[1.02] transition-transform duration-700">
                <img 
                  src={aboutImg} 
                  alt="About Us Playroom" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
             </div>

             {/* Experimental Floating Teddy */}
             <div className="absolute -bottom-10 -right-10 w-40 h-40 z-20">
                <ToyAnimation />
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
