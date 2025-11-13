"use client";

import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold gradient-text">
            SHIB.IO
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-300">
              Features
            </a>
            <a href="#ecosystem" className="text-gray-300 hover:text-white transition-colors duration-300">
              Ecosystem
            </a>
            <a href="#developers" className="text-gray-300 hover:text-white transition-colors duration-300">
              Developers
            </a>
            <a href="#community" className="text-gray-300 hover:text-white transition-colors duration-300">
              Community
            </a>
            <button className="px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105 glow-effect" style={{background: 'linear-gradient(135deg, #7B3FF2 0%, #6329d6 100%)'}}>
              Launch App
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a href="#features" className="block text-gray-300 hover:text-white transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
              Features
            </a>
            <a href="#ecosystem" className="block text-gray-300 hover:text-white transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
              Ecosystem
            </a>
            <a href="#developers" className="block text-gray-300 hover:text-white transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
              Developers
            </a>
            <a href="#community" className="block text-gray-300 hover:text-white transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
              Community
            </a>
            <button className="w-full px-6 py-2 rounded-full font-semibold transition-all duration-300 glow-effect" style={{background: 'linear-gradient(135deg, #7B3FF2 0%, #6329d6 100%)'}}>
              Launch App
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
