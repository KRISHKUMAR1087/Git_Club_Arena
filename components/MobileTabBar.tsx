'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Shield, Feather, User, ShieldAlert } from 'lucide-react';
import { useArenaStore } from '@/lib/store';

export default function MobileTabBar() {
  const pathname = usePathname();
  const { isMounted, state } = useArenaStore();

  const tabs = [
    { href: '/', label: 'Arena', icon: Feather },
    { href: '/challenges', label: 'Quests', icon: Sparkles },
    { href: '/leaderboard', label: 'Hall', icon: Trophy },
    { href: '/dashboard', label: 'Progress', icon: Shield },
    ...(isMounted && state.role === 'admin'
      ? [{ href: '/admin', label: 'Admin', icon: ShieldAlert }]
      : [{ href: '/profile', label: 'Profile', icon: User }]),
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-950/95 backdrop-blur-lg border-t border-gold-500/25 px-1 py-1 shadow-[0_-4px_20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href || (tab.href !== '/' && pathname.startsWith(tab.href));
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all min-h-[44px] min-w-[44px] ${
                isActive
                  ? 'text-gold-300 font-bold bg-gold-500/15 border border-gold-500/30'
                  : 'text-navy-400 hover:text-gold-300'
              }`}
            >
              <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-gold-300' : 'text-navy-400'}`} />
              <span className="text-[10px] font-heading">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
