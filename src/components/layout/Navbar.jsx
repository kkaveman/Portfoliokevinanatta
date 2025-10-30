import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from "motion/react";
import MenuParticle from '../MenuParticle';

const Navbar = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Initialize Feather icons after component mounts
    if (window.feather) {
      window.feather.replace();
    }
  }, []);

  useEffect(() => {
    // Prevent scrolling and blur background when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.backdropFilter = 'blur(12px)'; // ✅ Blur the entire page content behind
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.backdropFilter = 'none'; // ✅ Reset blur
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.backdropFilter = 'none';
    };
  }, [isMobileMenuOpen]);

  const menuItems = ['Home', 'About', 'Projects', 'Gallery', 'Gears'];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: -20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] overflow-x-clip">
      {/* Main navbar with enhanced blur */}
      <nav className="relative w-full bg-black bg-opacity-70 backdrop-blur-xl">
        {/* Gradient overlay */}
        <div 
          className="absolute inset-x-0 bottom-0 h-10" 
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
            transform: 'translateY(90%)',
            pointerEvents: 'none',
            backdropFilter: 'blur(4px)',
          }}
        />

        <div className="max-w-full lg:max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 relative">
          <div className="flex justify-between h-16">
            {/* Logo with left-to-right animation */}
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                duration: 0.8 
              }}
              className="flex items-center"
            >
              <span className="text-xl font-bold gradient-text">Kvanath</span>
            </motion.div>

            {/* Desktop Links */}
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="hidden md:flex items-center space-x-8 relative"
            >
              {menuItems.map((label, idx) => (
                <motion.div
                  key={label}
                  variants={item}
                  transition={{ duration: 0.5 }}
                  className="relative group"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ overflow: 'visible' }}
                >
                  <Link
                    to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
                    className="text-stone-300 hover:text-white transition-all duration-300 font-medium relative z-10"
                  >
                    {label}
                  </Link>
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-stone-400 to-stone-500 transition-all duration-300 group-hover:w-full"></div>
                  {hoveredIndex === idx && (
                    <div 
                      className="absolute pointer-events-none" 
                      style={{ 
                        position: 'absolute',
                        height: '150%',
                        width: '100%',
                        bottom: '0px',
                        left: 0,
                        zIndex: 0
                      }}
                    >
                      <MenuParticle />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Social Icons with bottom-to-top animation */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                duration: 0.7,
                delay: 0.6 
              }}
              className="flex items-center space-x-4"
            >
              <div className="hidden md:flex items-center space-x-4">
                <a href="https://www.linkedin.com/in/kevin-anatta-foong-94ba45289/" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white transition duration-300">
                  <i data-feather="linkedin"></i>
                </a>
                <a href="https://www.instagram.com/kvanath/" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white transition duration-300">
                  <i data-feather="instagram"></i>
                </a>
                <a href="https://github.com/kkaveman" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white transition duration-300">
                  <i data-feather="github"></i>
                </a>
              </div>

              {/* ✅ SINGLE TOGGLE BUTTON — VISIBLE ONLY ON MOBILE */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-stone-300 hover:text-white focus:outline-none z-50"
              >
                <i data-feather={isMobileMenuOpen ? "x" : "menu"} className="w-6 h-6"></i>
              </button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* ✅ MOBILE MENU OVERLAY — NOW WITH PROPER BLUR EFFECT BEHIND */}
      <div 
        className={`fixed inset-0 w-full bg-black/70 backdrop-blur-xl transition-opacity duration-300 z-[99] md:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* ✅ X BUTTON NOW INSIDE THE OVERLAY — VISIBLE AND CLICKABLE */}
        <div className="flex justify-end p-6 pt-12">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-stone-300 hover:text-white focus:outline-none z-[101]"
          >
            <i data-feather="x" className="w-6 h-6"></i>
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col h-full pt-4 px-6">
          {['Home', 'About', 'Projects', 'Gallery', 'Gears'].map((label) => (
            <Link
              key={label}
              to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
              className="text-stone-300 hover:text-white py-4 text-xl font-medium border-b border-stone-800/50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          
          {/* Mobile Social Icons */}
          <div className="flex space-x-8 mt-12 justify-center">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white">
              <i data-feather="linkedin" className="w-6 h-6"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white">
              <i data-feather="instagram" className="w-6 h-6"></i>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white">
              <i data-feather="github" className="w-6 h-6"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;