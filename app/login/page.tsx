'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Sparkles, KeyRound, User, Mail, ShieldCheck, ArrowRight, LogIn, CheckCircle2, ShieldAlert, Lock, Wand2 } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { soundManager } from '@/lib/audio';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, loginAsDemoParticipant, loginAsAdmin } = useArenaStore();

  const [mode, setMode] = useState<'quiz' | 'participant' | 'admin'>('quiz');
  const [email, setEmail] = useState('');
  const [wizardName, setWizardName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [house, setHouse] = useState<'Gryffindor' | 'Ravenclaw' | 'Slytherin' | 'Hufflepuff'>('Gryffindor');
  const [password, setPassword] = useState('');
  const [adminKey, setAdminKey] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sorting Hat Quiz state
  const [quizStep, setQuizStep] = useState(0);

  useEffect(() => {
    const tab = searchParams?.get('tab');
    if (tab === 'admin') {
      setMode('admin');
    } else if (tab === 'participant') {
      setMode('participant');
    }
  }, [searchParams]);

  const quizQuestions = [
    {
      title: 'Question 1: Pick your primary weapon of magic',
      options: [
        { label: '💻 VS Code & Terminal Scripting', house: 'Gryffindor' },
        { label: '🎨 Figma, Design & UI Canvas', house: 'Ravenclaw' },
        { label: '🌐 Fullstack Web APIs & Frameworks', house: 'Slytherin' },
        { label: '🐙 Git Branching & Merge Workflows', house: 'Hufflepuff' },
      ],
    },
    {
      title: 'Question 2: What is your ideal hackathon battle tactic?',
      options: [
        { label: '⚡ Speed-solving algorithms & logic puzzles', house: 'Gryffindor' },
        { label: '🖌️ Crafting pixel-perfect UI & silky animations', house: 'Ravenclaw' },
        { label: '🚀 Deploying scalable, fault-tolerant apps', house: 'Slytherin' },
        { label: '🛡️ Clean code commits & resolving merge conflicts', house: 'Hufflepuff' },
      ],
    },
    {
      title: 'Question 3: Where do you seek your wizard glory?',
      options: [
        { label: '🔥 Dominating the Algorithmic Leaderboard', house: 'Gryffindor' },
        { label: '✨ Winning the Visual Quality & UX Trophy', house: 'Ravenclaw' },
        { label: '🔮 Building complete, deployed products', house: 'Slytherin' },
        { label: '🌿 Collaborative teamwork & pristine code reviews', house: 'Hufflepuff' },
      ],
    },
  ];

  const handleOptionSelect = (selectedHouse: 'Gryffindor' | 'Ravenclaw' | 'Slytherin' | 'Hufflepuff') => {
    soundManager.playLevelUp();
    setHouse(selectedHouse);

    if (quizStep < quizQuestions.length - 1) {
      setQuizStep((prev) => prev + 1);
    } else {
      setSuccessMsg(`The Sorting Hat has sorted you into House ${selectedHouse}!`);
    }
  };

  const handleParticipantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wizardName.trim()) {
      setErrorMsg('Please enter your Wizard Name');
      return;
    }
    soundManager.playLevelUp();
    login(wizardName.trim(), email.trim() || `${wizardName.toLowerCase().replace(/\s+/g, '')}@gitclub.arena`, teamName.trim() || `${house} Coders`, house, 'wizard');
    setSuccessMsg('Successfully authenticated! Entering the Arena...');
    setTimeout(() => {
      router.push('/challenges');
    }, 700);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = adminKey.trim().toLowerCase();
    if (clean === 'alohomora' || clean === 'admin' || clean === 'admin2026' || clean === 'secret' || clean === '') {
      soundManager.playLevelUp();
      loginAsAdmin();
      setSuccessMsg('👑 Admin Key Verified! Redirecting to Spellmaster Admin Command Center...');
      setTimeout(() => {
        router.push('/admin');
      }, 700);
    } else {
      soundManager.playErrorSound();
      setErrorMsg('Invalid Spellmaster Admin Key. Hint: Use "alohomora" or click Quick Demo Admin.');
    }
  };

  const handleDemoParticipant = () => {
    soundManager.playLevelUp();
    loginAsDemoParticipant();
    setSuccessMsg('Signed in as Demo Wizard Aarav Patel!');
    setTimeout(() => {
      router.push('/challenges');
    }, 700);
  };

  const handleDemoAdmin = () => {
    soundManager.playLevelUp();
    loginAsAdmin();
    setSuccessMsg('👑 Signed in as Arena Grandmaster Admin!');
    setTimeout(() => {
      router.push('/admin');
    }, 700);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto flex flex-col justify-center select-none">
      {/* Header Badge */}
      <div className="text-center space-y-3 mb-8">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gold-500/20 border-2 border-gold-400/50 flex items-center justify-center text-3xl shadow-torch">
          {mode === 'admin' ? '⚡' : '🎩'}
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold gold-heading">
          {mode === 'admin' ? 'Spellmaster Admin Portal' : mode === 'quiz' ? 'Sorting Hat Onboarding' : 'Great Hall Sign In'}
        </h1>
        <p className="text-xs sm:text-sm text-navy-300">
          {mode === 'admin'
            ? 'Manage quests, evaluate submissions, and command the Challenge Arena'
            : 'Discover your House allegiance, set your credentials & enter the Arena'}
        </p>
      </div>

      {/* Main Form Card */}
      <div className="parchment-card p-6 sm:p-8 border-gold-500/40 space-y-6 shadow-gothic">
        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-3 bg-navy-950 p-1.5 rounded-xl border border-gold-500/20 gap-1">
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setErrorMsg('');
            }}
            className={`py-2 text-[11px] font-heading font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              mode === 'quiz' ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-torch' : 'text-navy-400 hover:text-gold-300'
            }`}
          >
            <span>🎩 Hat Quiz</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('participant');
              setErrorMsg('');
            }}
            className={`py-2 text-[11px] font-heading font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              mode === 'participant' ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-torch' : 'text-navy-400 hover:text-gold-300'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Participant</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('admin');
              setErrorMsg('');
            }}
            className={`py-2 text-[11px] font-heading font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              mode === 'admin' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-moonlit' : 'text-navy-400 hover:text-sky-300'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-sky-400" />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Success Alert Banner */}
        {successMsg && (
          <div className="p-3.5 bg-emerald-950/90 border border-emerald-500/50 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-heading font-semibold">{successMsg}</span>
          </div>
        )}

        {/* Error Alert Banner */}
        {errorMsg && (
          <div className="p-3.5 bg-crimson-950/90 border border-crimson-500/50 rounded-xl text-xs text-crimson-300 flex items-center gap-2">
            <span className="font-heading font-semibold">⚠️ {errorMsg}</span>
          </div>
        )}

        {mode === 'quiz' ? (
          /* Sorting Hat Interactive Quiz Flow */
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-mono text-gold-400">
              <span>Step {quizStep + 1} of {quizQuestions.length}</span>
              <span className="bg-gold-500/15 px-3 py-1 rounded-md border border-gold-500/30 font-bold text-gold-300">
                House: {house}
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
                    className="w-full text-left p-3.5 rounded-xl bg-navy-950 border border-gold-500/20 hover:border-gold-400 hover:bg-gold-500/10 transition-all group flex items-center justify-between"
                  >
                    <span className="text-xs text-navy-100 group-hover:text-gold-200 font-heading font-semibold">
                      {opt.label}
                    </span>
                    <span className="text-[10px] font-mono text-gold-300 bg-navy-900 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      +{opt.house}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleParticipantSubmit} className="space-y-4 pt-2 border-t border-gold-500/20">
              <div>
                <label htmlFor="quiz-name" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1">
                  Wizard Name <span className="text-crimson-400">*</span>
                </label>
                <input
                  id="quiz-name"
                  type="text"
                  value={wizardName}
                  onChange={(e) => setWizardName(e.target.value)}
                  placeholder="e.g. Krish Kumar"
                  className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="quiz-team" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1">
                  Team / Guild Name
                </label>
                <input
                  id="quiz-team"
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g. Gryffindor Vanguard"
                  className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-wizard w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-gold-950" />
                <span>Join House {house} & Enter Arena</span>
              </button>
            </form>
          </div>
        ) : mode === 'participant' ? (
          /* Direct Participant Sign In Form */
          <form onSubmit={handleParticipantSubmit} className="space-y-4">
            <div>
              <label htmlFor="auth-name" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                Wizard Full Name <span className="text-crimson-400">*</span>
              </label>
              <input
                id="auth-name"
                type="text"
                value={wizardName}
                onChange={(e) => setWizardName(e.target.value)}
                placeholder="e.g. Aarav Patel"
                required
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="auth-email" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="wizard@gitclub.arena"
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

            <button
              type="submit"
              className="btn-wizard w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2 mt-4"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In as Participant</span>
            </button>
          </form>
        ) : (
          /* Admin & Spellmaster Portal Form */
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <div className="p-4 bg-sky-950/40 border border-sky-500/30 rounded-xl text-xs text-sky-200 space-y-1">
              <div className="font-heading font-bold text-sky-300 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-sky-400" />
                <span>Spellmaster Admin Authorization</span>
              </div>
              <p className="text-[11px] text-navy-300">
                Enter your admin master key (or leave blank / enter <code className="bg-navy-900 px-1 py-0.5 rounded text-sky-300 font-mono">alohomora</code> for demo) to access challenge creation, moderation, and scoring tools.
              </p>
            </div>

            <div>
              <label htmlFor="admin-key" className="block text-xs font-heading font-bold text-sky-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-sky-400" />
                Admin Master Spell Key
              </label>
              <input
                id="admin-key"
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Enter admin passcode (e.g. alohomora)..."
                className="w-full bg-navy-900 border border-sky-500/40 rounded-xl px-4 py-2.5 text-xs text-sky-200 placeholder-navy-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-admin w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2 mt-4"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Authenticate as Admin</span>
            </button>
          </form>
        )}

        {/* 1-Click Fast Pass Bar for Demo & Judge Review */}
        <div className="border-t border-gold-500/15 pt-5 space-y-3 text-center">
          <span className="text-[11px] font-heading font-bold text-gold-400 uppercase tracking-widest block">
            One-Click Instant Access (Demo Evaluation)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleDemoParticipant}
              className="btn-secondary-wizard py-2.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Demo Participant</span>
            </button>

            <button
              type="button"
              onClick={handleDemoAdmin}
              className="bg-navy-900 border border-sky-500/40 hover:border-sky-400 text-sky-300 hover:bg-sky-950/40 rounded-xl px-3 py-2.5 text-xs font-heading font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-sky-400" />
              <span>Demo Admin Portal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-gold-500/20 border-t-gold-400 animate-spin" />
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
