import React from 'react';
import { Globe, Share2, MessageCircle, MapPin, Phone, Mail, Sun } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-20 pb-10 px-4 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10 mb-16">
        {/* Brand */}
        <div className="flex flex-col">
          <h2 className="text-3xl font-heading text-secondary mb-6 flex items-center">
            <Sun className="mr-2" size={32} /> Tiny Toes
          </h2>
          <p className="text-gray-400 font-sans leading-relaxed mb-6">
            Where Little Steps Lead to Big Adventures. We nurture curious minds and kind hearts in a safe, dynamic learning environment.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
              <Globe size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
              <Share2 size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-heading text-white mb-6">Explore</h3>
          <ul className="space-y-4 font-sans text-gray-400">
            <li><a href="#about" className="hover:text-secondary transition-colors inline-block hover:translate-x-2 transform duration-300">About Our School</a></li>
            <li><a href="#why-us" className="hover:text-secondary transition-colors inline-block hover:translate-x-2 transform duration-300">Why Choose Us</a></li>
            <li><a href="#gallery" className="hover:text-secondary transition-colors inline-block hover:translate-x-2 transform duration-300">Photo Gallery</a></li>
            <li><a href="#testimonials" className="hover:text-secondary transition-colors inline-block hover:translate-x-2 transform duration-300">Parent Reviews</a></li>
          </ul>
        </div>

        {/* Parent Resources */}
        <div>
          <h3 className="text-xl font-heading text-white mb-6">Resources</h3>
          <ul className="space-y-4 font-sans text-gray-400">
            <li><a href="#" className="hover:text-accent transition-colors inline-block hover:translate-x-2 transform duration-300">Admissions Portal</a></li>
            <li><a href="#" className="hover:text-accent transition-colors inline-block hover:translate-x-2 transform duration-300">School Calendar</a></li>
            <li><a href="#" className="hover:text-accent transition-colors inline-block hover:translate-x-2 transform duration-300">Curriculum Details</a></li>
            <li><a href="#" className="hover:text-accent transition-colors inline-block hover:translate-x-2 transform duration-300">Tuition Fees</a></li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="text-xl font-heading text-white mb-6">Contact Info</h3>
          <ul className="space-y-4 font-sans text-gray-400">
            <li className="flex items-start">
              <MapPin className="text-primary mt-1 mr-3 flex-shrink-0" size={20} />
              <span>123 Preschool Lane<br/>Visakhapatnam, AP 530001</span>
            </li>
            <li className="flex items-center">
              <Phone className="text-primary mr-3 flex-shrink-0" size={20} />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center">
              <Mail className="text-primary mr-3 flex-shrink-0" size={20} />
              <span>hello@tinytoes.edu</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 font-sans text-sm">
        <p>© 2026 Tiny Toes Preschool. All Rights Reserved.</p>
        <p className="mt-4 md:mt-0">Designed securely with ♥</p>
      </div>
    </footer>
  );
};
