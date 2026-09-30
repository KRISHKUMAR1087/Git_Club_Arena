'use client';

import { useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { soundManager } from '@/lib/audio';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsubBgm = soundManager.subscribeBgm((playing) => {
      setIsPlaying(playing);
    });

    return () => {
      unsubBgm();
    };
  }, []);

  function handleToggleMusic() {
    const nextPlaying = soundManager.toggleBgm();
    setIsPlaying(nextPlaying);
  }

  return (
    <div className="flex items-center shrink-0">
      {/* Play / Pause Background Music Button Only */}
      <button
        type="button"
        onClick={handleToggleMusic}
        className={`relative group flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-200 shrink-0 font-heading font-bold text-xs ${
          isPlaying
            ? 'bg-amber-500/20 border border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
            : 'bg-navy-900/80 border border-gold-500/30 text-navy-200 hover:text-gold-300 hover:border-gold-400'
        }`}
        title={isPlaying ? 'Pause Background Music' : 'Play Background Music'}
        aria-label={isPlaying ? 'Pause Background Music' : 'Play Background Music'}
      >
        {isPlaying ? (
          <>
            <Pause className="w-3.5 h-3.5 fill-current text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline text-amber-300">Pause Music</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 fill-current text-gold-400 group-hover:scale-110 transition-transform ml-0.5" />
            <span className="hidden sm:inline text-navy-200 group-hover:text-gold-300">Play Music</span>
          </>
        )}

        {/* Pulse effect when playing */}
        {isPlaying && (
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
        )}
      </button>
    </div>
  );
}
