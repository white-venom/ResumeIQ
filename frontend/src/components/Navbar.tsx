"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-between items-center glass-aurora rounded-2xl px-8 py-4 pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl rotate-12 flex items-center justify-center font-display font-bold text-black text-sm shadow-lg">
            RIQ
          </div>
          <span className="font-display text-2xl font-bold tracking-tighter">
            RESUMEIQ
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-sans font-medium text-brand-secondary">
          <Link href="#" className="hover:text-white transition-colors">How it works</Link>
          <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="#" className="hover:text-white transition-colors">ATS Tips</Link>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-sm font-sans font-medium hover:text-white transition-colors text-brand-secondary">
            Sign In
          </button>
          <button className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-sans font-bold transition-all btn-glow tracking-wide">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
