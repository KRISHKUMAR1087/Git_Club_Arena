'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Shield, User, Flame, Feather } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import MusicPlayer from './MusicPlayer';
import GreatHallModal from './GreatHallModal';

export default function Navbar() {
  const pathname = usePathname();
  const { isMounted, state, level } = useArenaStore();
  const [showHallModal, setShowHallModal] = useState(false);

  const navLinks = [
    { href: '/', label: 'Arena', icon: Feather },
    { href: '/challenges', label: 'Quests', icon: Sparkles },
    { href: '/leaderboard', label: 'Hall of Wizards', icon: Trophy },
    { href: '/dashboard', label: 'My Progress', icon: Shield },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-navy-950/90 backdrop-blur-md border-b border-gold-500/20 shadow-gothic select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* Brand & Owl Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 p-0.5 shadow-torch group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-navy-950 rounded-[10px] flex items-center justify-center">
                <span className="text-xl" role="img" aria-label="Owl Post Motif">🦉</span>
              </div>
            </div>
            <div>
              <span className="font-heading font-extrabold text-base sm:text-lg text-gold-300 tracking-wider block leading-tight">
                GIT CLUB ARENA
              </span>
              <span className="text-[10px] font-mono text-navy-400 block tracking-widest uppercase text-gold-500/70">
                CSPIT CHARUSAT
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-navy-900/60 p-1.5 rounded-xl border border-gold-500/15">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-torch'
                      : 'text-ink-400 hover:text-gold-300 hover:bg-navy-850'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2">
            {/* User Stats Pill */}
            {isMounted && (
              <button
                type="button"
                onClick={() => setShowHallModal(true)}
                className="flex items-center gap-2 bg-navy-900 border border-gold-500/30 px-3 py-1.5 rounded-xl hover:border-gold-400 transition-all shadow-gothic cursor-pointer"
                title="Enter Great Hall (Edit Profile & Reset Demo Data)"
              >
                {/* Level Chip */}
                <div className="bg-gold-500/20 border border-gold-500/40 px-1.5 py-0.5 rounded text-[10px] font-heading font-bold text-gold-300">
                  Lvl {level}
                </div>

                {/* House Points */}
                <div className="flex items-center gap-1 text-xs font-bold text-gold-300">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span className="tabular-nums">{state.points} HP</span>
                </div>

                {/* Candle Streak */}
                <div className="hidden sm:flex items-center gap-1 text-xs font-bold text-amber-400 border-l border-gold-500/20 pl-2">
                  <Flame className="w-3.5 h-3.5 text-flame-400 animate-pulse" />
                  <span className="tabular-nums">{state.streak}d</span>
                </div>

                {/* Avatar Icon */}
                <div className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/40 flex items-center justify-center text-[10px] font-bold uppercase">
                  {state.wizardName.charAt(0)}
                </div>
              </button>
            )}

            {/* Audio Toggle */}
            <MusicPlayer />
          </div>
        </div>
      </header>

      {/* Great Hall Profile / Settings Modal */}
      {showHallModal && (
        <GreatHallModal isOpen={showHallModal} onClose={() => setShowHallModal(false)} />
      )}
    </>
  );
}
