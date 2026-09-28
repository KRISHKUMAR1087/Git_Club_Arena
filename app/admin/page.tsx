'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, PlusCircle, ArrowLeft, CheckCircle2, Code2, ShieldAlert, FileText, Send } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { Quest, QuestCategory, QuestDifficulty, QuestStatus } from '@/lib/mockData';
import { soundManager } from '@/lib/audio';

export default function AdminPage() {
  const router = useRouter();
  const { addCustomQuest } = useArenaStore();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<QuestCategory>('Coding');
  const [difficulty, setDifficulty] = useState<QuestDifficulty>('Adept');
  const [points, setPoints] = useState(180);
  const [status, setStatus] = useState<QuestStatus>('active');
  const [deadline, setDeadline] = useState('Sept 30, 2026 • 04:20 PM');
  const [unlockDate, setUnlockDate] = useState('Sept 30, 2026 • 10:00 AM');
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

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 pb-32 select-none">
      {/* Back Link */}
      <Link href="/challenges" className="inline-flex items-center gap-2 text-xs font-heading font-bold text-gold-400 hover:text-gold-300">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Quest Vault</span>
      </Link>

      {/* Header */}
      <div className="text-center space-y-3">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-3xl shadow-gothic">
          ⚡
        </div>
        <h1 className="text-3xl font-heading font-extrabold gold-heading">
          SPELLMASTER QUEST CREATOR
        </h1>
        <p className="text-xs text-navy-300">
          Admin & Event Organizer Portal to publish new detailed challenges to the Git Club Arena
        </p>
      </div>

      {/* Success Alert Banner */}
      {success && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center justify-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-heading font-bold">New Quest Successfully Published! Redirecting to Quest Vault...</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="parchment-card p-6 md:p-8 border-gold-500/40 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="quest-title" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Quest Title <span className="text-crimson-500">*</span>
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
              Event Deadline String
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
              Detailed Problem Description <span className="text-crimson-500">*</span>
            </label>
            <textarea
              id="quest-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the challenge problem statement and context..."
              required
              className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="quest-snippet" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
              Parchment Code Snippet (Optional)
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
          className="btn-wizard w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          Publish Quest to Challenge Arena
        </button>
      </form>
    </div>
  );
}
