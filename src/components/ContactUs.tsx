import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactUs = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById('enrollment-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className="relative min-h-screen w-full flex flex-col items-center bg-gray-50 px-4 pt-24 pb-16 md:py-32">
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading text-primary mb-4"
          >
            Get in Touch
          </motion.h2>
          <div className="w-24 h-2 bg-secondary mx-auto rounded-full mb-8"></div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <button 
              onClick={scrollToForm}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-secondary rounded-2xl hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary shadow-lg hover:shadow-xl active:scale-95"
            >
              <span className="mr-2">Join us Today</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.16663 10H15.8333M15.8333 10L10.8333 5M15.8333 10L10.8333 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Detailed Admission Form */}
          <motion.div 
            id="enrollment-form"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl relative border-t-8 border-primary overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -z-0"></div>
             
             <h3 className="text-3xl font-heading text-gray-800 mb-2 relative z-10">Admission Form</h3>
             <p className="text-gray-500 mb-8 font-sans relative z-10">Submit this form and our team will get back to you shortly.</p>
             
             <form className="space-y-5 relative z-10">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Parent's Name *</label>
                   <input type="text" className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="Enter name" />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Child's Name *</label>
                   <input type="text" className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="Enter child's name" />
                 </div>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Email *</label>
                   <input type="email" className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="email@example.com" />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Phone *</label>
                   <input type="tel" className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="Enter number" />
                 </div>
               </div>
               
               <div>
                 <label className="block text-sm font-bold text-gray-700 mb-1">Program of Interest *</label>
                 <select className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-gray-600 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%20stroke%3D%22currentColor%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22M6%208l4%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_1rem_center] bg-no-repeat">
                   <option>Select a program</option>
                   <option>Toddler (1.5 - 2.5 Years)</option>
                   <option>Pre-K (2.5 - 4 Years)</option>
                   <option>Kindergarten (4 - 6 Years)</option>
                 </select>
               </div>

               <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Message (Optional)</label>
                   <textarea rows={3} className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="How can we help?"></textarea>
               </div>

               <button type="button" className="w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-[0_6px_0_#d84b4b] hover:translate-y-1 hover:shadow-none transition-all text-xl mt-4">
                 Submit Application
               </button>
             </form>
          </motion.div>

          <div className="flex flex-col space-y-8">
            {/* Opening Hours */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-secondary/5 p-8 md:p-10 rounded-[3rem] border-2 border-secondary/20 h-full flex flex-col justify-center"
            >
              <h3 className="text-3xl font-heading text-gray-800 mb-8 flex items-center">
                <Clock className="mr-3 text-primary" size={32} /> Opening Hours
              </h3>
              <div className="space-y-6 font-sans text-gray-700 font-bold text-xl">
                <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-secondary/10">
                  <span>Monday - Friday</span>
                  <span className="text-primary">8:30 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-secondary/10">
                  <span>Saturday</span>
                  <span className="text-primary">9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm opacity-50 border border-gray-100">
                  <span>Sunday</span>
                  <span className="text-red-500">Closed</span>
                </div>
              </div>
              
              <div className="mt-12 p-6 bg-primary/5 rounded-2xl border border-primary/10">
                  <p className="text-gray-600 italic">"Our mission is to nurture children into confident and curious learners."</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Global Google Location iframe */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full h-[450px] rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden relative border-8 border-white bg-white"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.3006240092426!2d83.31507747466549!3d17.728518892186987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39433de202eb8d%3A0xc3af87cdd4df45e4!2sVisakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
          ></iframe>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] md:w-auto bg-white/95 backdrop-blur-md px-10 py-6 rounded-3xl shadow-2xl border border-primary/10 flex flex-col sm:flex-row justify-center items-center text-sm md:text-lg gap-8">
            <p className="flex items-center text-gray-800 font-bold whitespace-nowrap"><MapPin size={24} className="text-secondary mr-3" /> MVP Colony, Sector 1, Visakhapatnam</p>
            <div className="hidden sm:block w-px h-8 bg-gray-200"></div>
            <p className="flex items-center text-gray-800 font-bold whitespace-nowrap"><Phone size={24} className="text-secondary mr-3" /> +91 891 255 1234</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

