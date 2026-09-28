'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Clock, Lock, CheckCircle2, Trophy, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Quest } from '@/lib/mockData';

interface QuestCardProps {
  quest: Quest;
  userStatus?: 'Not Started' | 'In Progress' | 'Submitted' | 'Completed';
}

export function QuestCard({ quest, userStatus = 'Not Started' }: QuestCardProps) {
  const isUpcoming = quest.status === 'upcoming';
  const isCompleted = userStatus === 'Completed' || quest.status === 'completed';

  const categoryBadges: Record<string, string> = {
    Coding: 'bg-moonlit-500/20 text-moonlit-400 border-moonlit-500/30',
    Web: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    Design: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    Git: 'bg-gold-500/20 text-gold-400 border-gold-500/30',
    Creative: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  };

  const difficultyBadges: Record<string, string> = {
    Apprentice: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    Adept: 'bg-gold-500/15 text-gold-300 border-gold-500/30',
    Archmage: 'bg-crimson-900/40 text-crimson-400 border-crimson-500/40',
  };

  return (
    <div
      className={`parchment-card p-5 sm:p-6 flex flex-col justify-between relative group ${
        isUpcoming ? 'opacity-70 border-navy-800' : ''
      }`}
    >
      {/* Completed Gold Seal Motif */}
      {isCompleted && (
        <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center font-bold text-lg shadow-torch border-2 border-gold-300 z-10" title="Quest Completed (Gold Seal)">
          🏅
        </div>
      )}

      <div>
        {/* Category & Difficulty Row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`text-[11px] font-heading font-bold px-2.5 py-0.5 rounded-md border ${categoryBadges[quest.category] || categoryBadges.Coding}`}>
            {quest.category}
          </span>

          <span className={`text-[11px] font-heading font-bold px-2.5 py-0.5 rounded-md border ${difficultyBadges[quest.difficulty] || difficultyBadges.Adept}`}>
            {quest.difficulty} ({quest.difficultyLabel})
          </span>
        </div>

        {/* Quest Title */}
        <h3 className="text-lg font-heading font-bold text-gold-200 group-hover:text-gold-300 transition-colors mb-2 line-clamp-1">
          {quest.title}
        </h3>

        {/* Quest Description */}
        <p className="text-xs text-navy-300 line-clamp-2 mb-4 leading-relaxed">
          {quest.description}
        </p>
      </div>

      <div>
        {/* Points & Deadline Row */}
        <div className="flex items-center justify-between border-t border-gold-500/15 pt-3 mb-4 text-xs">
          <div className="flex items-center gap-1 font-bold text-gold-300">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>{quest.points} House Points</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-navy-400">
            <Clock className="w-3.5 h-3.5" />
            <span>{isUpcoming ? quest.unlockDate : quest.deadline}</span>
          </div>
        </div>

        {/* Action Button & Status Chip */}
        <div className="flex items-center justify-between gap-2">
          {/* Status Chip */}
          <span className={`text-[10px] font-heading font-semibold px-2 py-0.5 rounded ${
            userStatus === 'Completed' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
            userStatus === 'Submitted' ? 'bg-gold-950 text-gold-300 border border-gold-500/30' :
            userStatus === 'In Progress' ? 'bg-moonlit-950 text-moonlit-400 border border-moonlit-500/30' :
            'bg-navy-900 text-navy-400 border border-navy-800'
          }`}>
            {userStatus}
          </span>

          {/* Action Link */}
          {isUpcoming ? (
            <button
              disabled
              className="btn-secondary-wizard py-1.5 px-3 text-[11px] opacity-50 cursor-not-allowed flex items-center gap-1"
            >
              <Lock className="w-3 h-3" />
              Locked
            </button>
          ) : (
            <Link
              href={`/challenges/${quest.id}`}
              className="btn-wizard py-1.5 px-3 text-[11px] flex items-center gap-1"
            >
              <span>{userStatus === 'Completed' ? 'View Details' : 'Open Quest'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export function LightningDivider() {
  return (
    <div className="relative w-full py-8 flex items-center justify-center select-none pointer-events-none">
      <div className="lightning-divider" />
      <div className="absolute bg-navy-950 px-4 text-gold-400 text-lg flex items-center gap-2 font-heading">
        ⚡ <span className="text-xs font-mono uppercase tracking-widest text-gold-500/80">GIT CLUB ARENA</span> ⚡
      </div>
    </div>
  );
}
