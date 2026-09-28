'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, KeyRound, User, Mail, ShieldCheck, ArrowRight, LogIn, CheckCircle2 } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { soundManager } from '@/lib/audio';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useArenaStore();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('krish.kumar@charusat.edu.in');
  const [wizardName, setWizardName] = useState('Krish Kumar');
  const [teamName, setTeamName] = useState('CSPIT Gryffindor Coderz');
  const [house, setHouse] = useState<'Gryffindor' | 'Ravenclaw' | 'Slytherin' | 'Hufflepuff'>('Gryffindor');
  const [password, setPassword] = useState('••••••••••••');
  const [successMsg, setSuccessMsg] = useState('');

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
          🧙‍♂️
        </div>
        <h1 className="text-3xl font-heading font-extrabold gold-heading">
          {mode === 'login' ? 'Great Hall Sign In' : 'Wizard Onboarding'}
        </h1>
        <p className="text-xs text-navy-300">
          Enter your wizard credentials to access the Git Club Challenge Arena
        </p>
      </div>

      {/* Login / Register Card */}
      <div className="parchment-card p-6 sm:p-8 border-gold-500/40 space-y-6">
        {/* Toggle Mode Buttons */}
        <div className="flex bg-navy-950 p-1 rounded-xl border border-gold-500/20">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-xs font-heading font-bold rounded-lg transition-all ${
              mode === 'login' ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40' : 'text-navy-400'
            }`}
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 py-2 text-xs font-heading font-bold rounded-lg transition-all ${
              mode === 'register' ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40' : 'text-navy-400'
            }`}
          >
            Register New Wizard
          </button>
        </div>

        {/* Success Alert Banner */}
        {successMsg && (
          <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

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

          {mode === 'register' && (
            <div>
              <label htmlFor="auth-team" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                House Team Name
              </label>
              <input
                id="auth-team"
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. CSPIT Gryffindor Coderz"
                required
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none"
              />
            </div>
          )}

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
            {mode === 'login' ? 'Sign In to Great Hall' : 'Complete Onboarding & Enter'}
          </button>
        </form>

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
