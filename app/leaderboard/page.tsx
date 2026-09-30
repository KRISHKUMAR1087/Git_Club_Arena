'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Users, Sparkles, Flame, Shield, Crown, User, CheckCircle2 } from 'lucide-react';
import { MOCK_PARTICIPANTS, Participant } from '@/lib/mockData';
import { useArenaStore } from '@/lib/store';
import { LightningDivider } from '@/components/ParchmentCard';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import AuthGate from '@/components/AuthGate';

export default function LeaderboardPage() {
  const { isMounted, state } = useArenaStore();
  const [viewMode, setViewMode] = useState<'individual' | 'teams'>('individual');

  // Build combined participant list including current user dynamically
  const currentUserParticipant: Participant = {
    rank: 0,
    id: 'current-user-wizard',
    name: isMounted ? state.wizardName : 'Wizard Apprentice',
    team: isMounted ? state.teamName : 'Gryffindor Coders',
    house: isMounted ? state.house : 'Gryffindor',
    points: isMounted ? state.points : 350,
    questsSolved: isMounted ? Object.values(state.submissions).filter((s) => s.status === 'Completed').length : 1,
    streak: isMounted ? state.streak : 3,
    isCurrentUser: true,
  };

  // Merge and sort participants live by points
  let allParticipants = [currentUserParticipant, ...MOCK_PARTICIPANTS];

  // De-duplicate if mock list has same ID
  const uniqueMap = new Map<string, Participant>();
  allParticipants.forEach((p) => {
    if (!uniqueMap.has(p.name)) {
      uniqueMap.set(p.name, p);
    }
  });

  const sortedList = Array.from(uniqueMap.values())
    .sort((a, b) => b.points - a.points)
    .map((p, idx) => ({ ...p, rank: idx + 1 }));

  // Find user's current overall rank
  const userRankObj = sortedList.find((p) => p.isCurrentUser || p.name === state.wizardName);
  const currentUserRank = userRankObj?.rank || 1;

  // Group teams if team mode selected
  const teamMap = new Map<string, { team: string; house: string; points: number; questsSolved: number; membersCount: number }>();
  sortedList.forEach((p) => {
    const existing = teamMap.get(p.team) || { team: p.team, house: p.house, points: 0, questsSolved: 0, membersCount: 0 };
    teamMap.set(p.team, {
      team: p.team,
      house: p.house,
      points: existing.points + p.points,
      questsSolved: existing.questsSolved + p.questsSolved,
      membersCount: existing.membersCount + 1,
    });
  });

  const sortedTeams = Array.from(teamMap.values())
    .sort((a, b) => b.points - a.points)
    .map((t, idx) => ({ ...t, rank: idx + 1 }));

  const top3 = sortedList.slice(0, 3);

  return (
    <AuthGate
      title="Hall of Wizards Access"
      description="You must sign in to view the live rankings, compare House points, and climb the leaderboard."
    >
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 pb-32 select-none">
        <SkeletonLoader skeletonType="leaderboard">
        {/* Header Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 px-3.5 py-1 rounded-full text-xs font-heading font-bold text-gold-300">
            <Trophy className="w-3.5 h-3.5 text-gold-400" />
            <span>GIT CLUB ARENA • HALL OF WIZARDS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold gold-heading">
            HALL OF WIZARDS LEADERBOARD
          </h1>

          <p className="text-xs sm:text-sm text-navy-200">
            Live rankings for wizard teams competing for House Points and wizard glory in the Challenge Arena.
          </p>
        </div>

      {/* Individual / Teams View Toggle */}
      <div className="flex justify-center">
        <div className="bg-navy-900/80 p-1 rounded-2xl border border-gold-500/30 inline-flex shadow-gothic">
          <button
            type="button"
            onClick={() => setViewMode('individual')}
            className={`px-5 py-2 rounded-xl text-xs font-heading font-bold transition-all flex items-center gap-2 ${
              viewMode === 'individual'
                ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-torch'
                : 'text-navy-400 hover:text-gold-300'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Individual Wizards</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('teams')}
            className={`px-5 py-2 rounded-xl text-xs font-heading font-bold transition-all flex items-center gap-2 ${
              viewMode === 'teams'
                ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-torch'
                : 'text-navy-400 hover:text-gold-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>House Teams</span>
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      {viewMode === 'individual' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {/* #2 Rank Silver */}
          {top3[1] && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="parchment-card p-6 text-center border-slate-400/40 order-2 md:order-1 relative"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-slate-300 text-navy-950 font-heading font-extrabold text-lg flex items-center justify-center mb-3 shadow-gothic">
                #2
              </div>
              <h3 className="font-heading font-extrabold text-gold-200 text-lg">{top3[1].name}</h3>
              <p className="text-xs text-navy-400 mb-3">{top3[1].team}</p>
              <div className="inline-block bg-gold-500/15 border border-gold-500/30 px-3.5 py-1 rounded-full text-xs font-bold text-gold-300">
                {top3[1].points} House Points
              </div>
            </motion.div>
          )}

          {/* #1 Rank Gold (Trophy Hero) */}
          {top3[0] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="parchment-card p-8 text-center border-gold-400 shadow-torch order-1 md:order-2 bg-gradient-to-b from-navy-900 to-navy-950 relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-navy-950 px-3 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-widest flex items-center gap-1 shadow-torch">
                <Crown className="w-3 h-3" /> Grandmaster Wizard
              </div>
              <div className="w-16 h-16 mx-auto rounded-full bg-gold-400 text-navy-950 font-heading font-extrabold text-2xl flex items-center justify-center mb-4 shadow-torch border-2 border-gold-200">
                👑
              </div>
              <h3 className="font-heading font-extrabold text-gold-300 text-xl">{top3[0].name}</h3>
              <p className="text-xs text-navy-400 mb-4">{top3[0].team}</p>
              <div className="inline-block bg-gold-500/25 border border-gold-400 px-4 py-1.5 rounded-full text-sm font-extrabold text-gold-200 shadow-torch">
                {top3[0].points} House Points
              </div>
            </motion.div>
          )}

          {/* #3 Rank Bronze */}
          {top3[2] && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="parchment-card p-6 text-center border-amber-700/40 order-3 relative"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-700 text-navy-950 font-heading font-extrabold text-lg flex items-center justify-center mb-3 shadow-gothic">
                #3
              </div>
              <h3 className="font-heading font-extrabold text-gold-200 text-lg">{top3[2].name}</h3>
              <p className="text-xs text-navy-400 mb-3">{top3[2].team}</p>
              <div className="inline-block bg-gold-500/15 border border-gold-500/30 px-3.5 py-1 rounded-full text-xs font-bold text-gold-300">
                {top3[2].points} House Points
              </div>
            </motion.div>
          )}
        </div>
      )}

      <LightningDivider />

      {/* Main Ranking Table */}
      <div className="parchment-card overflow-hidden border-gold-500/30">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-navy-200">
            <thead className="bg-navy-900 border-b border-gold-500/20 font-heading text-gold-300 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4 text-center">Rank</th>
                <th className="py-3.5 px-4">{viewMode === 'individual' ? 'Wizard Name' : 'House Team Name'}</th>
                <th className="py-3.5 px-4">{viewMode === 'individual' ? 'House Team' : 'Chamber'}</th>
                <th className="py-3.5 px-4 text-center">House Points</th>
                <th className="py-3.5 px-4 text-center">Quests Solved</th>
                {viewMode === 'individual' && <th className="py-3.5 px-4 text-center">Streak</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/10">
              <AnimatePresence>
                {viewMode === 'individual'
                  ? sortedList.map((participant) => {
                      const isUser = participant.isCurrentUser || participant.name === state.wizardName;
                      return (
                        <motion.tr
                          key={participant.id}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`transition-colors ${
                            isUser
                              ? 'bg-gold-500/15 border-l-4 border-l-gold-400 text-gold-200 font-bold'
                              : 'hover:bg-navy-900/60'
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center">
                            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg font-heading font-extrabold text-xs ${
                              participant.rank === 1 ? 'bg-gold-500 text-navy-950 shadow-torch' :
                              participant.rank === 2 ? 'bg-slate-300 text-navy-950' :
                              participant.rank === 3 ? 'bg-amber-700 text-navy-950' :
                              'bg-navy-900 text-navy-300 border border-navy-800'
                            }`}>
                              {participant.rank}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-heading text-sm">{participant.name}</span>
                              {isUser && (
                                <span className="bg-gold-500/20 text-gold-300 border border-gold-400/40 text-[9px] font-heading font-bold px-2 py-0.5 rounded-full uppercase">
                                  YOU
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-navy-400">{participant.team}</td>
                          <td className="py-3.5 px-4 text-center font-heading font-bold text-gold-300 text-sm">
                            {participant.points} HP
                          </td>
                          <td className="py-3.5 px-4 text-center font-bold">{participant.questsSolved}</td>
                          <td className="py-3.5 px-4 text-center">
                            <span className="inline-flex items-center gap-1 text-amber-400 font-bold">
                              <Flame className="w-3.5 h-3.5 text-flame-400" />
                              {participant.streak}d
                            </span>
                          </td>
                        </motion.tr>
                      );
                    })
                  : sortedTeams.map((team) => (
                      <motion.tr
                        key={team.team}
                        layout
                        className="hover:bg-navy-900/60"
                      >
                        <td className="py-3.5 px-4 text-center">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg font-heading font-extrabold text-xs bg-navy-900 text-gold-300 border border-gold-500/20">
                            #{team.rank}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-heading font-bold text-gold-200 text-sm">{team.team}</td>
                        <td className="py-3.5 px-4 text-navy-400">{team.house} Chamber</td>
                        <td className="py-3.5 px-4 text-center font-heading font-bold text-gold-300 text-sm">
                          {team.points} HP
                        </td>
                        <td className="py-3.5 px-4 text-center font-bold">{team.questsSolved}</td>
                      </motion.tr>
                    ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Sticky Rank Indicator Bar */}
      <div className="md:hidden fixed bottom-16 inset-x-0 z-30 bg-gold-500/95 text-navy-950 px-4 py-2.5 shadow-torch border-t border-gold-300 flex items-center justify-between font-heading text-xs font-extrabold">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-navy-950" />
          <span>You are currently ranked #{currentUserRank}</span>
        </div>
        <div className="bg-navy-950 text-gold-300 px-2.5 py-0.5 rounded-full text-[11px]">
          {isMounted ? state.points : 350} HP
        </div>
      </div>
      </SkeletonLoader>
    </div>
    </AuthGate>
  );
}
