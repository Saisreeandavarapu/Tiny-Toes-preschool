import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';

const navLinks = [
  { name: 'HOME', href: '#home' },
  { name: 'ABOUT', href: '#about' },
  { name: 'WHY US', href: '#why-us' },
  { name: 'TESTIMONIALS', href: '#testimonials' },
  { name: 'GALLERY', href: '#gallery' },
  { name: 'CONTACT', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar matching Image 1 */}
      <div className="bg-[#F6529E] text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm font-sans font-medium tracking-wide">
          <div className="flex items-center space-x-6">
            <span className="flex items-center"><Phone size={16} className="mr-2" /> +91 98765 43210</span>
            <span className="flex items-center"><MapPin size={16} className="mr-2" /> Visakhapatnam, Andhra Pradesh, India</span>
          </div>
          <div className="flex items-center">
            <span className="flex items-center"><Clock size={16} className="mr-2" /> Mon - Sat : 8:30am - 4:00pm</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full z-50 transition-all duration-300 ${scrolled ? 'fixed top-0 bg-white shadow-md py-3' : 'absolute bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <div className="text-center">
                <h1 className="text-3xl font-heading text-[#F6529E] tracking-wider leading-none">Tiny Toes</h1>
                <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Academy</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-800 hover:text-[#F6529E] transition-colors font-bold text-[15px] flex items-center"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="text-[#F6529E] focus:outline-none bg-pink-50 p-2 rounded-lg">
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-800 hover:text-[#F6529E] hover:bg-pink-50 w-full text-center py-3 font-bold text-lg border-b border-gray-50 last:border-0"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </>
  );
};
