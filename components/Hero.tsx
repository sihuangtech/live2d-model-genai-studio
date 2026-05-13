'use client';

import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gray-900 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-accent-500">
            Live2D Model Generator
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Create professional-grade VTuber assets in seconds. 
            Generates standardized character sheets, texture atlases, and face parts ready for rigging.
          </p>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
         <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 100 L50 0 L100 100" fill="url(#grad)" />
           <defs>
             <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
               <stop offset="0%" style={{stopColor: '#0ea5e9', stopOpacity: 1}} />
               <stop offset="100%" style={{stopColor: '#f43f5e', stopOpacity: 1}} />
             </linearGradient>
           </defs>
         </svg>
      </div>
    </div>
  );
};