'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Shield, Feather } from 'lucide-react';

export default function MobileTabBar() {
  const pathname = usePathname();

  const tabs = [
    { href: '/', label: 'Arena', icon: Feather },
    { href: '/challenges', label: 'Quests', icon: Sparkles },
    { href: '/leaderboard', label: 'Hall of Wizards', icon: Trophy },
    { href: '/dashboard', label: 'My Progress', icon: Shield },
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-950/95 backdrop-blur-lg border-t border-gold-500/25 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href || (tab.href !== '/' && pathname.startsWith(tab.href));
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all min-h-[44px] min-w-[44px] ${
                isActive
                  ? 'text-gold-300 font-bold bg-gold-500/15 border border-gold-500/30'
                  : 'text-ink-400 hover:text-gold-300'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-gold-300' : 'text-ink-400'}`} />
              <span className="text-[10px] font-heading">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
