import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, Twitter, Phone, ExternalLink, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'About', path: '/#about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Locations', path: '/#locations' },
    { name: 'Catering', path: '/#catering' },
  ];

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-red selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center h-20 px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center group cursor-pointer h-12">
              <img 
                src="https://static.wixstatic.com/media/7bb564_a77a988d4078438db08c10972e3ea866~mv2.png" 
                alt="Burger Joint New York" 
                className="h-full w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>
          </div>
          
          <div className="hidden md:flex gap-10 uppercase font-bold text-xs tracking-[0.2em] text-white/50">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="hover:text-white transition-colors"
                onClick={() => {
                   if (link.path.startsWith('/#')) {
                      const id = link.path.split('#')[1];
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                   }
                }}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://online.skytab.com/30764528880159717b32d6e4b6e50fed/order-settings" 
              target="_blank"
              className="px-6 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-red hover:text-white transition-all"
            >
              ORDER NOW
            </a>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-brand-dark p-6 flex flex-col pt-24"
          >
            <button className="absolute top-6 right-6" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((item) => (
                <Link 
                  key={item.name}
                  to={item.path}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (item.path.startsWith('/#')) {
                      const id = item.path.split('#')[1];
                      setTimeout(() => {
                         document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }}
                  className="font-display text-5xl hover:text-brand-red transition-colors uppercase"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>{children}</main>

      {/* Footer */}
      <footer className="max-w-screen-2xl mx-auto px-6 lg:px-10 mt-12 py-12 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <div className="mb-6">
              <Link to="/" className="flex items-center group cursor-pointer h-10 md:h-12 opacity-80 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                <img 
                  src="https://static.wixstatic.com/media/7bb564_a77a988d4078438db08c10972e3ea866~mv2.png" 
                  alt="Burger Joint New York" 
                  className="h-full w-auto object-contain"
                />
              </Link>
            </div>
            <div className="text-xs uppercase font-bold tracking-[0.3em] text-white/20">
              © 2025 BURGER JOINT NEW YORK. <br />AUTHENTIC SINCE 2002.
            </div>
          </div>

          <div className="flex flex-wrap gap-10 md:gap-12 text-left md:text-right">
            <div>
              <p className="text-xs uppercase font-bold text-white/40 mb-2">Catering</p>
              <p className="text-xl font-display uppercase tracking-tight italic">Global Events</p>
            </div>
            <div>
              <p className="text-xs uppercase font-bold text-white/40 mb-2">Contact</p>
              <p className="text-xl font-display uppercase tracking-tight italic">+1 (212) 708-7414</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action */}
      <motion.a
        href="https://online.skytab.com/30764528880159717b32d6e4b6e50fed/order-settings"
        target="_blank"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 bg-brand-red text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-display text-lg md:text-xl shadow-2xl flex items-center gap-3"
      >
        ORDER NOW <ArrowRight size={20} />
      </motion.a>
    </div>
  );
}
