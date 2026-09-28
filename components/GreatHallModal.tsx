'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Save, ShieldCheck } from 'lucide-react';
import { useArenaStore } from '@/lib/store';
import { soundManager } from '@/lib/audio';

interface GreatHallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GreatHallModal({ isOpen, onClose }: GreatHallModalProps) {
  const { state, updateProfileDetails, resetDemoData } = useArenaStore();
  const [name, setName] = useState(state.wizardName);
  const [team, setTeam] = useState(state.teamName);
  const [house, setHouse] = useState(state.house);
  const [resetDone, setResetDone] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    soundManager.playSaveSound();
    updateProfileDetails({ wizardName: name.trim(), teamName: team.trim() || 'CSPIT Wizardry 101', house });
    onClose();
  };

  const handleReset = () => {
    soundManager.playAbandonSound();
    resetDemoData();
    setResetDone(true);
    setTimeout(() => {
      setResetDone(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative z-10 w-full max-w-lg parchment-card p-6 md:p-8 border-gold-500/40 text-left shadow-gothic"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl text-ink-400 hover:text-gold-300 hover:bg-navy-800 transition-colors"
            aria-label="Close Great Hall modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-2xl shadow-torch">
              🧙‍♂️
            </div>
            <div>
              <h2 className="text-2xl font-heading font-extrabold gold-heading">Enter The Great Hall</h2>
              <p className="text-xs text-navy-400">Set your Wizard Identity & House Team credentials</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="wizard-name" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                Wizard Name
              </label>
              <input
                id="wizard-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Krish Kumar"
                required
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-sm text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
              />
            </div>

            <div>
              <label htmlFor="team-name" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                House Team Name
              </label>
              <input
                id="team-name"
                type="text"
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                placeholder="e.g. CSPIT Gryffindor Hackers"
                required
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-sm text-gold-200 placeholder-navy-500 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
              />
            </div>

            <div>
              <label htmlFor="house-select" className="block text-xs font-heading font-bold text-gold-300 uppercase tracking-wider mb-1.5">
                House Chamber Allegiance
              </label>
              <select
                id="house-select"
                value={house}
                onChange={(e) => setHouse(e.target.value as any)}
                className="w-full bg-navy-900 border border-gold-500/30 rounded-xl px-4 py-2.5 text-sm text-gold-200 focus:border-gold-400 focus:outline-none"
              >
                <option value="Gryffindor">🦁 Gryffindor (Brave at Heart)</option>
                <option value="Ravenclaw">🦅 Ravenclaw (Wit & Wisdom)</option>
                <option value="Slytherin">🐍 Slytherin (Cunning & Ambition)</option>
                <option value="Hufflepuff">🦡 Hufflepuff (Loyal & Just)</option>
              </select>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="submit"
                className="btn-wizard w-full sm:w-auto flex-1 py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Wizard Credentials
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="btn-secondary-wizard w-full sm:w-auto py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2 text-crimson-500 hover:text-crimson-400 border-crimson-900/50"
                title="Reset all localStorage demo data for live video demo"
              >
                <RotateCcw className="w-4 h-4" />
                {resetDone ? 'Resetting Demo Data...' : 'Reset Demo Data'}
              </button>
            </div>
          </form>

          {resetDone && (
            <div className="mt-4 p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-center text-xs text-emerald-300 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Demo data reset cleanly! Ready for recording session.
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
