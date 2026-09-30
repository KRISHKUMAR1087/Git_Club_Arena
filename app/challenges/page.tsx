'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Search, Filter, Lock, CheckCircle2, Flame, RefreshCw, PlusCircle, ShieldAlert } from 'lucide-react';
import { QuestCard } from '@/components/ParchmentCard';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import { useArenaStore } from '@/lib/store';
import AuthGate from '@/components/AuthGate';

export default function ChallengesPage() {
  const { isMounted, state, allQuests } = useArenaStore();
  const [activeTab, setActiveTab] = useState<'active' | 'upcoming' | 'completed' | 'all'>('active');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  const questsToDisplay = isMounted ? allQuests : [];

  const activeCount = questsToDisplay.filter((q) => q.status === 'active').length;
  const upcomingCount = questsToDisplay.filter((q) => q.status === 'upcoming').length;
  const completedCount = questsToDisplay.filter((q) => q.status === 'completed').length;

  const filteredQuests = questsToDisplay.filter((quest) => {
    // Tab filtering
    if (activeTab === 'active' && quest.status !== 'active') return false;
    if (activeTab === 'upcoming' && quest.status !== 'upcoming') return false;
    if (activeTab === 'completed' && quest.status !== 'completed') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = quest.title.toLowerCase().includes(q);
      const matchDesc = quest.description.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc) return false;
    }

    // Category filter
    if (categoryFilter !== 'all' && quest.category !== categoryFilter) return false;

    // Difficulty filter
    if (difficultyFilter !== 'all' && quest.difficulty !== difficultyFilter) return false;

    return true;
  });

  return (
    <AuthGate
      title="Quest Vault Access Gate"
      description="You must sign in as a Wizard Participant or Admin to explore challenges and cast spell submissions."
    >
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 pb-24 select-none">
        {/* Header Title & Admin Action */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 px-3.5 py-1 rounded-full text-xs font-heading font-bold text-gold-300">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>GIT CLUB ARENA • QUEST VAULT</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold gold-heading">
              WIZARD QUESTS & CHALLENGES
            </h1>
            <p className="text-xs sm:text-sm text-navy-200">
              Discover active coding tasks, resolve merge conflicts, craft responsive web pages, and cast spell solutions for House Points.
            </p>
          </div>

          {/* Admin Create Quest Action Button */}
          {state.role === 'admin' ? (
            <Link
              href="/admin"
              className="btn-admin py-2.5 px-4 text-xs uppercase tracking-wider shrink-0 flex items-center gap-2"
              title="Open Admin Portal to create custom detailed challenges"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Admin: Create Quest</span>
            </Link>
          ) : (
            <Link
              href="/admin"
              className="btn-secondary-wizard py-2.5 px-4 text-xs uppercase tracking-wider shrink-0 flex items-center gap-2"
              title="Open Admin Portal to create custom detailed challenges"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Admin Portal</span>
            </Link>
          )}
        </div>

        {/* Tabs Row (Active / Upcoming / Completed / All) */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-gold-500/20 pb-4">
        {[
          { key: 'active', label: 'Active Quests', count: activeCount, icon: Flame },
          { key: 'upcoming', label: 'Upcoming Quests', count: upcomingCount, icon: Lock },
          { key: 'completed', label: 'Completed Quests', count: completedCount, icon: CheckCircle2 },
          { key: 'all', label: 'All Vault Quests', count: questsToDisplay.length, icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-torch'
                  : 'bg-navy-900/60 text-navy-400 border border-navy-800 hover:text-gold-300 hover:bg-navy-850'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                isActive ? 'bg-gold-500/30 text-gold-200' : 'bg-navy-950 text-navy-400'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter & Search Bar */}
      <div className="parchment-card p-4 flex flex-col md:flex-row items-center gap-4 justify-between">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gold-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search quest by name or keyword..."
            className="w-full bg-navy-900 border border-gold-500/30 rounded-xl pl-9 pr-4 py-2 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
          />
        </div>

        {/* Category & Difficulty Select Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-gold-400 font-heading">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-navy-900 border border-gold-500/30 rounded-xl px-3 py-2 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
          >
            <option value="all">All Categories</option>
            <option value="Coding">Coding & Algo</option>
            <option value="Web">Web & Frontend</option>
            <option value="Design">UI & Design</option>
            <option value="Git">Git & Repository</option>
            <option value="Creative">Creative & Media</option>
          </select>

          <div className="flex items-center gap-1.5 text-xs text-gold-400 font-heading">
            <span>Difficulty:</span>
          </div>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="bg-navy-900 border border-gold-500/30 rounded-xl px-3 py-2 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
          >
            <option value="all">All Difficulties</option>
            <option value="Apprentice">Apprentice (Easy)</option>
            <option value="Adept">Adept (Medium)</option>
            <option value="Archmage">Archmage (Hard)</option>
          </select>

          {(searchQuery || categoryFilter !== 'all' || difficultyFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
                setDifficultyFilter('all');
              }}
              className="p-2 text-xs text-gold-400 hover:text-gold-300 underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Quest Grid or Empty State */}
      <SkeletonLoader skeletonType="quests">
        {filteredQuests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                userStatus={isMounted ? state.submissions[quest.id]?.status : 'Not Started'}
              />
            ))}
          </div>
        ) : (
          <div className="parchment-card p-12 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-3xl">
              📜
            </div>
            <h3 className="text-xl font-heading font-bold gold-heading">No Matching Quests Found</h3>
            <p className="text-xs text-navy-400">
              No challenges match your current search query or filter parameters. Try broadening your criteria or create a custom quest!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                  setDifficultyFilter('all');
                  setActiveTab('active');
                }}
                className="btn-wizard py-2 px-4 text-xs uppercase tracking-wider"
              >
                Clear Filters
              </button>
              <Link href="/admin" className="btn-secondary-wizard py-2 px-4 text-xs uppercase tracking-wider">
                Create New Quest
              </Link>
            </div>
          </div>
        )}
      </SkeletonLoader>
    </div>
    </AuthGate>
  );
}
