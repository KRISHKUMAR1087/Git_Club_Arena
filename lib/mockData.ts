export type QuestCategory = 'Coding' | 'Web' | 'Design' | 'Git' | 'Creative';
export type QuestDifficulty = 'Apprentice' | 'Adept' | 'Archmage';
export type QuestStatus = 'active' | 'upcoming' | 'completed';

export interface Quest {
  id: string;
  title: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  difficultyLabel: 'Easy' | 'Medium' | 'Hard';
  points: number;
  status: QuestStatus;
  unlockDate?: string;
  deadline: string;
  description: string;
  codeSnippet?: string;
  snippetLanguage?: string;
  requirements: string[];
  rules: string[];
  submissionType: 'github' | 'demo' | 'snippet';
  solvedCount: number;
  recommendedFor?: string;
}

export interface Participant {
  rank: number;
  id: string;
  name: string;
  team: string;
  house: 'Gryffindor' | 'Ravenclaw' | 'Slytherin' | 'Hufflepuff';
  points: number;
  questsSolved: number;
  streak: number;
  avatarUrl?: string;
  isCurrentUser?: boolean;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  unlockedAt?: string;
}

export const QUESTS_DATA: Quest[] = [
  {
    id: 'quest-sorting-hat',
    title: 'The Sorting Hat Algorithm',
    category: 'Coding',
    difficulty: 'Adept',
    difficultyLabel: 'Medium',
    points: 175,
    status: 'active',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Write a function that takes a wizard student profile (traits, ambitions, courage level, wisdom rating) and deterministically assigns them to one of four House Chambers (Gryffindor, Ravenclaw, Slytherin, Hufflepuff) with detailed breakdown scores.',
    codeSnippet: `// Sorting Hat Core Contract
interface WizardTrait {
  courage: number;   // 1 - 100
  wisdom: number;    // 1 - 100
  ambition: number;  // 1 - 100
  loyalty: number;   // 1 - 100
}

function sortWizard(traits: WizardTrait): { house: string; confidence: number } {
  // TODO: Cast your algorithmic spell here
  return { house: 'Gryffindor', confidence: 94.5 };
}`,
    snippetLanguage: 'typescript',
    requirements: [
      'Implement deterministic house scoring formula based on trait weights',
      'Provide tie-breaker logic when two traits are within 5% of each other',
      'Return confidence percentage along with assigned House Chamber',
      'Include 3 automated test cases validating edge cases',
      'Time complexity must be O(1) space and O(1) execution time'
    ],
    rules: [
      'Pure TypeScript/JavaScript functions only, no external ML libraries',
      'Code must be properly formatted with comments',
      'Submission requires GitHub Repository link or Gist',
      'Must handle invalid or out-of-range inputs gracefully'
    ],
    submissionType: 'github',
    solvedCount: 42,
    recommendedFor: 'Apprentice Wizards looking to master algorithms'
  },
  {
    id: 'quest-debug-cauldron',
    title: 'Debug the Potion Cauldron',
    category: 'Coding',
    difficulty: 'Apprentice',
    difficultyLabel: 'Easy',
    points: 100,
    status: 'active',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'A rogue spell has corrupted the potion brewing state machine! Fix the memory leaks and race conditions in the brew pipeline before the cauldron overflows.',
    codeSnippet: `async function brewFelixFelicis(ingredients: string[]) {
  let temperature = 100;
  // BUG: Unhandled promise rejection causes cauldron overflow!
  ingredients.forEach(async (item) => {
    temperature += await heatElement(item);
  });
  return temperature > 500 ? 'Liquid Luck' : 'Sludge';
}`,
    snippetLanguage: 'javascript',
    requirements: [
      'Refactor async brewing pipeline to use Promise.all or sequential awaiting',
      'Fix memory leak in heatElement listener subscriber',
      'Add proper try/catch error boundaries for unknown ingredients',
      'Ensure deterministic final cauldron temperature result'
    ],
    rules: [
      'Do not modify the heatElement mock signature',
      'All unit tests must pass cleanly',
      'Submit code snippet directly or via GitHub repo'
    ],
    submissionType: 'snippet',
    solvedCount: 68,
    recommendedFor: 'First Year Wizards'
  },
  {
    id: 'quest-marauders-map',
    title: 'Build the Marauder\'s Map',
    category: 'Web',
    difficulty: 'Archmage',
    difficultyLabel: 'Hard',
    points: 300,
    status: 'active',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Craft a responsive, interactive web page visualizing real-time footsteps moving across a wizard castle map layout using CSS animations and dynamic SVG coordinates.',
    codeSnippet: `<div class="marauders-map-container">
  <!-- Footsteps path track -->
  <svg class="footstep-trail" viewBox="0 0 800 600">
    <path id="secret-passage-1" d="M100 200 Q 300 100 500 300 T 700 400" />
  </svg>
</div>`,
    snippetLanguage: 'html',
    requirements: [
      'Responsive map grid usable on mobile (360px) and desktop (1280px)',
      'Interactive password reveal state ("I solemnly swear that I am up to no good")',
      'Animated footsteps traversing at least 2 distinct secret pathways',
      'Dark gothic parchment styling matching the wizarding aesthetic',
      'Zero console errors, 100% accessible keyboard controls'
    ],
    rules: [
      'HTML5, Tailwind CSS or custom CSS, React/Next.js preferred',
      'Include live demo URL (Vercel/GitHub Pages/Netlify)',
      'Include GitHub repository link'
    ],
    submissionType: 'demo',
    solvedCount: 19,
    recommendedFor: 'Frontend Enchanters'
  },
  {
    id: 'quest-owl-post-ui',
    title: 'Design the Owl Post Dispatch UI',
    category: 'Design',
    difficulty: 'Adept',
    difficultyLabel: 'Medium',
    points: 180,
    status: 'active',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Create a UI layout mockup or live component for the Owl Mail Dispatcher. Users can select carrier owls (Speed, Endurance, Stealth), attach enchanted scroll packages, and track delivery progress across the kingdom.',
    requirements: [
      'Include Owl Selection Cards with status indicators (Available, In-Flight, Resting)',
      'Enchanted package weight & distance calculator UI',
      'Gothic parchment theme with dark gold accents',
      'Provide Figma link, CodePen, or GitHub live demo'
    ],
    rules: [
      'Original designs only',
      'Must follow color palette: midnight navy, aged gold, parchment accents'
    ],
    submissionType: 'demo',
    solvedCount: 31
  },
  {
    id: 'quest-git-merge-duel',
    title: 'Git Spells: Merge Conflict Duel',
    category: 'Git',
    difficulty: 'Adept',
    difficultyLabel: 'Medium',
    points: 200,
    status: 'active',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Two wizards committed divergent branches to the main Spellbook repo! Resolve 3 complex git merge conflicts, clean git history using rebase, and sign your commit with GPG/SSH key.',
    codeSnippet: `<<<<<<< HEAD
const spell = "Expelliarmus"; // Main branch defense
=======
const spell = "Avada Kedavra"; // Dark arts attempt
>>>>>>> feature/dark-spells`,
    snippetLanguage: 'bash',
    requirements: [
      'Fork the target GitHub challenge repository',
      'Resolve 3 merge conflicts preserving main branch stability',
      'Perform interactive git rebase to collapse 5 messy commits into 2 clean commits',
      'Submit PR link showing clean merge history without conflict markers'
    ],
    rules: [
      'Do not force push to remote main directly',
      'All commit messages must follow Conventional Commits'
    ],
    submissionType: 'github',
    solvedCount: 54
  },
  {
    id: 'quest-yule-ball-poster',
    title: 'Poster for the Yule Ball',
    category: 'Creative',
    difficulty: 'Apprentice',
    difficultyLabel: 'Easy',
    points: 120,
    status: 'completed',
    deadline: 'Sept 29, 2026 • 11:59 PM',
    description:
      'Design a banner / flyer UI layout for the upcoming CHARUSAT Wizard Yule Ball event celebrating first-year wizards.',
    requirements: [
      'Includes event date, venue, dress code, and musical lineup',
      'Gothic wizard aesthetic with ambient lighting effect',
      'Exported SVG, PNG, or CSS coded layout'
    ],
    rules: [
      'High contrast text, no copyright infringement',
      'Submit image URL or GitHub repo link'
    ],
    submissionType: 'demo',
    solvedCount: 89
  },
  {
    id: 'quest-polyjuice-ast',
    title: 'Polyjuice Compiler: AST Syntax Transformer',
    category: 'Coding',
    difficulty: 'Archmage',
    difficultyLabel: 'Hard',
    points: 350,
    status: 'upcoming',
    unlockDate: 'Sept 30, 2026 • 10:00 AM',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Parse custom Wizard Script syntax (e.g. `CAST Lumos WHEN dark`) into valid JavaScript Abstract Syntax Tree nodes and evaluate runtime results.',
    requirements: [
      'Build Lexer/Tokenizer for spell keywords',
      'Construct AST parser tree',
      'Evaluate AST into executed JS output'
    ],
    rules: [
      'No third-party parser generators (Babel/Esprima allowed for comparison tests only)'
    ],
    submissionType: 'github',
    solvedCount: 0
  },
  {
    id: 'quest-spellbook-ui',
    title: 'Spellbook Component Library',
    category: 'Web',
    difficulty: 'Adept',
    difficultyLabel: 'Medium',
    points: 220,
    status: 'upcoming',
    unlockDate: 'Sept 30, 2026 • 11:00 AM',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Design 4 reusable React components for wizard apps: RuneButton, ScrollCard, ManaProgressBar, and WandTooltip.',
    requirements: [
      'TypeScript prop types',
      'Full dark theme styling with Tailwind',
      'Storybook or playground page showcase'
    ],
    rules: [
      'Accessible focus states and aria attributes'
    ],
    submissionType: 'github',
    solvedCount: 0
  },
  {
    id: 'quest-dark-arts-cli',
    title: 'Dark Arts Cyber Defence CLI',
    category: 'Coding',
    difficulty: 'Archmage',
    difficultyLabel: 'Hard',
    points: 300,
    status: 'upcoming',
    unlockDate: 'Sept 30, 2026 • 01:00 PM',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Build a CLI tool that scans codebases for hardcoded secret keys, unencrypted spell runes, and vulnerable dependencies.',
    requirements: [
      'Node.js or Python CLI binary',
      'Scans directory recursively with regex rules',
      'Outputs colorized summary report'
    ],
    rules: [
      'Must execute in < 2 seconds for 100 files'
    ],
    submissionType: 'github',
    solvedCount: 0
  },
  {
    id: 'quest-triwizard-podium',
    title: 'Triwizard Tournament Score Tracker',
    category: 'Web',
    difficulty: 'Apprentice',
    difficultyLabel: 'Easy',
    points: 130,
    status: 'completed',
    deadline: 'Sept 28, 2026 • 08:00 PM',
    description:
      'Create a real-time updating leaderboard widget tracking champions across 3 tasks with score sorting and badges.',
    requirements: [
      'Sort by total score',
      'Highlight top 3 champions with gold, silver, bronze borders',
      'Filter by house team'
    ],
    rules: [
      'Smooth CSS/Framer animations'
    ],
    submissionType: 'demo',
    solvedCount: 95
  },
  {
    id: 'quest-chamber-keys',
    title: 'Chamber of Secret Keys: AES Cipher',
    category: 'Coding',
    difficulty: 'Archmage',
    difficultyLabel: 'Hard',
    points: 280,
    status: 'upcoming',
    unlockDate: 'Sept 30, 2026 • 02:00 PM',
    deadline: 'Sept 30, 2026 • 04:20 PM',
    description:
      'Decrypt 3 enchanted cipher scrolls hidden inside the vault using AES-256-GCM decryption algorithms.',
    requirements: [
      'Decrypt payload with provided passphrase key',
      'Verify SHA-256 hash checksum',
      'Extract hidden secret chamber passcode'
    ],
    rules: [
      'Standard Web Crypto API or Node crypto'
    ],
    submissionType: 'snippet',
    solvedCount: 0
  },
  {
    id: 'quest-floo-network',
    title: 'Floo Network Shortest Path Algorithm',
    category: 'Coding',
    difficulty: 'Adept',
    difficultyLabel: 'Medium',
    points: 190,
    status: 'completed',
    deadline: 'Sept 28, 2026 • 06:00 PM',
    description:
      'Find the fastest travel route between 10 wizard fireplaces using Dijkstra\'s shortest path graph algorithm.',
    requirements: [
      'Build weighted graph of fireplace connections',
      'Calculate optimal floo powder cost path',
      'Return step-by-step itinerary'
    ],
    rules: [
      'O(E + V log V) efficiency benchmark'
    ],
    submissionType: 'snippet',
    solvedCount: 76
  },
  {
    id: 'quest-time-turner',
    title: 'Hermione\'s Time-Turner Scheduler',
    category: 'Web',
    difficulty: 'Adept',
    difficultyLabel: 'Medium',
    points: 210,
    status: 'completed',
    deadline: 'Sept 27, 2026 • 09:00 PM',
    description:
      'Build a interactive calendar timeline component that handles overlapping wizard classes across parallel time loops.',
    requirements: [
      'Visualize overlapping time blocks cleanly',
      'Conflict detection alert banner',
      'Drag-and-drop reschedule simulation'
    ],
    rules: [
      'Responsive design down to mobile screen sizes'
    ],
    submissionType: 'demo',
    solvedCount: 64
  },
  {
    id: 'quest-snitch-micro',
    title: 'Golden Snitch Micro-Interactions',
    category: 'Creative',
    difficulty: 'Apprentice',
    difficultyLabel: 'Easy',
    points: 110,
    status: 'completed',
    deadline: 'Sept 26, 2026 • 05:00 PM',
    description:
      'Design CSS/SVG flying snitch wing hover animations and interactive click feedback state.',
    requirements: [
      'Continuous fluttering wing keyframe animation',
      'Interactive hover escape movement',
      'Golden glow particle trail on click'
    ],
    rules: [
      'Pure CSS keyframes or Framer Motion'
    ],
    submissionType: 'demo',
    solvedCount: 112
  }
];

export const MOCK_PARTICIPANTS: Participant[] = [
  {
    rank: 1,
    id: 'p-1',
    name: 'Aarav Patel',
    team: 'CSPIT Gryffindor Coderz',
    house: 'Gryffindor',
    points: 1450,
    questsSolved: 8,
    streak: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80'
  },
  {
    rank: 2,
    id: 'p-2',
    name: 'Ananya Sharma',
    team: 'Ravenclaw Dev Guild',
    house: 'Ravenclaw',
    points: 1320,
    questsSolved: 7,
    streak: 4,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80'
  },
  {
    rank: 3,
    id: 'p-3',
    name: 'Rohan Mehta',
    team: 'Slytherin Hackers',
    house: 'Slytherin',
    points: 1180,
    questsSolved: 6,
    streak: 4,
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80'
  },
  {
    rank: 4,
    id: 'p-4',
    name: 'Priya Verma',
    team: 'Hufflepuff Enchanters',
    house: 'Hufflepuff',
    points: 950,
    questsSolved: 5,
    streak: 3,
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80'
  },
  {
    rank: 5,
    id: 'p-5',
    name: 'Devansh Joshi',
    team: 'CHARUSAT Wizardry 101',
    house: 'Gryffindor',
    points: 890,
    questsSolved: 5,
    streak: 3,
    avatarUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=120&q=80'
  },
  {
    rank: 6,
    id: 'p-6',
    name: 'Kavya Shah',
    team: 'Algorithmic Sorcerers',
    house: 'Ravenclaw',
    points: 810,
    questsSolved: 4,
    streak: 2
  },
  {
    rank: 7,
    id: 'p-7',
    name: 'Siddharth Nair',
    team: 'Git Club Pioneers',
    house: 'Gryffindor',
    points: 740,
    questsSolved: 4,
    streak: 3
  },
  {
    rank: 8,
    id: 'p-8',
    name: 'Riya Trivedi',
    team: 'Frontend Alchemists',
    house: 'Ravenclaw',
    points: 680,
    questsSolved: 3,
    streak: 2
  },
  {
    rank: 9,
    id: 'p-9',
    name: 'Harshil Desai',
    team: 'Cyber Dark Arts',
    house: 'Slytherin',
    points: 620,
    questsSolved: 3,
    streak: 2
  },
  {
    rank: 10,
    id: 'p-10',
    name: 'Diya Parikh',
    team: 'Code Conjurers',
    house: 'Hufflepuff',
    points: 550,
    questsSolved: 3,
    streak: 1
  },
  {
    rank: 11,
    id: 'p-11',
    name: 'Tirth Patel',
    team: 'Byte Wizards',
    house: 'Gryffindor',
    points: 480,
    questsSolved: 2,
    streak: 1
  },
  {
    rank: 12,
    id: 'p-12',
    name: 'Nisha Vora',
    team: 'CSPIT Innovators',
    house: 'Hufflepuff',
    points: 410,
    questsSolved: 2,
    streak: 1
  }
];

export const ALL_BADGES: Badge[] = [
  {
    id: 'first-spell',
    title: 'First Spell Cast',
    description: 'Submitted your very first quest solution to the Arena',
    icon: '🪄',
    rarity: 'Common'
  },
  {
    id: 'candle-master',
    title: '3-Day Candle Streak',
    description: 'Maintained active wizardry status for 3 consecutive days',
    icon: '🕯️',
    rarity: 'Rare'
  },
  {
    id: 'sorting-hat-champion',
    title: 'Sorting Hat Master',
    description: 'Successfully solved The Sorting Hat Algorithm quest',
    icon: '🧙‍♂️',
    rarity: 'Rare'
  },
  {
    id: 'archmage-slayer',
    title: 'Archmage Conqueror',
    description: 'Completed a Hard / Archmage level wizard quest',
    icon: '⚡',
    rarity: 'Epic'
  },
  {
    id: 'house-points-500',
    title: '500 House Points Club',
    description: 'Accumulated over 500 total House Points for your team',
    icon: '🏆',
    rarity: 'Epic'
  },
  {
    id: 'secret-chamber-finder',
    title: 'Chamber Seeker',
    description: 'Unlocked the secret chamber quest using the enchanted code',
    icon: '🗝️',
    rarity: 'Legendary'
  }
];
