import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Map, Camera, Phone, Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Home', icon: Compass },
  { name: 'Destinations', icon: Map },
  { name: 'Gallery', icon: Camera },
  { name: 'Contact', icon: Phone },
];

const Navbar = () => {
  const [active, setActive] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center w-full p-4 transition-all duration-300 ${
        scrolled ? 'pt-2' : 'pt-6'
      }`}
    >
      <div
        className={`relative flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-full glass-panel transition-all duration-300 ${
          scrolled ? 'bg-opacity-90 shadow-2xl' : 'bg-opacity-60'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer z-10">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full">
            <Compass size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold font-heading hidden sm:block">
            Wander<span className="text-cyan-400">Lust</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1 z-10">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`relative px-5 py-2 text-sm font-medium transition-colors rounded-full ${
                active === item.name ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {active === item.name && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-blue-600/30 rounded-full backdrop-blur-sm border border-blue-500/30"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {/* <item.icon size={16} /> */}
                {item.name}
              </span>
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:block z-10">
          <button className="btn-primary text-sm px-6 py-2">
            Book Trip
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white z-10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="absolute top-full left-0 right-0 mt-4 p-4 mx-4 glass-panel rounded-2xl flex flex-col gap-2 md:hidden overflow-hidden"
            >
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setActive(item.name);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-4 w-full p-4 rounded-xl transition-colors ${
                    active === item.name ? 'bg-blue-600/20 text-white' : 'text-slate-400'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.name}</span>
                </button>
              ))}
              <button className="w-full mt-2 btn-primary">Book Now</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
