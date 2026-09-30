'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Sparkles, CheckCircle2, ArrowLeft, ArrowRight, Code2, ShieldAlert, Send, Lock, Github, ExternalLink } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import SubmissionModal from '@/components/SubmissionModal';
import { soundManager } from '@/lib/audio';
import AuthGate from '@/components/AuthGate';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function QuestDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { isMounted, state, allQuests, setQuestDraft } = useArenaStore();
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);

  const questList = isMounted ? allQuests : [];
  const quest = questList.find((q) => q.id === id);

  if (isMounted && !quest) {
    notFound();
  }

  const activeQuest = quest || {
    id,
    title: 'The Sorting Hat Algorithm',
    category: 'Coding' as const,
    difficulty: 'Adept' as const,
    difficultyLabel: 'Medium' as const,
    points: 175,
    status: 'active' as const,
    deadline: 'Season 1 • Active Round',
    description: 'Write a function that takes a wizard student profile and deterministically assigns them to one of four House Chambers.',
    requirements: ['Implement house scoring formula', 'Return confidence percentage'],
    rules: ['TypeScript/JavaScript only'],
    submissionType: 'github' as const,
    solvedCount: 42,
  };

  const existingSubmission = isMounted ? state.submissions[activeQuest.id] : undefined;
  const userStatus = existingSubmission?.status || (activeQuest.status === 'completed' ? 'Completed' : 'Not Started');
  const isUpcoming = activeQuest.status === 'upcoming';

  const nextQuest = questList.find((q) => q.id !== activeQuest.id && q.status === 'active');

  const handlePrimaryAction = () => {
    soundManager.playClick();
    if (userStatus === 'Not Started') {
      setQuestDraft(activeQuest.id, { status: 'In Progress' });
    }
    setShowSubmissionModal(true);
  };

  return (
    <AuthGate
      title="Quest Chamber Access"
      description="You must sign in to view full challenge details, inspect code templates, and submit solutions."
    >
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 pb-24 select-none">
        {/* Back to Quests Navigation Link */}
        <Link href="/challenges" className="inline-flex items-center gap-2 text-xs font-heading font-bold text-gold-400 hover:text-gold-300 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Quest Vault</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Main Details, Code Scroll & Checklists */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Title Card */}
          <div className="parchment-card p-6 border-gold-500/40">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-heading font-bold px-3 py-1 rounded-md bg-gold-500/20 text-gold-300 border border-gold-500/30">
                {activeQuest.category}
              </span>
              <span className="text-xs font-heading font-bold px-3 py-1 rounded-md bg-navy-900 text-gold-400 border border-gold-500/20">
                {activeQuest.difficulty} ({activeQuest.difficultyLabel})
              </span>
              <span className={`text-xs font-heading font-bold px-3 py-1 rounded-md ${
                userStatus === 'Completed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                userStatus === 'In Progress' ? 'bg-moonlit-950 text-moonlit-300 border border-moonlit-500/30' :
                'bg-navy-900 text-navy-400 border border-navy-800'
              }`}>
                Status: {userStatus}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-heading font-extrabold gold-heading mb-4">
              {activeQuest.title}
            </h1>

            <p className="text-sm text-navy-200 leading-relaxed font-body">
              {activeQuest.description}
            </p>
          </div>

          {/* Parchment Code Snippet Scroll */}
          {activeQuest.codeSnippet && (
            <div className="parchment-card p-6 border-gold-500/40 bg-navy-950/90 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-gold-500/20 pb-3 mb-4">
                <div className="flex items-center gap-2 text-xs font-heading font-bold text-gold-300">
                  <Code2 className="w-4 h-4 text-gold-400" />
                  <span>Enchanted Parchment Code Scroll</span>
                </div>
                <span className="text-[10px] font-mono text-navy-400 uppercase">
                  {activeQuest.snippetLanguage || 'TypeScript'}
                </span>
              </div>

              <pre className="p-4 rounded-xl bg-navy-900/90 border border-gold-500/20 overflow-x-auto text-xs font-mono text-gold-200 leading-relaxed">
                <code>{activeQuest.codeSnippet}</code>
              </pre>
            </div>
          )}

          {/* Requirements Checklist */}
          <div className="parchment-card p-6 border-gold-500/30 space-y-4">
            <h2 className="text-xl font-heading font-bold gold-heading flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-gold-400" />
              Requirements Checklist
            </h2>

            <ul className="space-y-3">
              {activeQuest.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs text-navy-200">
                  <div className="w-5 h-5 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center shrink-0 mt-0.5 text-gold-300 font-bold text-[10px]">
                    {idx + 1}
                  </div>
                  <span className="leading-relaxed">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rules & Constraints */}
          <div className="parchment-card p-6 border-gold-500/30 space-y-4">
            <h2 className="text-xl font-heading font-bold gold-heading flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-gold-400" />
              Quest Rules & Spell Constraints
            </h2>

            <ul className="space-y-2.5">
              {activeQuest.rules.map((rule, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-xs text-navy-300">
                  <span className="text-gold-400 text-sm">⚡</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Sidebar: Quest Meta & Action Button */}
        <div className="space-y-6">
          <div className="parchment-card p-6 border-gold-500/40 space-y-6 sticky top-20">
            <div className="text-center border-b border-gold-500/20 pb-4">
              <span className="text-[10px] font-heading font-bold text-navy-400 uppercase tracking-widest block mb-1">
                House Points Reward
              </span>
              <div className="text-3xl font-heading font-extrabold gold-heading flex items-center justify-center gap-1.5">
                <Sparkles className="w-6 h-6 text-gold-400" />
                <span>{activeQuest.points} HP</span>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-navy-300">
              <div className="flex items-center justify-between">
                <span className="text-navy-400">Category</span>
                <span className="font-heading font-bold text-gold-200">{activeQuest.category}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-navy-400">Difficulty</span>
                <span className="font-heading font-bold text-gold-200">{activeQuest.difficulty}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-navy-400">Deadline</span>
                <span className="font-heading font-bold text-gold-200">{activeQuest.deadline}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-navy-400">Wizards Solved</span>
                <span className="font-heading font-bold text-gold-200">{activeQuest.solvedCount} Solved</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-navy-400">Submission Type</span>
                <span className="font-heading font-bold text-gold-200 capitalize">{activeQuest.submissionType}</span>
              </div>
            </div>

            {/* Existing Submission Info Pill */}
            {existingSubmission && (
              <div className="bg-navy-900 border border-gold-500/30 p-3 rounded-xl space-y-1 text-xs text-navy-300">
                <div className="font-heading font-bold text-gold-300 text-[11px] uppercase tracking-wider">
                  Your Current Solution
                </div>
                {existingSubmission.githubUrl && (
                  <a href={existingSubmission.githubUrl} target="_blank" rel="noreferrer" className="text-gold-400 hover:underline flex items-center gap-1 text-[11px] truncate">
                    <Github className="w-3 h-3" /> {existingSubmission.githubUrl}
                  </a>
                )}
                {existingSubmission.demoUrl && (
                  <a href={existingSubmission.demoUrl} target="_blank" rel="noreferrer" className="text-gold-400 hover:underline flex items-center gap-1 text-[11px] truncate">
                    <ExternalLink className="w-3 h-3" /> {existingSubmission.demoUrl}
                  </a>
                )}
                <div className="text-[10px] text-navy-400">Last updated: {existingSubmission.submittedAt}</div>
              </div>
            )}

            {/* Primary Action Button */}
            {isUpcoming ? (
              <button
                disabled
                className="btn-secondary-wizard w-full py-3 text-xs uppercase tracking-wider opacity-60 cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                Unlocks on {activeQuest.unlockDate}
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="btn-wizard w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {userStatus === 'Completed' ? 'View Solution / Submit Again' :
                 userStatus === 'In Progress' ? 'Cast Your Spell (Submit)' :
                 'Begin Quest & Submit'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Next Quest Suggestion */}
      {nextQuest && (
        <div className="parchment-card p-6 border-gold-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <span className="text-[10px] font-heading font-bold text-gold-400 uppercase tracking-widest">
              Recommended Next Quest
            </span>
            <h3 className="text-lg font-heading font-bold text-gold-200">{nextQuest.title}</h3>
            <p className="text-xs text-navy-400">{nextQuest.description}</p>
          </div>

          <Link
            href={`/challenges/${nextQuest.id}`}
            className="btn-wizard text-xs uppercase tracking-wider py-2.5 px-5 shrink-0 flex items-center gap-2"
          >
            <span>Proceed to Next Quest</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Submission Modal */}
      {showSubmissionModal && (
        <SubmissionModal
          quest={activeQuest}
          isOpen={showSubmissionModal}
          onClose={() => setShowSubmissionModal(false)}
        />
      )}
    </div>
    </AuthGate>
  );
}
