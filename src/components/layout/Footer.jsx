import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-xl font-bold gradient-text">Kvanath</span>
            <p className="mt-2 text-stone-500">Bridging the gap between technology and the cosmos</p>
          </div>
          <div className="flex space-x-6">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-stone-500 hover:text-white transition duration-300">
              <i data-feather="linkedin"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-stone-500 hover:text-white transition duration-300">
              <i data-feather="instagram"></i>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-stone-500 hover:text-white transition duration-300">
              <i data-feather="github"></i>
            </a>
            
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-stone-800 text-center text-stone-600 text-sm">
          <p>© 2025 Kvanath. All rights reserved. Made with <i data-feather="heart" className="inline w-4 h-4 text-red-500"></i> somewhere in the Milky Way</p>
        </div>
      </div>
    </footer>
  );
  
};

export default Footer;