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
  role: 'wizard' | 'admin';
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

const STORAGE_KEY = 'git_club_arena_user_state_v5';

export function computePointsFromSubmissions(submissions: Record<string, UserSubmission>): number {
  return Object.values(submissions || {}).reduce((total, sub) => {
    if (sub.status === 'Completed') {
      return total + (sub.pointsEarned || 0);
    }
    return total;
  }, 0);
}

const INITIAL_STATE: UserState = {
  isLoggedIn: false,
  role: 'wizard',
  wizardName: 'Wizard Apprentice',
  email: 'wizard@gitclub.arena',
  teamName: 'Gryffindor Coders',
  house: 'Gryffindor',
  bio: 'Passionate developer solving algorithmic challenges, crafting interfaces, and mastering Git spells.',
  points: 0,
  streak: 1,
  submissions: {},
  unlockedBadges: [],
  activityLog: [],
  customQuests: [],
  isOnboarded: false,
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
        const parsed = JSON.parse(saved);
        // Ensure points dynamically match completed submissions
        const truePoints = computePointsFromSubmissions(parsed.submissions || {});
        setState({ ...parsed, points: truePoints });
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
      }
    } catch (err) {
      console.error('Failed to load arena state from localStorage:', err);
    }
  }, []);

  const saveState = (newState: UserState) => {
    // Ensure points are always accurately synced to completed submissions
    const verifiedPoints = computePointsFromSubmissions(newState.submissions || {});
    const stateToSave = { ...newState, points: verifiedPoints };
    setState(stateToSave);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
      } catch (err) {
        console.error('Failed to save arena state:', err);
      }
    }
  };

  const login = (
    name: string,
    email: string,
    team: string,
    house: UserState['house'] = 'Gryffindor',
    role: 'wizard' | 'admin' = 'wizard'
  ) => {
    const verifiedPoints = computePointsFromSubmissions(state.submissions || {});
    const updated: UserState = {
      ...state,
      isLoggedIn: true,
      role,
      wizardName: name || (role === 'admin' ? 'Arena Grandmaster (Admin)' : 'Wizard Apprentice'),
      email: email || (role === 'admin' ? 'admin@gitclub.arena' : 'wizard@gitclub.arena'),
      teamName: team || (role === 'admin' ? 'Arena Staff' : 'Gryffindor Coders'),
      house: house || 'Gryffindor',
      points: verifiedPoints,
      isOnboarded: true
    };
    saveState(updated);
  };

  const loginAsDemoParticipant = () => {
    const demoSubmissions: Record<string, UserSubmission> = {
      'quest-debug-cauldron': {
        questId: 'quest-debug-cauldron',
        submittedAt: 'Today',
        completedAt: 'Today',
        attempts: 1,
        pointsEarned: 100,
        status: 'Completed'
      },
      'quest-sorting-hat': {
        questId: 'quest-sorting-hat',
        githubUrl: 'https://github.com/gitclub/sorting-hat-algo',
        submittedAt: 'Today',
        completedAt: 'Today',
        attempts: 1,
        pointsEarned: 175,
        status: 'Completed'
      }
    };

    const verifiedPoints = computePointsFromSubmissions(demoSubmissions);

    const updated: UserState = {
      ...state,
      isLoggedIn: true,
      role: 'wizard',
      wizardName: 'Aarav Patel',
      email: 'aarav.patel@gitclub.arena',
      teamName: 'Gryffindor Coderz',
      house: 'Gryffindor',
      submissions: demoSubmissions,
      points: verifiedPoints, // Exactly 275 from the 2 completed tasks
      streak: 4,
      unlockedBadges: ['first-spell', 'sorting-hat-champion'],
      activityLog: [
        { id: '1', title: 'Completed "The Sorting Hat Algorithm"', timestamp: '1 hour ago', points: 175 },
        { id: '2', title: 'Completed "Debug the Potion Cauldron"', timestamp: '3 hours ago', points: 100 },
      ],
      isOnboarded: true
    };
    saveState(updated);
  };

  const loginAsAdmin = () => {
    const verifiedPoints = computePointsFromSubmissions(state.submissions || {});
    const updated: UserState = {
      ...state,
      isLoggedIn: true,
      role: 'admin',
      wizardName: 'Arena Grandmaster (Admin)',
      email: 'admin@gitclub.arena',
      teamName: 'Git Club Command',
      house: 'Gryffindor',
      points: verifiedPoints,
      streak: 7,
      unlockedBadges: ['first-spell', 'candle-master', 'archmage-slayer', 'house-points-500', 'secret-chamber-finder'],
      isOnboarded: true
    };
    saveState(updated);
  };

  const logout = () => {
    const updated: UserState = {
      ...INITIAL_STATE,
      isLoggedIn: false,
      wizardName: 'Guest Wizard',
      email: '',
      teamName: '',
      points: 0,
      streak: 0,
      submissions: {},
      unlockedBadges: [],
      activityLog: [],
      customQuests: state.customQuests || [],
      isOnboarded: false,
      secretChamberUnlocked: false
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
    loginAsDemoParticipant,
    loginAsAdmin,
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
