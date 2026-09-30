'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Shield, User, Flame, Feather, LogIn, Search } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import MusicPlayer from './MusicPlayer';
import CommandPalette from './CommandPalette';

export default function Navbar() {
  const pathname = usePathname();
  const { isMounted, state, level } = useArenaStore();
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Global keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { href: '/', label: 'Arena', icon: Feather },
    { href: '/challenges', label: 'Quests', icon: Sparkles },
    { href: '/leaderboard', label: 'Hall of Wizards', icon: Trophy },
    { href: '/dashboard', label: 'My Progress', icon: Shield },
    { href: '/profile', label: 'Profile', icon: User },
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
              <span className="text-[10px] font-mono text-gold-400/80 block tracking-widest uppercase">
                CHALLENGE ARENA
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-navy-900/80 p-1.5 rounded-xl border border-gold-500/20">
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
                      : 'text-navy-200 hover:text-gold-300 hover:bg-navy-850'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {isMounted && state.role === 'admin' && (
              <Link
                href="/admin"
                className={`px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all flex items-center gap-1.5 ${
                  pathname.startsWith('/admin')
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-moonlit'
                    : 'text-sky-400 hover:text-sky-300 hover:bg-navy-850'
                }`}
              >
                <span>⚡ Admin</span>
              </Link>
            )}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2">
            {/* Command Palette Button */}
            <button
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:flex items-center gap-1.5 bg-navy-900/80 border border-gold-500/30 px-2.5 py-1.5 rounded-xl text-xs text-navy-200 hover:border-gold-400 hover:text-gold-200 transition-all font-heading"
              title="Open Command Palette (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-gold-400" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="bg-navy-950 border border-gold-500/20 text-[10px] font-mono text-gold-300 px-1 rounded">⌘K</kbd>
            </button>

            {/* User Profile / Login Pill */}
            {isMounted && state.isLoggedIn ? (
              <Link
                href="/profile"
                className="flex items-center gap-2 bg-navy-900 border border-gold-500/30 px-3 py-1.5 rounded-xl hover:border-gold-400 transition-all shadow-gothic cursor-pointer"
                title="View Wizard Profile & Account Settings"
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
              </Link>
            ) : (
              <Link
                href="/login"
                className="btn-wizard py-1.5 px-3 text-xs uppercase tracking-wider flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            )}

            {/* Audio Toggle */}
            <MusicPlayer />
          </div>
        </div>
      </header>

      {/* Ancient Tome Command Palette */}
      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
