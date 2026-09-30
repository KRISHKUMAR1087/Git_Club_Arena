'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Shield, KeyRound, UserCheck, ArrowRight, Wand2, ShieldAlert } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { soundManager } from '@/lib/audio';

interface AuthGateProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
}

export default function AuthGate({
  title = 'Great Hall Access Gate',
  description = 'You must sign in with your Wizard or Admin credentials to access this section of Git Club Arena.',
  children
}: AuthGateProps) {
  const { isMounted, state, loginAsDemoParticipant, loginAsAdmin } = useArenaStore();

  if (!isMounted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-gold-500/20 border-t-gold-400 animate-spin" />
      </div>
    );
  }

  // If already logged in, render the protected children
  if (state.isLoggedIn) {
    return <>{children}</>;
  }

  const handleQuickParticipant = () => {
    soundManager.playLevelUp();
    loginAsDemoParticipant();
  };

  const handleQuickAdmin = () => {
    soundManager.playLevelUp();
    loginAsAdmin();
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 select-none">
      <div className="w-full max-w-xl parchment-card p-8 sm:p-10 border-gold-500/40 text-center space-y-6 shadow-gothic relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Lock Icon Emblem */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-navy-900 border-2 border-gold-500/50 flex items-center justify-center text-4xl shadow-torch">
          🧙‍♂️
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-gold-500/15 border border-gold-500/30 px-3.5 py-1 rounded-full text-xs font-heading font-bold text-gold-300">
            <KeyRound className="w-3.5 h-3.5 text-gold-400" />
            <span>SIGN IN REQUIRED</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold gold-heading">
            {title}
          </h1>

          <p className="text-xs sm:text-sm text-navy-300 leading-relaxed max-w-md mx-auto">
            {description}
          </p>
        </div>

        {/* Primary Gateway Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          <Link
            href="/login"
            className="btn-wizard py-3.5 px-4 text-xs uppercase tracking-wider flex items-center justify-center gap-2 font-bold"
          >
            <Wand2 className="w-4 h-4" />
            <span>Wizard Sign In</span>
          </Link>

          <Link
            href="/login?tab=admin"
            className="btn-admin py-3.5 px-4 text-xs uppercase tracking-wider flex items-center justify-center gap-2 font-bold"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Admin Portal</span>
          </Link>
        </div>

        {/* Quick Demo Access Bar */}
        <div className="border-t border-gold-500/15 pt-5 space-y-3">
          <span className="text-[11px] font-heading font-bold text-gold-400 uppercase tracking-widest block">
            Instant Demo Access (For Reviewers & Judges)
          </span>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleQuickParticipant}
              className="btn-secondary-wizard flex-1 py-2.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 text-gold-300"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Demo Participant</span>
            </button>

            <button
              type="button"
              onClick={handleQuickAdmin}
              className="bg-navy-900 border border-sky-500/40 hover:border-sky-400 text-sky-300 hover:bg-sky-950/40 rounded-xl px-4 py-2.5 text-xs font-heading font-bold uppercase tracking-wider flex-1 flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Shield className="w-3.5 h-3.5 text-sky-400" />
              <span>Demo Admin Portal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
