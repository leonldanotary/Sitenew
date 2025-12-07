import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
];

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled || isOpen
          ? 'bg-brand-burgundy/95 backdrop-blur-md shadow-2xl py-2 border-brand-gold/20' 
          : 'bg-transparent py-6 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src="/files/LEONLOGO.png" 
              alt="Leon LDA Services" 
              className="h-12 w-auto filter drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
            />
            <div className={`flex flex-col ${isScrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'} transition-opacity duration-300`}>
              <span className="text-white font-serif font-bold text-lg leading-tight tracking-wide">
                LEON
              </span>
              <span className="text-brand-gold text-[10px] font-medium tracking-[0.2em] uppercase">
                LDA Services & Notary
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="relative text-gray-200 hover:text-brand-gold font-medium transition-colors text-sm tracking-widest uppercase font-sans group py-2"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
            
            <a 
              href="tel:+13233265357"
              className="flex items-center gap-2 bg-brand-gold text-brand-burgundy px-6 py-2.5 rounded-sm font-bold shadow-gold hover:shadow-glow hover:-translate-y-0.5 transition-all duration-300 text-sm uppercase tracking-wide"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>(323) 326-5357</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <a 
              href="tel:+13233265357"
              className="p-2 bg-brand-gold rounded-full text-brand-burgundy shadow-gold animate-pulse"
            >
              <Phone className="w-5 h-5 fill-current" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-brand-gold focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden fixed inset-0 bg-brand-burgundy z-40 transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '70px' }}
      >
        <div className="flex flex-col p-8 space-y-8 text-center h-full border-t border-brand-gold/10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-serif text-white hover:text-brand-gold transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-8 pt-8 border-t border-brand-gold/10">
            <p className="text-brand-gold uppercase text-sm tracking-widest mb-4">Contact Us Today</p>
            <a 
              href="tel:+13233265357"
              className="block text-2xl font-bold text-white mb-2"
            >
              (323) 326-5357
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;