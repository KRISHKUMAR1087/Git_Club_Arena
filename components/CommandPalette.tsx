'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Scroll, Trophy, LayoutDashboard, User, ShieldAlert, Sparkles, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { QUESTS_DATA } from '@/lib/mockData';

interface NavItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  icon: React.ReactNode;
  category: 'Navigation' | 'Quests';
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Build items list based on query
  const staticNav: NavItem[] = [
    { id: 'nav-quests', title: 'Quest Vault', subtitle: 'Explore active, upcoming & completed challenges', url: '/challenges', icon: <Scroll className="w-4 h-4 text-gold-400" />, category: 'Navigation' },
    { id: 'nav-leaderboard', title: 'Hall of Wizards', subtitle: 'Live team & individual leaderboard rankings', url: '/leaderboard', icon: <Trophy className="w-4 h-4 text-gold-400" />, category: 'Navigation' },
    { id: 'nav-dashboard', title: 'Wizard Dashboard', subtitle: 'Your XP, stats radar, and badge vault', url: '/dashboard', icon: <LayoutDashboard className="w-4 h-4 text-gold-400" />, category: 'Navigation' },
    { id: 'nav-profile', title: 'Wizard Profile', subtitle: 'Edit wizard credentials & solution links', url: '/profile', icon: <User className="w-4 h-4 text-gold-400" />, category: 'Navigation' },
    { id: 'nav-admin', title: 'Spellmaster Creator', subtitle: 'Publish custom challenges as admin', url: '/admin', icon: <ShieldAlert className="w-4 h-4 text-gold-400" />, category: 'Navigation' },
  ];

  const questNav: NavItem[] = QUESTS_DATA.map((q) => ({
    id: `quest-${q.id}`,
    title: q.title,
    subtitle: `${q.category} • ${q.difficulty} • ${q.points} House Points`,
    url: `/challenges/${q.id}`,
    icon: <Sparkles className="w-4 h-4 text-amber-400" />,
    category: 'Quests',
  }));

  const filteredItems = [...staticNav, ...questNav].filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q);
  });

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Execute selected item navigation
  const handleSelect = useCallback((item: NavItem) => {
    onClose();
    router.push(item.url);
  }, [onClose, router]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredItems.length > 0 ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          handleSelect(filteredItems[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose, handleSelect]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-navy-950/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 select-none animate-fadeIn">
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Spellbook Tome Modal */}
      <div className="relative w-full max-w-2xl bg-navy-900 border-2 border-gold-500/60 rounded-2xl shadow-gothic overflow-hidden z-10 flex flex-col max-h-[80vh]">
        {/* Search Header Bar */}
        <div className="p-4 border-b border-gold-500/30 bg-navy-950/90 flex items-center gap-3">
          <Search className="w-5 h-5 text-gold-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search spells, quests, and rooms... (e.g. Debug, Leaderboard)"
            className="w-full bg-transparent text-gold-100 placeholder-navy-400 font-heading text-sm sm:text-base focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-navy-400 hover:text-gold-300 hover:bg-navy-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-3 space-y-1 flex-1 max-h-[400px] scrollbar-thin">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-gold-500/20 border border-gold-500/40 text-gold-200'
                      : 'hover:bg-navy-800/60 text-navy-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg border ${isSelected ? 'bg-navy-950 border-gold-400 text-gold-300' : 'bg-navy-900 border-gold-500/20 text-gold-400'}`}>
                      {item.icon}
                    </div>
                    <div className="truncate">
                      <div className="font-heading font-bold text-sm text-gold-200 truncate flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="text-[10px] font-mono font-normal uppercase tracking-wider text-gold-400/70 bg-navy-950/60 px-2 py-0.5 rounded border border-gold-500/20">
                          {item.category}
                        </span>
                      </div>
                      <div className="text-xs text-navy-400 truncate mt-0.5">{item.subtitle}</div>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="flex items-center gap-1 text-xs text-gold-300 font-mono shrink-0 pl-2">
                      <span>Jump</span>
                      <CornerDownLeft className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-navy-400 space-y-2">
              <div className="text-2xl">📜</div>
              <div>No matching spells or quests found.</div>
            </div>
          )}
        </div>

        {/* Footer Shortcut Legend */}
        <div className="p-3 border-t border-gold-500/20 bg-navy-950/80 flex items-center justify-between text-[11px] font-mono text-navy-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="bg-navy-800 border border-navy-700 px-1.5 py-0.5 rounded text-gold-300">↑</kbd>
              <kbd className="bg-navy-800 border border-navy-700 px-1.5 py-0.5 rounded text-gold-300">↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="bg-navy-800 border border-navy-700 px-1.5 py-0.5 rounded text-gold-300">↵</kbd> Select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="bg-navy-800 border border-navy-700 px-1.5 py-0.5 rounded text-gold-300">Esc</kbd> Close
            </span>
          </div>

          <span className="hidden sm:inline text-gold-400/80 font-heading">
            Tome of Spells • Git Club Arena
          </span>
        </div>
      </div>
    </div>
  );
}
