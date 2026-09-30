'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Trophy, Flame, Shield, User, Mail, Save, LogOut, RotateCcw, CheckCircle2, Award, Github, ExternalLink, Edit3, ShieldAlert } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { QUESTS_DATA, ALL_BADGES } from '@/lib/mockData';
import { soundManager } from '@/lib/audio';
import AuthGate from '@/components/AuthGate';

export default function ProfilePage() {
  const router = useRouter();
  const { isMounted, state, level, updateProfileDetails, logout, resetDemoData } = useArenaStore();

  const [wizardName, setWizardName] = useState(state.wizardName);
  const [teamName, setTeamName] = useState(state.teamName);
  const [email, setEmail] = useState(state.email || 'wizard@gitclub.arena');
  const [house, setHouse] = useState(state.house);
  const [bio, setBio] = useState(state.bio || '');
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const completedSubmissions = isMounted ? Object.values(state.submissions).filter((s) => s.status === 'Completed') : [];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playSaveSound();
    updateProfileDetails({
      wizardName: wizardName.trim(),
      teamName: teamName.trim(),
      email: email.trim(),
      house,
      bio: bio.trim()
    });
    setSaveSuccess(true);
    setIsEditing(false);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleLogout = () => {
    soundManager.playAbandonSound();
    logout();
    router.push('/login');
  };

  const handleReset = () => {
    soundManager.playAbandonSound();
    resetDemoData();
    router.push('/');
  };

  return (
    <AuthGate
      title="Wizard Profile Gate"
      description="You must sign in to view and manage your wizard identity, submitted solutions, and earned badges."
    >
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 pb-32 select-none">
        {/* Profile Banner Card */}
        <div className="parchment-card p-6 md:p-8 border-gold-500/40 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <div className="w-20 h-20 rounded-2xl bg-gold-500/20 border-2 border-gold-400 text-gold-300 flex items-center justify-center font-heading font-extrabold text-3xl shadow-gothic shrink-0">
                {isMounted ? state.wizardName.charAt(0) : 'W'}
              </div>
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <h1 className="text-2xl sm:text-3xl font-heading font-extrabold gold-heading">
                    {isMounted ? state.wizardName : 'Wizard Apprentice'}
                  </h1>
                  <span className="bg-gold-500/20 border border-gold-500/40 px-3 py-0.5 rounded-full text-xs font-heading font-bold text-gold-300">
                    Lvl {level}
                  </span>
                  {state.role === 'admin' && (
                    <span className="bg-sky-500/20 border border-sky-500/40 px-3 py-0.5 rounded-full text-xs font-heading font-bold text-sky-300 flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> Admin
                    </span>
                  )}
                </div>
                <p className="text-xs text-navy-300 mb-2">
                  {isMounted ? state.email : 'wizard@gitclub.arena'} • {isMounted ? state.teamName : 'Gryffindor Coders'} • {isMounted ? state.house : 'Gryffindor'} Chamber
                </p>
                <p className="text-xs text-navy-200 max-w-lg leading-relaxed">
                  {isMounted && state.bio ? state.bio : 'Passionate developer solving algorithmic challenges, crafting interfaces, and mastering Git spells.'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsEditing(!isEditing)}
              className="btn-secondary-wizard text-xs uppercase tracking-wider py-2.5 px-4 flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="btn-secondary-wizard text-xs uppercase tracking-wider py-2.5 px-4 flex items-center gap-1.5 text-crimson-400 border-crimson-900/50 hover:bg-crimson-950"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {saveSuccess && (
          <div className="mt-4 p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Wizard profile updated successfully!</span>
          </div>
        )}
      </div>

      {/* Edit Profile Form Modal View */}
      {isEditing && (
        <div className="parchment-card p-6 md:p-8 border-gold-400 bg-navy-900/90 space-y-4">
          <h2 className="text-xl font-heading font-bold gold-heading flex items-center gap-2">
            <User className="w-5 h-5 text-gold-400" />
            Update Wizard Profile Credentials
          </h2>

          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="edit-name" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                Wizard Name
              </label>
              <input
                id="edit-name"
                type="text"
                value={wizardName}
                onChange={(e) => setWizardName(e.target.value)}
                required
                className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-email" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                Student Email
              </label>
              <input
                id="edit-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-team" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                House Team Name
              </label>
              <input
                id="edit-team"
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                required
                className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-house" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                House Chamber
              </label>
              <select
                id="edit-house"
                value={house}
                onChange={(e) => setHouse(e.target.value as any)}
                className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
              >
                <option value="Gryffindor">🦁 Gryffindor</option>
                <option value="Ravenclaw">🦅 Ravenclaw</option>
                <option value="Slytherin">🐍 Slytherin</option>
                <option value="Hufflepuff">🦡 Hufflepuff</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="edit-bio" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                Wizard Bio & Background
              </label>
              <textarea
                id="edit-bio"
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Brief summary about your coding skills"
                className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-2">
              <button
                type="submit"
                className="btn-wizard py-2.5 px-6 text-xs uppercase tracking-wider flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats Counter Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            House Points
          </span>
          <div className="text-2xl font-heading font-extrabold text-gold-300 mt-1 flex items-center justify-center gap-1">
            <Sparkles className="w-5 h-5 text-gold-400" />
            <span>{isMounted ? state.points : 350} HP</span>
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Wizard Level
          </span>
          <div className="text-2xl font-heading font-extrabold text-gold-200 mt-1">
            Lvl {level}
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Candle Streak
          </span>
          <div className="text-2xl font-heading font-extrabold text-amber-400 mt-1 flex items-center justify-center gap-1">
            <Flame className="w-5 h-5 text-flame-400" />
            <span>{isMounted ? state.streak : 3}d</span>
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Completed Quests
          </span>
          <div className="text-2xl font-heading font-extrabold text-emerald-400 mt-1">
            {completedSubmissions.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Solved Quests Solutions History */}
        <div className="lg:col-span-2 parchment-card p-6 border-gold-500/30 space-y-4">
          <h2 className="text-xl font-heading font-bold gold-heading flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            Completed Quests & Submitted Repositories
          </h2>

          {completedSubmissions.length > 0 ? (
            <div className="space-y-4">
              {completedSubmissions.map((sub) => {
                const q = QUESTS_DATA.find((item) => item.id === sub.questId);
                return (
                  <div key={sub.questId} className="bg-navy-900 border border-gold-500/20 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-bold text-gold-200 text-sm">
                        {q?.title || sub.questId}
                      </h3>
                      <span className="bg-gold-500/15 border border-gold-500/30 text-gold-300 font-bold px-2.5 py-0.5 rounded-full text-xs">
                        +{sub.pointsEarned} HP
                      </span>
                    </div>

                    {sub.githubUrl && (
                      <a href={sub.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-gold-400 hover:underline flex items-center gap-1.5 truncate">
                        <Github className="w-3.5 h-3.5 shrink-0" />
                        <span>{sub.githubUrl}</span>
                      </a>
                    )}

                    {sub.demoUrl && (
                      <a href={sub.demoUrl} target="_blank" rel="noreferrer" className="text-xs text-gold-400 hover:underline flex items-center gap-1.5 truncate">
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>{sub.demoUrl}</span>
                      </a>
                    )}

                    <div className="text-[10px] text-navy-400 flex items-center justify-between border-t border-gold-500/10 pt-2">
                      <span>Submitted: {sub.submittedAt}</span>
                      <span className="text-emerald-400 font-bold">Verified & Awarded</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-navy-400 text-xs">
              No completed quests yet. Visit the Quest Vault to cast your first spell!
            </div>
          )}
        </div>

        {/* Sidebar Badges & Account Actions */}
        <div className="space-y-6">
          <div className="parchment-card p-6 border-gold-500/30 space-y-4">
            <h2 className="text-lg font-heading font-bold gold-heading flex items-center gap-2">
              <Award className="w-5 h-5 text-gold-400" />
              Badges Earned
            </h2>

            <div className="space-y-3">
              {ALL_BADGES.map((badge) => {
                const isUnlocked = isMounted && state.unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-xl border flex items-center gap-3 ${
                      isUnlocked
                        ? 'bg-navy-900 border-gold-500/40 text-gold-200'
                        : 'bg-navy-950 border-navy-800 opacity-40'
                    }`}
                  >
                    <span className="text-2xl">{isUnlocked ? badge.icon : '🔒'}</span>
                    <div>
                      <h4 className="text-xs font-heading font-bold text-gold-300">{badge.title}</h4>
                      <p className="text-[10px] text-navy-400">{badge.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reset Demo Data Button */}
          <div className="parchment-card p-6 border-gold-500/30 space-y-3 text-center">
            <h3 className="text-xs font-heading font-bold text-gold-400 uppercase tracking-widest">
              Demo Administration
            </h3>
            <p className="text-[11px] text-navy-400">
              Reset all local storage state to clean defaults for recording or re-running the demo.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary-wizard w-full py-2.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 text-crimson-400 border-crimson-900/50 hover:bg-crimson-950"
            >
              <RotateCcw className="w-4 h-4" />
              Reset All Demo Data
            </button>
          </div>
        </div>
      </div>
    </div>
    </AuthGate>
  );
}
