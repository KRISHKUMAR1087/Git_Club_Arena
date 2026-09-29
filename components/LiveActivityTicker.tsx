'use client';

import React, { useState, useEffect } from 'react';
import { Flame, Sparkles, Trophy, Award, Scroll } from 'lucide-react';

interface TickerItem {
  id: string;
  text: string;
  icon: React.ReactNode;
  time: string;
}

const TICKER_ITEMS: TickerItem[] = [
  { id: '1', text: 'Riya Patel completed Debug the Cauldron (+200 HP)', icon: <Flame className="w-3.5 h-3.5 text-flame-400" />, time: '2m ago' },
  { id: '2', text: 'Team Gryffindor Coderz claimed #1 on Hall of Wizards', icon: <Trophy className="w-3.5 h-3.5 text-gold-400" />, time: '5m ago' },
  { id: '3', text: 'Devansh Mehta unlocked Sorting Hat Seeker Badge', icon: <Award className="w-3.5 h-3.5 text-amber-400" />, time: '8m ago' },
  { id: '4', text: 'Ananya Verma cast spell solution for Responsive Guild Hall (+300 HP)', icon: <Scroll className="w-3.5 h-3.5 text-emerald-400" />, time: '12m ago' },
  { id: '5', text: 'Aarav Patel reached Wizard Level 5 (Archmage)', icon: <Sparkles className="w-3.5 h-3.5 text-gold-300" />, time: '15m ago' },
];

export default function LiveActivityTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const activeItem = TICKER_ITEMS[currentIndex];

  return (
    <div className="bg-navy-900/90 border-y border-gold-500/20 py-2 px-4 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs font-heading">
        {/* Label Badge */}
        <div className="flex items-center gap-1.5 text-gold-400 uppercase tracking-widest shrink-0 font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px]">LIVE ARENA FEED</span>
        </div>

        {/* Desktop Scrolling Marquee & Mobile Single Line Rotator */}
        <div className="flex-1 overflow-hidden group">
          <div className="hidden md:flex items-center gap-8 animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap">
            {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex items-center gap-2 text-gold-200">
                {item.icon}
                <span>{item.text}</span>
                <span className="text-[10px] font-mono text-navy-400">({item.time})</span>
              </div>
            ))}
          </div>

          {/* Mobile Single Rotating Line */}
          <div className="md:hidden flex items-center justify-center gap-2 text-gold-200 text-center truncate">
            {activeItem.icon}
            <span className="truncate">{activeItem.text}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
