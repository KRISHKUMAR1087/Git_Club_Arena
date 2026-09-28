'use client';

import React from 'react';
import ParticleEffect from './ParticleEffect';

export default function CastleSkyline() {
  return (
    <div className="relative w-full overflow-hidden bg-navy-950 py-12 md:py-16 border-b border-gold-500/20 select-none">
      {/* Soft Moonlit Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-moonlit-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Sparkles & Torch Embers */}
      <ParticleEffect type="fireflies" active={true} />

      {/* Moon SVG in top right */}
      <div className="absolute top-4 right-8 md:right-16 opacity-80 pointer-events-none">
        <svg className="w-16 h-16 md:w-24 md:h-24 text-gold-300 drop-shadow-[0_0_15px_rgba(243,210,122,0.4)]" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 10 A 40 40 0 1 0 90 50 A 35 35 0 1 1 50 10 Z" />
        </svg>
      </div>

      {/* Castle Silhouette & Hill Vector */}
      <div className="relative max-w-6xl mx-auto px-4 flex flex-col items-center justify-end text-center z-10">
        <div className="w-full h-32 md:h-44 relative flex items-end justify-center mb-4">
          <svg className="w-full h-full text-navy-900 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]" viewBox="0 0 1000 200" preserveAspectRatio="none" fill="currentColor">
            {/* Castle Towers & Battlements */}
            <path d="M0,200 L0,160 Q150,140 300,165 L320,130 L330,130 L330,120 L340,120 L340,130 L350,130 L350,110 L370,90 L390,110 L390,160 L420,160 L420,80 L430,80 L430,70 L440,70 L440,80 L450,80 L450,70 L460,70 L460,80 L470,80 L470,50 L485,30 L500,50 L500,160 L540,160 L540,100 L560,80 L580,100 L580,160 L620,160 L620,130 L630,130 L630,120 L640,120 L640,130 L650,130 L650,165 Q800,140 1000,170 L1000,200 Z" />
            {/* Soft Window Glows */}
            <circle cx="485" cy="70" r="4" fill="#f3d27a" className="animate-pulse" />
            <circle cx="370" cy="120" r="3" fill="#f3d27a" className="animate-pulse" />
            <circle cx="560" cy="115" r="3" fill="#f3d27a" className="animate-pulse" />
          </svg>
        </div>

        {/* Poster Tagline Scroll Banner */}
        <div className="inline-block relative bg-parchment-200/10 backdrop-blur-md border border-gold-500/40 px-6 py-3 rounded-2xl shadow-torch max-w-2xl">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-navy-900 border border-gold-500/50 px-3 py-0.5 rounded-full text-[10px] font-heading text-gold-300 tracking-widest uppercase">
            Official Event Quest Line
          </div>
          <p className="font-heading text-base md:text-xl text-gold-300 italic tracking-wide">
            &quot;Come and solve exciting code snippets to reveal where the secret chambers take you&quot;
          </p>
        </div>
      </div>

      {/* Bottom Mist Gradient Overlay */}
      <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-navy-950 to-transparent pointer-events-none" />
    </div>
  );
}
