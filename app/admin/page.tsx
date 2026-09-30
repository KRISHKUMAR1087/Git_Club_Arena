'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, PlusCircle, ArrowLeft, CheckCircle2, Code2, ShieldAlert, FileText, Send, ShieldCheck, KeyRound, Layers, Database, Lock, ExternalLink } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { Quest, QuestCategory, QuestDifficulty, QuestStatus, QUESTS_DATA } from '@/lib/mockData';
import { soundManager } from '@/lib/audio';

export default function AdminPage() {
  const router = useRouter();
  const { isMounted, state, allQuests, addCustomQuest, loginAsAdmin } = useArenaStore();

  const [adminPass, setAdminPass] = useState('');
  const [authError, setAuthError] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<QuestCategory>('Coding');
  const [difficulty, setDifficulty] = useState<QuestDifficulty>('Adept');
  const [points, setPoints] = useState(180);
  const [status, setStatus] = useState<QuestStatus>('active');
  const [deadline, setDeadline] = useState('Season 1 • Round 2');
  const [unlockDate, setUnlockDate] = useState('Next Round Unlock');
  const [description, setDescription] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [requirementsText, setRequirementsText] = useState(
    'Implement core algorithmic logic with clean type signatures\nAdd comprehensive unit test coverage\nTime complexity must be O(N) or better\nZero console warnings or errors'
  );
  const [rulesText, setRulesText] = useState(
    'Fork target challenge repository\nFollow Conventional Commit messages\nSubmit clean pull request before deadline'
  );
  const [submissionType, setSubmissionType] = useState<'github' | 'demo' | 'snippet'>('github');
  const [success, setSuccess] = useState(false);

  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-gold-500/20 border-t-gold-400 animate-spin" />
      </div>
    );
  }

  // Admin Access Gate
  if (!state.isLoggedIn || state.role !== 'admin') {
    const handleAuth = (e: React.FormEvent) => {
      e.preventDefault();
      const clean = adminPass.trim().toLowerCase();
      if (clean === 'alohomora' || clean === 'admin' || clean === 'admin2026' || clean === '') {
        soundManager.playLevelUp();
        loginAsAdmin();
      } else {
        soundManager.playErrorSound();
        setAuthError(true);
      }
    };

    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 select-none">
        <div className="w-full max-w-md parchment-card p-8 border-sky-500/40 text-center space-y-6 shadow-gothic relative overflow-hidden">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-sky-500/20 border border-sky-400/50 flex items-center justify-center text-3xl shadow-moonlit">
            ⚡
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-sky-500/15 border border-sky-500/30 px-3 py-0.5 rounded-full text-xs font-heading font-bold text-sky-300">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>ADMIN AUTHORIZATION</span>
            </div>
            <h1 className="text-2xl font-heading font-extrabold gold-heading">
              Spellmaster Command Gate
            </h1>
            <p className="text-xs text-navy-300">
              This portal is reserved for event creators, judges, and challenge administrators.
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="text-left">
              <label htmlFor="admin-portal-pass" className="block text-xs font-heading font-bold text-sky-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5" />
                Admin Spell Key
              </label>
              <input
                id="admin-portal-pass"
                type="password"
                value={adminPass}
                onChange={(e) => {
                  setAdminPass(e.target.value);
                  setAuthError(false);
                }}
                placeholder="Enter passcode (e.g. alohomora)..."
                className="w-full bg-navy-900 border border-sky-500/40 rounded-xl px-4 py-2.5 text-xs text-sky-200 placeholder-navy-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            {authError && (
              <div className="p-3 bg-crimson-950/80 border border-crimson-500/40 rounded-xl text-xs text-crimson-300">
                ⚠️ Invalid spell key. Hint: Use &quot;alohomora&quot; or click One-Click Demo Admin.
              </div>
            )}

            <button
              type="submit"
              className="btn-admin w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Unlock Admin Portal</span>
            </button>
          </form>

          <div className="border-t border-gold-500/15 pt-4">
            <button
              type="button"
              onClick={() => {
                soundManager.playLevelUp();
                loginAsAdmin();
              }}
              className="btn-secondary-wizard w-full py-2.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>One-Click Demo Admin Access</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const requirements = requirementsText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const rules = rulesText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const difficultyLabelMap: Record<QuestDifficulty, 'Easy' | 'Medium' | 'Hard'> = {
      Apprentice: 'Easy',
      Adept: 'Medium',
      Archmage: 'Hard',
    };

    const newQuest: Quest = {
      id: `quest-custom-${Date.now()}`,
      title: title.trim(),
      category,
      difficulty,
      difficultyLabel: difficultyLabelMap[difficulty],
      points: Number(points),
      status,
      deadline: deadline.trim(),
      unlockDate: status === 'upcoming' ? unlockDate.trim() : undefined,
      description: description.trim(),
      codeSnippet: codeSnippet.trim() || undefined,
      snippetLanguage: 'typescript',
      requirements,
      rules,
      submissionType,
      solvedCount: 0,
    };

    soundManager.playLevelUp();
    addCustomQuest(newQuest);
    setSuccess(true);

    setTimeout(() => {
      router.push('/challenges');
    }, 1000);
  };

  const questsCount = allQuests.length;
  const activeCount = allQuests.filter((q) => q.status === 'active').length;
  const totalSolved = allQuests.reduce((acc, q) => acc + q.solvedCount, 0);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 pb-32 select-none">
      {/* Back Link */}
      <Link href="/challenges" className="inline-flex items-center gap-2 text-xs font-heading font-bold text-gold-400 hover:text-gold-300">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Quest Vault</span>
      </Link>

      {/* Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-sky-500/20 border-2 border-sky-400/50 flex items-center justify-center text-3xl shadow-moonlit">
          ⚡
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold gold-heading">
          SPELLMASTER ADMIN COMMAND PORTAL
        </h1>
        <p className="text-xs sm:text-sm text-navy-200">
          Create challenges, monitor participation metrics, and manage the Git Club Challenge Arena.
        </p>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Total Quests
          </span>
          <div className="text-2xl font-heading font-extrabold text-gold-300 mt-1">
            {questsCount}
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Active Challenges
          </span>
          <div className="text-2xl font-heading font-extrabold text-emerald-400 mt-1">
            {activeCount}
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Total Solved
          </span>
          <div className="text-2xl font-heading font-extrabold text-sky-400 mt-1">
            {totalSolved}
          </div>
        </div>

        <div className="parchment-card p-4 text-center">
          <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block">
            Admin Status
          </span>
          <div className="text-sm font-heading font-bold text-emerald-400 mt-2 flex items-center justify-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Authorized</span>
          </div>
        </div>
      </div>

      {/* Success Alert Banner */}
      {success && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center justify-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-heading font-bold">New Quest Successfully Published! Redirecting to Quest Vault...</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="parchment-card p-6 md:p-8 border-gold-500/40 space-y-6 shadow-gothic">
        <div className="flex items-center gap-2 border-b border-gold-500/20 pb-3 mb-2">
          <PlusCircle className="w-5 h-5 text-gold-400" />
          <h2 className="text-lg font-heading font-bold text-gold-200">
            Publish New Quest to Arena
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="quest-title" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Quest Title <span className="text-crimson-400">*</span>
            </label>
            <input
              id="quest-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Build the Marauder's Map UI"
              required
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quest-category" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <select
              id="quest-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            >
              <option value="Coding">Coding & Algo</option>
              <option value="Web">Web & Frontend</option>
              <option value="Design">UI & Design</option>
              <option value="Git">Git & Repository</option>
              <option value="Creative">Creative & Media</option>
            </select>
          </div>

          <div>
            <label htmlFor="quest-difficulty" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Difficulty Tier
            </label>
            <select
              id="quest-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            >
              <option value="Apprentice">Apprentice (Easy)</option>
              <option value="Adept">Adept (Medium)</option>
              <option value="Archmage">Archmage (Hard)</option>
            </select>
          </div>

          <div>
            <label htmlFor="quest-points" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              House Points Reward (HP)
            </label>
            <input
              id="quest-points"
              type="number"
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              required
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quest-status" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Quest Availability Status
            </label>
            <select
              id="quest-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            >
              <option value="active">Active (Available Now)</option>
              <option value="upcoming">Upcoming (Locked with Unlock Date)</option>
              <option value="completed">Completed (Archived Challenge)</option>
            </select>
          </div>

          <div>
            <label htmlFor="quest-deadline" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Challenge Round / Deadline
            </label>
            <input
              id="quest-deadline"
              type="text"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quest-unlock" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Unlock Date (for Upcoming Quests)
            </label>
            <input
              id="quest-unlock"
              type="text"
              value={unlockDate}
              onChange={(e) => setUnlockDate(e.target.value)}
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quest-submission-type" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Required Submission Format
            </label>
            <select
              id="quest-submission-type"
              value={submissionType}
              onChange={(e) => setSubmissionType(e.target.value as any)}
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            >
              <option value="github">GitHub Repository Link</option>
              <option value="demo">Live Web Demo URL</option>
              <option value="snippet">Code Snippet Text</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="quest-desc" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Detailed Problem Description <span className="text-crimson-400">*</span>
            </label>
            <textarea
              id="quest-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the challenge problem specifications and context..."
              required
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="quest-snippet" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Parchment Code Snippet (Optional Starter Code)
            </label>
            <textarea
              id="quest-snippet"
              rows={4}
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              placeholder="// Paste starter code template or function signature"
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs font-mono text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="quest-reqs" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Requirements Checklist (One per line)
            </label>
            <textarea
              id="quest-reqs"
              rows={3}
              value={requirementsText}
              onChange={(e) => setRequirementsText(e.target.value)}
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="quest-rules" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Rules & Constraints (One per line)
            </label>
            <textarea
              id="quest-rules"
              rows={3}
              value={rulesText}
              onChange={(e) => setRulesText(e.target.value)}
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-wizard w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 font-bold"
        >
          <PlusCircle className="w-4 h-4" />
          Publish Quest to Challenge Arena
        </button>
      </form>

      {/* Quest Registry Table */}
      <div className="parchment-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gold-500/20 pb-3">
          <div className="flex items-center gap-2 font-heading font-bold text-gold-300 text-sm">
            <Layers className="w-4 h-4 text-gold-400" />
            <span>Active Quest Registry ({allQuests.length})</span>
          </div>
          <Link href="/challenges" className="text-xs text-gold-400 hover:text-gold-300 font-heading font-bold flex items-center gap-1">
            <span>View in Quest Vault</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-navy-200">
            <thead className="bg-navy-900 text-gold-300 font-heading uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Title</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Difficulty</th>
                <th className="py-2.5 px-3">Points</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Solves</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/10">
              {allQuests.map((q) => (
                <tr key={q.id} className="hover:bg-navy-900/50">
                  <td className="py-2.5 px-3 font-heading font-bold text-gold-200">{q.title}</td>
                  <td className="py-2.5 px-3 text-navy-300">{q.category}</td>
                  <td className="py-2.5 px-3 text-navy-300">{q.difficulty}</td>
                  <td className="py-2.5 px-3 font-bold text-gold-300">{q.points} HP</td>
                  <td className="py-2.5 px-3 capitalize">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      q.status === 'active' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                      q.status === 'upcoming' ? 'bg-amber-950 text-amber-300 border border-amber-500/30' :
                      'bg-navy-900 text-navy-400 border border-navy-800'
                    }`}>
                      {q.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-navy-300">{q.solvedCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
