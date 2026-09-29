'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, KeyRound, User, Mail, ArrowRight, LogIn, CheckCircle2 } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { soundManager } from '@/lib/audio';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useArenaStore();

  const [mode, setMode] = useState<'quiz' | 'login'>('quiz');
  const [email, setEmail] = useState('krish.kumar@charusat.edu.in');
  const [wizardName, setWizardName] = useState('Krish Kumar');
  const [teamName, setTeamName] = useState('CSPIT Gryffindor Coderz');
  const [house, setHouse] = useState<'Gryffindor' | 'Ravenclaw' | 'Slytherin' | 'Hufflepuff'>('Gryffindor');
  const [password, setPassword] = useState('••••••••••••');
  const [successMsg, setSuccessMsg] = useState('');

  // Sorting Hat Quiz state
  const [quizStep, setQuizStep] = useState(0);

  const quizQuestions = [
    {
      title: 'Question 1: Pick your primary weapon of magic',
      options: [
        { label: '💻 VS Code & Terminal', house: 'Gryffindor' },
        { label: '🎨 Figma & Canvas Vectors', house: 'Ravenclaw' },
        { label: '🌐 Web APIs & Node Spells', house: 'Slytherin' },
        { label: '🐙 Git Branching & PR Commits', house: 'Hufflepuff' },
      ],
    },
    {
      title: 'Question 2: What is your ideal hackathon battle tactic?',
      options: [
        { label: '⚡ Speed-solving algorithms & logic puzzles', house: 'Gryffindor' },
        { label: '🖌️ Crafting pixel-perfect UI & silky animations', house: 'Ravenclaw' },
        { label: '🚀 Deploying scalable web applications', house: 'Slytherin' },
        { label: '🛡️ Clean code commits & resolving merge conflicts', house: 'Hufflepuff' },
      ],
    },
    {
      title: 'Question 3: Where do you seek your wizard glory?',
      options: [
        { label: '🔥 Dominating the Algorithmic Leaderboard', house: 'Gryffindor' },
        { label: '✨ Winning the Visual Quality & UX trophy', house: 'Ravenclaw' },
        { label: '🔮 Building complete, deployed products', house: 'Slytherin' },
        { label: '🌿 Teamwork, cooperation & code reviews', house: 'Hufflepuff' },
      ],
    },
  ];

  const handleOptionSelect = (selectedHouse: 'Gryffindor' | 'Ravenclaw' | 'Slytherin' | 'Hufflepuff') => {
    soundManager.playSuccessSound();
    setHouse(selectedHouse);

    if (quizStep < quizQuestions.length - 1) {
      setQuizStep((prev) => prev + 1);
    } else {
      setSuccessMsg(`The Sorting Hat has sorted you into House ${selectedHouse}!`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playLevelUp();
    login(wizardName, email, teamName, house);
    setSuccessMsg('Successfully authenticated! Entering the Great Hall...');
    setTimeout(() => {
      router.push('/profile');
    }, 800);
  };

  const handleDemoSignIn = () => {
    soundManager.playLevelUp();
    login('Aarav Patel', 'aarav.patel@charusat.edu.in', 'CSPIT Gryffindor Coderz', 'Gryffindor');
    setSuccessMsg('Signed in as Demo Wizard Aarav Patel!');
    setTimeout(() => {
      router.push('/profile');
    }, 800);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-lg mx-auto flex flex-col justify-center select-none">
      {/* Header Badge */}
      <div className="text-center space-y-3 mb-8">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-3xl shadow-gothic">
          🎩
        </div>
        <h1 className="text-3xl font-heading font-extrabold gold-heading">
          {mode === 'quiz' ? 'Sorting Hat Onboarding' : 'Great Hall Sign In'}
        </h1>
        <p className="text-xs text-navy-300">
          Discover your House allegiance, set your credentials & enter the Arena
        </p>
      </div>

      {/* Login / Quiz Card */}
      <div className="parchment-card p-6 sm:p-8 border-gold-500/40 space-y-6">
        {/* Mode Selector */}
        <div className="flex bg-navy-950 p-1 rounded-xl border border-gold-500/20">
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`flex-1 py-2 text-xs font-heading font-bold rounded-lg transition-all ${
              mode === 'quiz' ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40' : 'text-navy-400'
            }`}
          >
            🎩 Sorting Hat Quiz
          </button>

          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-xs font-heading font-bold rounded-lg transition-all ${
              mode === 'login' ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40' : 'text-navy-400'
            }`}
          >
            Direct Sign In
          </button>
        </div>

        {/* Success Alert Banner */}
        {successMsg && (
          <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {mode === 'quiz' ? (
          /* Sorting Hat Interactive Quiz Flow */
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-mono text-gold-400">
              <span>Step {quizStep + 1} of {quizQuestions.length}</span>
              <span className="bg-gold-500/10 px-2.5 py-0.5 rounded border border-gold-500/20 font-bold">
                Assigned: {house}
              </span>
            </div>

            <div className="bg-navy-900/90 border border-gold-500/30 rounded-2xl p-5 space-y-4">
              <h3 className="font-heading font-bold text-gold-200 text-sm">
                {quizQuestions[quizStep].title}
              </h3>

              <div className="space-y-2.5">
                {quizQuestions[quizStep].options.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleOptionSelect(opt.house as any)}
                    className="w-full text-left p-3 rounded-xl bg-navy-950 border border-gold-500/20 hover:border-gold-400 hover:bg-gold-500/10 transition-all group flex items-center justify-between"
                  >
                    <span className="text-xs text-navy-200 group-hover:text-gold-200 font-heading font-semibold">
                      {opt.label}
                    </span>
                    <span className="text-[10px] font-mono text-gold-400/80 bg-navy-900 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      +{opt.house}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-gold-500/20">
              <div>
                <label htmlFor="quiz-name" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1">
                  Wizard Name
                </label>
                <input
                  id="quiz-name"
                  type="text"
                  value={wizardName}
                  onChange={(e) => setWizardName(e.target.value)}
                  className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="quiz-team" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1">
                  Team Name
                </label>
                <input
                  id="quiz-team"
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-wizard w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-gold-400" />
                <span>Confirm House {house} & Complete Onboarding</span>
              </button>
            </form>
          </div>
        ) : (
          /* Direct Sign In Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="auth-email" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                CHARUSAT Student Email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@charusat.edu.in"
                required
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="auth-name" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                Wizard Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                value={wizardName}
                onChange={(e) => setWizardName(e.target.value)}
                placeholder="e.g. Krish Kumar"
                required
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="auth-house" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                House Chamber Allegiance
              </label>
              <select
                id="auth-house"
                value={house}
                onChange={(e) => setHouse(e.target.value as any)}
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
              >
                <option value="Gryffindor">🦁 Gryffindor (Brave at Heart)</option>
                <option value="Ravenclaw">🦅 Ravenclaw (Wit & Wisdom)</option>
                <option value="Slytherin">🐍 Slytherin (Cunning & Ambition)</option>
                <option value="Hufflepuff">🦡 Hufflepuff (Loyal & Just)</option>
              </select>
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                Spell Passcode
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-wizard w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2 mt-4"
            >
              <LogIn className="w-4 h-4" />
              Sign In to Great Hall
            </button>
          </form>
        )}

        {/* Demo 1-Click Fast Pass */}
        <div className="border-t border-gold-500/15 pt-4 text-center">
          <p className="text-[11px] text-navy-400 mb-3">For Instant Testing & Judge Review:</p>
          <button
            type="button"
            onClick={handleDemoSignIn}
            className="btn-secondary-wizard w-full py-2.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            One-Click Sign In as Demo Wizard
          </button>
        </div>
      </div>
    </div>
  );
}
