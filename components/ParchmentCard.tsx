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
          <span className={`text-xs font-heading font-bold px-3 py-1 rounded-lg border ${categoryBadges[quest.category] || categoryBadges.Coding}`}>
            {quest.category}
          </span>

          <span className={`text-xs font-heading font-bold px-3 py-1 rounded-lg border ${difficultyBadges[quest.difficulty] || difficultyBadges.Adept}`}>
            {quest.difficulty} ({quest.difficultyLabel})
          </span>
        </div>

        {/* Quest Title */}
        <h3 className="text-xl font-heading font-extrabold text-gold-200 group-hover:text-gold-300 transition-colors mb-2 line-clamp-1">
          {quest.title}
        </h3>

        {/* Quest Description */}
        <p className="text-sm text-navy-200 line-clamp-2 mb-4 leading-relaxed font-body">
          {quest.description}
        </p>
      </div>

      <div>
        {/* Points & Deadline Row */}
        <div className="flex items-center justify-between border-t border-gold-500/20 pt-3.5 mb-4 text-sm">
          <div className="flex items-center gap-1.5 font-extrabold text-gold-300">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>{quest.points} House Points</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-navy-300 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>{isUpcoming ? quest.unlockDate : quest.deadline}</span>
          </div>
        </div>

        {/* Action Button & Status Chip */}
        <div className="flex items-center justify-between gap-2">
          {/* Status Chip */}
          <span className={`text-xs font-heading font-bold px-2.5 py-1 rounded-md ${
            userStatus === 'Completed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-sm' :
            userStatus === 'Submitted' ? 'bg-gold-950 text-gold-300 border border-gold-500/40 shadow-sm' :
            userStatus === 'In Progress' ? 'bg-moonlit-950 text-moonlit-300 border border-moonlit-500/40 shadow-sm' :
            'bg-navy-900 text-navy-300 border border-navy-800'
          }`}>
            {userStatus}
          </span>

          {/* Action Link */}
          {isUpcoming ? (
            <button
              disabled
              className="btn-secondary-wizard py-2 px-3.5 text-xs opacity-50 cursor-not-allowed flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              Locked
            </button>
          ) : (
            <Link
              href={`/challenges/${quest.id}`}
              className="btn-wizard py-2 px-3.5 text-xs flex items-center gap-1.5"
            >
              <span>{userStatus === 'Completed' ? 'View Solution' : 'Begin Quest'}</span>
              <ChevronRight className="w-4 h-4" />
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
