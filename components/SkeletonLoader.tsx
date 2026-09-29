'use client';

import React, { useState, useEffect } from 'react';

interface SkeletonProps {
  children: React.ReactNode;
  delayMs?: number;
  skeletonType: 'quests' | 'detail' | 'leaderboard' | 'dashboard';
}

export function SkeletonLoader({ children, delayMs = 250, skeletonType }: SkeletonProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [delayMs]);

  if (!loading) {
    return <>{children}</>;
  }

  return (
    <div className="animate-pulse space-y-6">
      {skeletonType === 'quests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-6 h-64 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="w-20 h-5 bg-gold-500/20 rounded-full" />
                  <div className="w-16 h-5 bg-gold-500/20 rounded-full" />
                </div>
                <div className="w-3/4 h-6 bg-gold-500/30 rounded" />
                <div className="w-full h-12 bg-navy-800/60 rounded" />
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-navy-800">
                <div className="w-24 h-4 bg-gold-500/20 rounded" />
                <div className="w-28 h-9 bg-gold-500/30 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      )}

      {skeletonType === 'leaderboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-6 h-48 text-center space-y-3">
                <div className="w-12 h-12 mx-auto bg-gold-500/30 rounded-full" />
                <div className="w-32 h-5 mx-auto bg-gold-500/20 rounded" />
                <div className="w-24 h-4 mx-auto bg-navy-800 rounded" />
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-navy-900/60 border border-gold-500/10 rounded-xl p-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-gold-500/20 rounded-full" />
                  <div className="w-36 h-5 bg-gold-500/20 rounded" />
                </div>
                <div className="w-20 h-6 bg-gold-500/30 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      )}

      {skeletonType === 'dashboard' && (
        <div className="space-y-8">
          <div className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-6 h-40 flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gold-500/30 rounded-full" />
              <div className="space-y-2">
                <div className="w-48 h-6 bg-gold-500/20 rounded" />
                <div className="w-32 h-4 bg-navy-800 rounded" />
              </div>
            </div>
            <div className="w-full h-4 bg-gold-500/20 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-6 h-64" />
            <div className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-6 h-64" />
          </div>
        </div>
      )}

      {skeletonType === 'detail' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-8 h-64 space-y-4">
              <div className="w-3/4 h-8 bg-gold-500/30 rounded" />
              <div className="w-full h-24 bg-navy-800 rounded" />
            </div>
            <div className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-8 h-48" />
          </div>
          <div className="bg-navy-900/80 border border-gold-500/20 rounded-2xl p-6 h-80 space-y-4">
            <div className="w-full h-10 bg-gold-500/30 rounded-xl" />
            <div className="w-full h-32 bg-navy-800 rounded" />
          </div>
        </div>
      )}
    </div>
  );
}
