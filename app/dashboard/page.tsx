'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Flame, Shield, Award, CheckCircle2, ArrowRight, Activity, Zap } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { QUESTS_DATA, ALL_BADGES } from '@/lib/mockData';
import StatRadarChart from '@/components/StatRadarChart';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import AuthGate from '@/components/AuthGate';

export default function DashboardPage() {
  const { isMounted, state, level, levelProgress } = useArenaStore();

  const submissionsArray = isMounted ? Object.values(state.submissions) : [];
  const completedCount = submissionsArray.filter((s) => s.status === 'Completed').length;
  const inProgressCount = submissionsArray.filter((s) => s.status === 'In Progress').length;
  const notStartedCount = Math.max(0, QUESTS_DATA.length - completedCount - inProgressCount);

  // Derive category radar stats from completed submissions
  const stats = {
    strength: (completedCount * 12) + 15, // Coding
    intellect: (completedCount * 18) + 20, // Algorithms & Web
    vitality: (state.streak * 10) + 12, // Candle Streak vitality
    charisma: (state.points > 400 ? 25 : 15), // House Team representation
    dexterity: (inProgressCount * 15) + 18, // Crafting & Design
  };

  // Find optimal "What Next?" recommendation
  const uncompletedActive = QUESTS_DATA.find(
    (q) => q.status === 'active' && state.submissions[q.id]?.status !== 'Completed'
  );
  const whatNextQuest = uncompletedActive || QUESTS_DATA[0];

  return (
    <AuthGate
      title="Wizard Progress Dashboard"
      description="You must sign in to view your real-time level progress, category skill radar, and unlocked badges."
    >
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 pb-32 select-none">
        <SkeletonLoader skeletonType="dashboard">
        {/* Header Profile Summary Card */}
        <div className="parchment-card p-6 md:p-8 border-gold-500/40 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-16 h-16 rounded-2xl bg-gold-500/20 border-2 border-gold-400 text-gold-300 flex items-center justify-center font-heading font-extrabold text-2xl shadow-torch">
                {isMounted ? state.wizardName.charAt(0) : 'W'}
              </div>
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                  <h1 className="text-2xl sm:text-3xl font-heading font-extrabold gold-heading">
                    {isMounted ? state.wizardName : 'Wizard Apprentice'}
                  </h1>
                  <span className="bg-gold-500/20 border border-gold-500/40 px-2.5 py-0.5 rounded-full text-xs font-heading font-bold text-gold-300">
                    Lvl {level}
                  </span>
                </div>
                <p className="text-xs text-navy-300">
                  {isMounted ? state.teamName : 'Gryffindor Coders'} • {isMounted ? state.house : 'Gryffindor'} Chamber
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
            {/* Candle Streak Pill */}
            <div className="bg-navy-900 border border-gold-500/30 px-4 py-2 rounded-xl text-center">
              <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
                Candle Streak
              </span>
              <div className="flex items-center justify-center gap-1 text-base font-extrabold text-amber-400">
                <Flame className="w-4 h-4 text-flame-400 animate-pulse" />
                <span>{isMounted ? state.streak : 3} Days</span>
              </div>
            </div>

            {/* Total House Points Pill */}
            <div className="bg-navy-900 border border-gold-500/30 px-4 py-2 rounded-xl text-center">
              <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
                House Points
              </span>
              <div className="flex items-center justify-center gap-1 text-base font-extrabold text-gold-300">
                <Sparkles className="w-4 h-4 text-gold-400" />
                <span>{isMounted ? state.points : 350} HP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Level & XP Progress Bar */}
        <div className="mt-6 pt-6 border-t border-gold-500/15 space-y-2">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-gold-300 font-bold">Wizard Ascension Progress</span>
            <span className="text-navy-400 tabular-nums">
              {(isMounted ? state.points : 350) % 200} / 200 XP to Level {level + 1}
            </span>
          </div>

          <div className="w-full h-3 bg-navy-900 rounded-full border border-gold-500/30 overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-gold-500 to-gold-300 rounded-full transition-all duration-500 shadow-torch"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats Counter Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Completed
          </span>
          <div className="text-2xl font-heading font-extrabold text-emerald-400 mt-1">
            {completedCount}
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            In Progress
          </span>
          <div className="text-2xl font-heading font-extrabold text-moonlit-400 mt-1">
            {inProgressCount}
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Not Started
          </span>
          <div className="text-2xl font-heading font-extrabold text-navy-300 mt-1">
            {notStartedCount}
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Badges Earned
          </span>
          <div className="text-2xl font-heading font-extrabold text-gold-300 mt-1">
            {isMounted ? state.unlockedBadges.length : 2} / {ALL_BADGES.length}
          </div>
        </div>
      </div>

      {/* Prominent "What Next?" Recommendation Card */}
      {whatNextQuest && (
        <div className="parchment-card p-6 border-gold-500/50 bg-gradient-to-r from-navy-900 via-navy-950 to-navy-900 shadow-torch">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-left">
              <div className="inline-flex items-center gap-1.5 bg-gold-500/20 border border-gold-500/40 px-3 py-0.5 rounded-full text-[11px] font-heading font-bold text-gold-300">
                <Zap className="w-3.5 h-3.5 text-gold-400" />
                <span>RECOMMENDED NEXT ACTION</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-heading font-extrabold gold-heading">
                Take on &quot;{whatNextQuest.title}&quot;
              </h2>
              <p className="text-xs text-navy-300 max-w-xl">
                {whatNextQuest.description} Complete this quest to claim <strong className="text-gold-300">{whatNextQuest.points} House Points</strong> and climb the leaderboard!
              </p>
            </div>

            <Link
              href={`/challenges/${whatNextQuest.id}`}
              className="btn-wizard py-3 px-6 text-xs uppercase tracking-wider shrink-0 flex items-center gap-2"
            >
              <span>Begin Quest Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Skill Radar Chart */}
        <div className="parchment-card p-6 border-gold-500/30 flex flex-col items-center text-center space-y-4">
          <h2 className="text-lg font-heading font-bold gold-heading flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold-400" />
            Wizard Category Radar
          </h2>
          <p className="text-xs text-navy-400">Attribute points earned across coding & web disciplines</p>

          <StatRadarChart stats={stats} size={250} />
        </div>

        {/* Right 2 Columns: Badges Grid & Activity History */}
        <div className="lg:col-span-2 space-y-8">
          {/* Badges System */}
          <div className="parchment-card p-6 border-gold-500/30 space-y-4">
            <h2 className="text-lg font-heading font-bold gold-heading flex items-center gap-2">
              <Award className="w-5 h-5 text-gold-400" />
              Wizard Badge Vault
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ALL_BADGES.map((badge) => {
                const isUnlocked = isMounted && state.unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                      isUnlocked
                        ? 'bg-navy-900/90 border-gold-500/40 shadow-torch'
                        : 'bg-navy-950/60 border-navy-800 opacity-50'
                    }`}
                  >
                    <div className="text-3xl shrink-0">
                      {isUnlocked ? badge.icon : '🔒'}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-xs font-heading font-bold ${isUnlocked ? 'text-gold-300' : 'text-navy-400'}`}>
                          {badge.title}
                        </h4>
                        <span className="text-[9px] font-heading px-1.5 py-0.5 rounded bg-navy-950 border border-gold-500/20 text-gold-400">
                          {badge.rarity}
                        </span>
                      </div>
                      <p className="text-[11px] text-navy-400 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity Log */}
          <div className="parchment-card p-6 border-gold-500/30 space-y-4">
            <h2 className="text-lg font-heading font-bold gold-heading flex items-center gap-2">
              <Activity className="w-5 h-5 text-gold-400" />
              Recent Quest History
            </h2>

            <div className="space-y-3">
              {(isMounted ? state.activityLog : []).map((log) => (
                <div
                  key={log.id}
                  className="bg-navy-900 border border-gold-500/20 p-3.5 rounded-xl flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <span className="font-heading font-bold text-gold-200 block">{log.title}</span>
                      <span className="text-[10px] text-navy-400">{log.timestamp}</span>
                    </div>
                  </div>

                  <span className="font-heading font-bold text-gold-300 bg-gold-500/15 border border-gold-500/30 px-2.5 py-1 rounded-full">
                    +{log.points} HP
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </SkeletonLoader>
    </div>
    </AuthGate>
  );
}
