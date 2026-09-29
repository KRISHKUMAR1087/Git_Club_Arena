'use client';

import { useState, useEffect } from 'react';
import { QUESTS_DATA, Quest } from './mockData';

export interface UserSubmission {
  questId: string;
  userId?: string;
  githubUrl?: string;
  demoUrl?: string;
  notes?: string;
  codeSnippet?: string;
  submittedAt: string;
  completedAt?: string;
  attempts?: number;
  pointsEarned: number;
  status: 'Not Started' | 'In Progress' | 'Submitted' | 'Completed';
}

export interface UserState {
  isLoggedIn: boolean;
  wizardName: string;
  email: string;
  teamName: string;
  house: 'Gryffindor' | 'Ravenclaw' | 'Slytherin' | 'Hufflepuff';
  bio: string;
  points: number;
  streak: number;
  submissions: Record<string, UserSubmission>;
  unlockedBadges: string[];
  activityLog: Array<{ id: string; title: string; timestamp: string; points: number }>;
  customQuests: Quest[];
  isOnboarded: boolean;
  secretChamberUnlocked: boolean;
}

const STORAGE_KEY = 'git_club_arena_user_state_v3';

const INITIAL_STATE: UserState = {
  isLoggedIn: true,
  wizardName: 'First Year Wizard',
  email: 'wizard.wizardry@charusat.edu.in',
  teamName: 'CSPIT Wizardry 101',
  house: 'Gryffindor',
  bio: 'First year engineering wizard at CSPIT CHARUSAT. Solving algorithms and crafting web apps for the Git Club Treasure Hunt.',
  points: 350,
  streak: 3,
  submissions: {
    'quest-yule-ball': {
      questId: 'quest-yule-ball',
      demoUrl: 'https://yule-ball-poster.vercel.app',
      submittedAt: 'Sept 29, 2026',
      completedAt: 'Sept 29, 2026',
      attempts: 1,
      pointsEarned: 120,
      status: 'Completed'
    },
    'quest-triwizard-podium': {
      questId: 'quest-triwizard-podium',
      demoUrl: 'https://triwizard-podium.demo.dev',
      submittedAt: 'Sept 28, 2026',
      completedAt: 'Sept 28, 2026',
      attempts: 1,
      pointsEarned: 130,
      status: 'Completed'
    },
    'quest-debug-cauldron': {
      questId: 'quest-debug-cauldron',
      submittedAt: 'Sept 30, 2026',
      completedAt: 'Sept 30, 2026',
      attempts: 2,
      pointsEarned: 100,
      status: 'Completed'
    },
    'quest-sorting-hat': {
      questId: 'quest-sorting-hat',
      githubUrl: 'https://github.com/charusat/sorting-hat-algo',
      submittedAt: 'Sept 30, 2026',
      attempts: 1,
      pointsEarned: 0,
      status: 'In Progress'
    }
  },
  unlockedBadges: ['first-spell', 'candle-master'],
  activityLog: [
    { id: '1', title: 'Completed "Debug the Potion Cauldron"', timestamp: '2 hours ago', points: 100 },
    { id: '2', title: 'Completed "Poster for the Yule Ball"', timestamp: 'Yesterday', points: 120 },
    { id: '3', title: 'Completed "Triwizard Tournament Score Tracker"', timestamp: '2 days ago', points: 130 }
  ],
  customQuests: [],
  isOnboarded: true,
  secretChamberUnlocked: false
};

export function useArenaStore() {
  const [state, setState] = useState<UserState>(INITIAL_STATE);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setState(JSON.parse(saved));
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
      }
    } catch (err) {
      console.error('Failed to load arena state from localStorage:', err);
    }
  }, []);

  const saveState = (newState: UserState) => {
    setState(newState);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
      } catch (err) {
        console.error('Failed to save arena state:', err);
      }
    }
  };

  const login = (name: string, email: string, team: string, house: UserState['house']) => {
    const updated: UserState = {
      ...state,
      isLoggedIn: true,
      wizardName: name || 'First Year Wizard',
      email: email || 'wizard@charusat.edu.in',
      teamName: team || 'CSPIT Wizardry 101',
      house,
      isOnboarded: true
    };
    saveState(updated);
  };

  const logout = () => {
    const updated: UserState = {
      ...state,
      isLoggedIn: false
    };
    saveState(updated);
  };

  const updateProfileDetails = (details: { wizardName?: string; teamName?: string; house?: UserState['house']; bio?: string; email?: string }) => {
    const updated: UserState = {
      ...state,
      ...details
    };
    saveState(updated);
  };

  const addCustomQuest = (newQuest: Quest) => {
    const updated: UserState = {
      ...state,
      customQuests: [newQuest, ...(state.customQuests || [])]
    };
    saveState(updated);
  };

  const setQuestDraft = (questId: string, details: Partial<UserSubmission>) => {
    const existing = state.submissions[questId] || {
      questId,
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      attempts: 0,
      pointsEarned: 0,
      status: 'In Progress'
    };

    const updatedSubmission: UserSubmission = {
      ...existing,
      ...details,
      attempts: (existing.attempts || 0) + 1,
      status: 'In Progress'
    };

    const updated = {
      ...state,
      submissions: {
        ...state.submissions,
        [questId]: updatedSubmission
      }
    };
    saveState(updated);
  };

  const submitQuest = (
    quest: Quest,
    details: { githubUrl?: string; demoUrl?: string; notes?: string; codeSnippet?: string }
  ) => {
    const existing = state.submissions[quest.id];
    const isAlreadyCompleted = existing?.status === 'Completed';
    const pointsAwarded = isAlreadyCompleted ? 0 : quest.points;

    const newSubmission: UserSubmission = {
      questId: quest.id,
      ...details,
      submittedAt: 'Just now',
      completedAt: 'Just now',
      attempts: (existing?.attempts || 0) + 1,
      pointsEarned: quest.points,
      status: 'Completed'
    };

    const newPoints = state.points + pointsAwarded;

    // Check newly unlocked badges
    const newBadges = [...state.unlockedBadges];
    if (!newBadges.includes('first-spell')) newBadges.push('first-spell');
    if (quest.difficulty === 'Archmage' && !newBadges.includes('archmage-slayer')) {
      newBadges.push('archmage-slayer');
    }
    if (quest.id === 'quest-sorting-hat' && !newBadges.includes('sorting-hat-champion')) {
      newBadges.push('sorting-hat-champion');
    }
    if (newPoints >= 500 && !newBadges.includes('house-points-500')) {
      newBadges.push('house-points-500');
    }

    const newLogItem = {
      id: Date.now().toString(),
      title: `Cast spell & completed "${quest.title}"`,
      timestamp: 'Just now',
      points: pointsAwarded
    };

    const updated: UserState = {
      ...state,
      points: newPoints,
      submissions: {
        ...state.submissions,
        [quest.id]: newSubmission
      },
      unlockedBadges: newBadges,
      activityLog: [newLogItem, ...state.activityLog]
    };

    saveState(updated);
    return { pointsAwarded, newTotalPoints: newPoints, isLevelUp: calculateLevel(newPoints) > calculateLevel(state.points) };
  };

  const unlockSecretChamber = () => {
    const updated = {
      ...state,
      secretChamberUnlocked: true,
      unlockedBadges: Array.from(new Set([...state.unlockedBadges, 'secret-chamber-finder']))
    };
    saveState(updated);
  };

  const resetDemoData = () => {
    saveState(INITIAL_STATE);
  };

  const allQuests = [...(state.customQuests || []), ...QUESTS_DATA];
  const level = calculateLevel(state.points);
  const currentXpInLevel = state.points % 200;
  const xpForNextLevel = 200;
  const levelProgress = Math.min(100, Math.round((currentXpInLevel / xpForNextLevel) * 100));

  return {
    isMounted,
    state,
    allQuests,
    level,
    levelProgress,
    login,
    logout,
    updateProfileDetails,
    addCustomQuest,
    setQuestDraft,
    submitQuest,
    unlockSecretChamber,
    resetDemoData
  };
}

export function calculateLevel(points: number): number {
  return Math.floor(points / 200) + 1;
}
