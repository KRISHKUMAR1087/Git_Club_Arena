'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Github, ExternalLink, Send, Trophy, ArrowRight } from 'lucide-react';
import { Quest } from '@/lib/mockData';
import { useArenaStore } from '@/lib/store';
import { soundManager } from '@/lib/audio';
import ParticleEffect from './ParticleEffect';
import LevelUpOverlay from './LevelUpOverlay';

interface SubmissionModalProps {
  quest: Quest;
  isOpen: boolean;
  onClose: () => void;
}

export default function SubmissionModal({ quest, isOpen, onClose }: SubmissionModalProps) {
  const { state, setQuestDraft, submitQuest } = useArenaStore();
  const existing = state.submissions[quest.id];

  const [githubUrl, setGithubUrl] = useState(existing?.githubUrl || '');
  const [demoUrl, setDemoUrl] = useState(existing?.demoUrl || '');
  const [notes, setNotes] = useState(existing?.notes || '');
  const [codeSnippet, setCodeSnippet] = useState(existing?.codeSnippet || quest.codeSnippet || '');

  const [isReviewing, setIsReviewing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [leveledUpLevel, setLeveledUpLevel] = useState<number | null>(null);

  if (!isOpen) return null;

  const validateUrls = () => {
    if (quest.submissionType === 'github' && !githubUrl.trim()) {
      setErrorMsg('A GitHub repository URL is required for this quest!');
      soundManager.playValidationErrorSound();
      return false;
    }
    if (githubUrl.trim() && !githubUrl.includes('github.com')) {
      setErrorMsg('Please enter a valid GitHub repository URL (e.g. https://github.com/user/repo)');
      soundManager.playValidationErrorSound();
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleSaveDraft = () => {
    soundManager.playSaveSound();
    setQuestDraft(quest.id, {
      githubUrl: githubUrl.trim(),
      demoUrl: demoUrl.trim(),
      notes: notes.trim(),
      codeSnippet: codeSnippet.trim()
    });
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateUrls()) return;

    setIsReviewing(true);
    soundManager.playClick();

    // Simulate 2.5s Sorting Hat automated review delay
    setTimeout(() => {
      setIsReviewing(false);
      const result = submitQuest(quest, {
        githubUrl: githubUrl.trim(),
        demoUrl: demoUrl.trim(),
        notes: notes.trim(),
        codeSnippet: codeSnippet.trim()
      });

      setEarnedPoints(result.pointsAwarded);
      soundManager.playQuestComplete();
      setIsSuccess(true);

      if (result.isLevelUp) {
        setLeveledUpLevel(Math.floor(result.newTotalPoints / 200) + 1);
      }
    }, 2500);
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy-950/85 backdrop-blur-md"
            onClick={() => !isReviewing && onClose()}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative z-10 w-full max-w-xl parchment-card p-6 md:p-8 border-gold-500/40 text-left shadow-gothic max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            {!isReviewing && (
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-xl text-ink-400 hover:text-gold-300 hover:bg-navy-800 transition-colors"
                aria-label="Close submission modal"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Sorting Hat Reviewing Loading State */}
            {isReviewing ? (
              <div className="py-12 text-center space-y-6">
                <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-gold-500/20 border-t-gold-400 animate-spin" />
                  <span className="text-4xl animate-bounce">🧙‍♂️</span>
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-bold gold-heading mb-2">
                    The Sorting Hat is reviewing...
                  </h3>
                  <p className="text-xs text-navy-400 max-w-sm mx-auto">
                    Analyzing code repository, verifying requirements checklist, and calculating House Points...
                  </p>
                </div>
              </div>
            ) : isSuccess ? (
              /* Success Screen */
              <div className="py-6 text-center space-y-6">
                <ParticleEffect type="confetti" active={true} />
                <div className="w-20 h-20 mx-auto rounded-3xl bg-gold-500/20 border border-gold-400/50 flex items-center justify-center text-4xl shadow-torch">
                  ✨
                </div>
                <div>
                  <div className="inline-block bg-gold-500/20 border border-gold-500/40 px-3 py-1 rounded-full text-xs font-heading font-bold text-gold-300 mb-2">
                    + {earnedPoints} House Points Awarded!
                  </div>
                  <h3 className="text-3xl font-heading font-extrabold gold-heading mb-2">
                    Spell Successfully Cast!
                  </h3>
                  <p className="text-xs text-navy-300 max-w-md mx-auto">
                    Your solution for <strong className="text-gold-300">&quot;{quest.title}&quot;</strong> has been recorded in the Wizarding Ledger.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    href="/leaderboard"
                    onClick={onClose}
                    className="btn-wizard w-full sm:w-auto text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <Trophy className="w-4 h-4" />
                    View Hall of Wizards
                  </Link>

                  <Link
                    href="/challenges"
                    onClick={onClose}
                    className="btn-secondary-wizard w-full sm:w-auto text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    Next Quest
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              /* Form Input View */
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-xl shadow-torch">
                    🪄
                  </div>
                  <div>
                    <h2 className="text-xl font-heading font-extrabold gold-heading">Cast Your Spell</h2>
                    <p className="text-xs text-navy-400">Submit solution for {quest.title}</p>
                  </div>
                </div>

                {errorMsg && (
                  <div className="mb-4 p-3 bg-crimson-900/40 border border-crimson-500/50 rounded-xl text-xs text-crimson-200">
                    ⚠️ {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* GitHub Repo URL */}
                  <div>
                    <label htmlFor="github-url-input" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Github className="w-3.5 h-3.5" />
                      GitHub Repository URL {quest.submissionType === 'github' && <span className="text-crimson-500">*</span>}
                    </label>
                    <input
                      id="github-url-input"
                      type="url"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/username/wizard-quest-solution"
                      className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
                    />
                  </div>

                  {/* Optional Live Demo URL */}
                  <div>
                    <label htmlFor="demo-url-input" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo URL (Optional)
                    </label>
                    <input
                      id="demo-url-input"
                      type="url"
                      value={demoUrl}
                      onChange={(e) => setDemoUrl(e.target.value)}
                      placeholder="https://my-quest-demo.vercel.app"
                      className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
                    />
                  </div>

                  {/* Code Snippet Box */}
                  <div>
                    <label htmlFor="code-snippet-input" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                      Code Snippet / Core Solution (Optional)
                    </label>
                    <textarea
                      id="code-snippet-input"
                      rows={4}
                      value={codeSnippet}
                      onChange={(e) => setCodeSnippet(e.target.value)}
                      placeholder="// Paste main code function or spell implementation"
                      className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs font-mono text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
                    />
                  </div>

                  {/* Notes Box */}
                  <div>
                    <label htmlFor="notes-input" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                      Scroll Remarks & Notes
                    </label>
                    <input
                      id="notes-input"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Brief note on trade-offs or algorithms used"
                      className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
                    />
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="btn-wizard w-full sm:w-auto flex-1 py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Cast Your Spell ({quest.points} HP)
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveDraft}
                      className="btn-secondary-wizard w-full sm:w-auto py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      Save Draft
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Level-Up Modal Overlay trigger */}
      {leveledUpLevel !== null && (
        <LevelUpOverlay level={leveledUpLevel} onClose={() => setLeveledUpLevel(null)} />
      )}
    </>
  );
}
