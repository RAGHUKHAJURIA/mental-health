'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
      {/* Logo */}
      <div className="flex items-center gap-2 z-50">
        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-bold">
          H+
        </div>
        <span className="font-semibold text-lg">/ Sales@healers.io</span>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        <Link href="#" className="hover:text-black transition-colors">Dashboard</Link>
        <Link href="#" className="hover:text-black transition-colors">Sessions</Link>
        <Link href="#" className="hover:text-black transition-colors">Chat Room</Link>
        <Link href="#" className="hover:text-black transition-colors">Therapists</Link>
      </div>

      {/* Desktop Actions */}
      <div className="hidden md:flex items-center gap-6">
        <button className="text-sm font-medium hover:text-gray-600 transition-colors">
          Log in
        </button>
        <button className="px-5 py-2.5 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 hover:scale-105 transition-all duration-300">
          Get it Now — It's Free
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden z-50 p-2"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <div className={`w-6 h-0.5 bg-black mb-1.5 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-black mb-1.5 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-black transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
      </button>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center gap-6 text-xl font-medium text-gray-800">
          <Link href="#" onClick={() => setIsMenuOpen(false)}>Product</Link>
          <Link href="#" onClick={() => setIsMenuOpen(false)}>Solutions</Link>
          <Link href="#" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
          <Link href="#" onClick={() => setIsMenuOpen(false)}>Developers</Link>
        </div>
        <div className="flex flex-col items-center gap-4 mt-4">
          <button className="text-lg font-medium">
            Log in
          </button>
          <button className="px-8 py-3 border border-gray-300 rounded-full text-lg font-medium bg-black text-white">
            Get it Now — It's Free
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
