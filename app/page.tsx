'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Trophy, Calendar, MapPin, Users, ArrowRight, KeyRound, ShieldCheck, Flame, ExternalLink, BookOpen, FileText, Wand2 } from 'lucide-react';
import CastleSkyline from '@/components/CastleSkyline';
import { QuestCard, LightningDivider } from '@/components/ParchmentCard';
import { QUESTS_DATA, MOCK_PARTICIPANTS } from '@/lib/mockData';
import { useArenaStore } from '@/lib/store';
import { soundManager } from '@/lib/audio';

export default function HomePage() {
  const { isMounted, state, unlockSecretChamber } = useArenaStore();
  const [secretCode, setSecretCode] = useState('');
  const [codeSuccess, setCodeSuccess] = useState(false);
  const [codeError, setCodeError] = useState(false);

  const activeQuests = QUESTS_DATA.filter((q) => q.status === 'active').slice(0, 4);
  const topPodium = MOCK_PARTICIPANTS.slice(0, 3);

  const handleUnlockCode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = secretCode.trim().toUpperCase();
    if (clean === 'ALOHOMORA' || clean === 'SECRET2026' || clean === 'CHARUSAT') {
      soundManager.playLevelUp();
      unlockSecretChamber();
      setCodeSuccess(true);
      setCodeError(false);
    } else {
      soundManager.playErrorSound();
      setCodeError(true);
      setCodeSuccess(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Header with Castle Skyline & Tagline Banner */}
      <CastleSkyline />

      {/* Event Info Strip */}
      <div className="bg-navy-900/80 border-b border-gold-500/20 py-3 px-4 select-none">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-6 text-xs text-gold-300 font-heading">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-gold-400" />
            <span>30th September 2026</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-gold-400" />
            <span>CSPIT, CHARUSAT University</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-gold-400" />
            <span>First Year Wizards (Teams of 3)</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-400">
            <Flame className="w-4 h-4 text-flame-400" />
            <span>09:10 AM - 04:20 PM</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        {/* Arena Welcome Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 px-3.5 py-1 rounded-full text-xs font-heading text-gold-300">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Problem Statement 4: Git Club Challenge Arena</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold gold-heading tracking-tight">
            GIT CLUB CHALLENGE ARENA
          </h1>

          <p className="text-sm sm:text-base text-navy-300 leading-relaxed">
            Discover coding, web, design and git challenges, cast your spell solutions, earn House Points for your team, and climb the Hall of Wizards.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/challenges" className="btn-wizard text-xs uppercase tracking-wider py-3 px-6">
              <span>Browse Active Quests</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link href="/leaderboard" className="btn-secondary-wizard text-xs uppercase tracking-wider py-3 px-6">
              <span>View Hall of Wizards</span>
            </Link>
          </div>
        </div>

        {/* How It Works - 4 Step Visual Workflow */}
        <div className="py-4">
          <div className="text-center mb-8">
            <h2 className="text-xl font-heading font-bold gold-heading tracking-wide uppercase">How The Arena Works</h2>
            <p className="text-xs text-navy-400 mt-1">Four simple steps from novice spellcaster to legendary wizard</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Step 1 */}
            <div className="parchment-card p-5 relative flex flex-col justify-between group hover:border-gold-500/60 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-gold-400/80 bg-gold-500/10 px-2.5 py-0.5 rounded-full border border-gold-500/20">01</span>
                <div className="p-2.5 bg-navy-900 border border-gold-500/30 rounded-xl text-gold-400 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-gold-200 text-sm mb-1">1. Browse Quests</h3>
                <p className="text-xs text-navy-300 leading-relaxed">
                  Explore active, upcoming, and completed challenges across Coding, Web, Design, and Git.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="parchment-card p-5 relative flex flex-col justify-between group hover:border-gold-500/60 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-gold-400/80 bg-gold-500/10 px-2.5 py-0.5 rounded-full border border-gold-500/20">02</span>
                <div className="p-2.5 bg-navy-900 border border-gold-500/30 rounded-xl text-gold-400 group-hover:scale-110 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-gold-200 text-sm mb-1">2. Study Requirements</h3>
                <p className="text-xs text-navy-300 leading-relaxed">
                  Read full problem specs, inspect parchment code snippets, rules, and requirement checklists.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="parchment-card p-5 relative flex flex-col justify-between group hover:border-gold-500/60 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-gold-400/80 bg-gold-500/10 px-2.5 py-0.5 rounded-full border border-gold-500/20">03</span>
                <div className="p-2.5 bg-navy-900 border border-gold-500/30 rounded-xl text-gold-400 group-hover:scale-110 transition-transform">
                  <Wand2 className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-gold-200 text-sm mb-1">3. Cast & Submit</h3>
                <p className="text-xs text-navy-300 leading-relaxed">
                  Submit your GitHub repo or live solution URL for Sorting Hat automated verification.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="parchment-card p-5 relative flex flex-col justify-between group hover:border-gold-500/60 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-gold-400/80 bg-gold-500/10 px-2.5 py-0.5 rounded-full border border-gold-500/20">04</span>
                <div className="p-2.5 bg-navy-900 border border-gold-500/30 rounded-xl text-gold-400 group-hover:scale-110 transition-transform">
                  <Trophy className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-gold-200 text-sm mb-1">4. Climb Leaderboard</h3>
                <p className="text-xs text-navy-300 leading-relaxed">
                  Earn House Points, gain XP, unlock rare wizard badges, and rank on the Hall of Wizards.
                </p>
              </div>
            </div>
          </div>
        </div>

        <LightningDivider />

        {/* Featured Active Quests Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-heading font-bold gold-heading">Featured Active Quests</h2>
              <p className="text-xs text-navy-400">Pick a challenge to begin casting spellwork</p>
            </div>

            <Link href="/challenges" className="text-xs font-heading font-bold text-gold-400 hover:text-gold-300 flex items-center gap-1">
              <span>View All ({QUESTS_DATA.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                userStatus={isMounted ? state.submissions[quest.id]?.status : 'Not Started'}
              />
            ))}
          </div>
        </div>

        {/* Hall of Wizards Leaderboard Teaser */}
        <div className="parchment-card p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-heading text-gold-400 uppercase tracking-widest mb-1">
                <Trophy className="w-4 h-4" />
                Hall of Wizards Leaderboard
              </div>
              <h2 className="text-2xl font-heading font-extrabold gold-heading">Current Top Wizard Teams</h2>
              <p className="text-xs text-navy-400">Live rankings for first-year wizards competing at CSPIT CHARUSAT</p>
            </div>

            <Link href="/leaderboard" className="btn-wizard text-xs uppercase tracking-wider">
              <span>Full Hall of Wizards</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Top 3 Podium Teaser Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topPodium.map((participant) => (
              <div
                key={participant.id}
                className="bg-navy-900/80 border border-gold-500/30 rounded-2xl p-5 text-center relative shadow-gothic"
              >
                <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center font-heading font-extrabold text-sm mb-3 ${
                  participant.rank === 1 ? 'bg-gold-500 text-navy-950 shadow-torch' :
                  participant.rank === 2 ? 'bg-slate-300 text-navy-950' :
                  'bg-amber-700 text-navy-950'
                }`}>
                  #{participant.rank}
                </div>

                <h3 className="font-heading font-bold text-gold-200 text-base mb-1">{participant.name}</h3>
                <p className="text-xs text-navy-400 mb-3">{participant.team}</p>

                <div className="inline-block bg-gold-500/15 border border-gold-500/30 px-3 py-1 rounded-full text-xs font-bold text-gold-300">
                  {participant.points} House Points
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Secret Chamber Code Unlock Widget (Bonus Feature) */}
        <div className="parchment-card p-6 md:p-8 border-gold-500/50 bg-gradient-to-br from-navy-900 to-navy-950">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-heading text-gold-400 uppercase tracking-widest">
                <KeyRound className="w-4 h-4 text-gold-400" />
                <span>Secret Chambers Vault</span>
              </div>
              <h2 className="text-2xl font-heading font-bold gold-heading">
                Have an Enchanted Chamber Passcode?
              </h2>
              <p className="text-xs text-navy-300">
                Enter the secret spell code (e.g. <code className="text-gold-300 bg-navy-900 px-1.5 py-0.5 rounded font-mono">ALOHOMORA</code>) revealed in code snippets to unlock hidden challenges!
              </p>
            </div>

            <form onSubmit={handleUnlockCode} className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-3">
              <input
                type="text"
                value={secretCode}
                onChange={(e) => setSecretCode(e.target.value)}
                placeholder="Enter passcode..."
                className="w-full sm:w-60 bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs font-mono text-gold-200 focus:border-gold-400 focus:outline-none"
              />
              <button type="submit" className="btn-wizard w-full sm:w-auto text-xs uppercase tracking-wider shrink-0 py-2.5">
                Unlock Chamber
              </button>
            </form>
          </div>

          {codeSuccess && (
            <div className="mt-4 p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Passcode Accepted! Chamber Seeker badge & secret quest unlocked!</span>
            </div>
          )}

          {codeError && (
            <div className="mt-4 p-3 bg-crimson-950/60 border border-crimson-500/40 rounded-xl text-xs text-crimson-300">
              ⚠️ Invalid passcode. Try <code className="font-mono text-gold-300">ALOHOMORA</code> or <code className="font-mono text-gold-300">SECRET2026</code>!
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-gold-500/20 bg-navy-950 py-10 px-4 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-navy-400">
          <div>
            <span className="font-heading text-gold-300 font-bold block text-sm">GIT CLUB ARENA • CSPIT CHARUSAT</span>
            <span>Git Club Website Challenge Submission • Problem Statement 4</span>
          </div>

          <div className="flex items-center gap-4 text-gold-400 font-heading">
            <Link href="/challenges" className="hover:text-gold-300">Quests</Link>
            <Link href="/leaderboard" className="hover:text-gold-300">Hall of Wizards</Link>
            <Link href="/dashboard" className="hover:text-gold-300">My Progress</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
