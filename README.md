# 🦉 Git Club Challenge Arena — CHARUSAT Website Challenge

> **Hackathon Submission for Git Club CHARUSAT Website Challenge (Problem Statement 4: Git Club Challenge Arena)**

**Git Club Challenge Arena** is a gamified, gothic wizarding-school challenge platform designed for first-year students at **CSPIT CHARUSAT**. Participants discover coding, web design, git, and creative challenges, study problem requirements, submit solution repositories, earn House Points for their team, and climb the Hall of Wizards leaderboard.

---

## 🏰 Event Overview
- **Event**: Treasure Hunt by GIT CLUB, CSPIT, CHARUSAT
- **Target Audience**: First-Year Wizards (Teams of 3)
- **Date & Time**: 30th September 2026 • 09:10 AM – 04:20 PM
- **Venue**: CSPIT, CHARUSAT University
- **Tagline**: *"Come and solve exciting code snippets to reveal where the secret chambers take you"*

---

## 🌟 Key Features & Problem Statement 4 Mapping

### 1. 📜 Quests Arena & Discovery (`/challenges`)
- **Card Grid & Multi-Tab Filtering**: Clear separation of **Active**, **Upcoming** (with unlock dates & dimmed state), and **Completed** quests (with gold seal motifs).
- **Search & Multi-Filter**: Filter by discipline (Coding, Web, Design, Git, Creative) and difficulty (Apprentice / Easy, Adept / Medium, Archmage / Hard).
- **Realistic Problem Specs**: 14 themed challenges complete with parchment-styled code scrolls, 4-6 requirements, 4-5 rules, and reward points.

### 2. 🪄 Simulated "Cast Your Spell" Submission Flow
- **Interactive Solution Submission**: Accepts validated GitHub repository URL, live demo link, custom code snippet, and scroll notes.
- **Automated Sorting Hat Review**: 2.5-second simulated automated review state (`"The Sorting Hat is reviewing..."`) with loading animations.
- **Ascension & Rewards**: Automated points attribution, level-up trigger (`LevelUpOverlay`), Web Audio API sound chimes, confetti explosion (`ParticleEffect`), and badge unlocks.
- **Draft Persistence**: Allows saving draft solutions in `localStorage`.

### 3. 🏆 Hall of Wizards Leaderboard (`/leaderboard`)
- **Top 3 Podium**: Visual podium highlighting Gold (#1 Grandmaster), Silver (#2), and Bronze (#3) wizard teams.
- **Live Re-ranking**: Framer Motion layout animations automatically re-rank the board live when points are earned.
- **Individual & Team Toggles**: Switch between individual wizard rankings and House Chamber team scores.
- **Current User Highlight**: Highlights the logged-in user's row and displays a sticky `#N` rank bar on mobile devices.

### 4. 📊 Wizard Progress Dashboard (`/dashboard`)
- **Wizard Profile & Ascension Bar**: Level progress bar (`X / 200 XP` to next level), Candle Streak counter, total House Points.
- **Category Radar Chart**: Custom SVG radar visualization across wizard attributes (`StatRadarChart`).
- **Badge Vault**: Displays unlocked badges (First Spell, Candle Master, Sorting Hat Champion, Archmage Slayer) alongside locked challenges.
- **"What Next?" Recommendation**: Smart card dynamically recommending the optimal next quest to complete.

### 5. 🗝️ Bonus: Secret Chamber Code Unlock
- Enter secret codes (e.g. `ALOHOMORA`, `SECRET2026`) in the main arena to unlock hidden chamber quests and earn the *Chamber Seeker* badge!

---

## 🎨 Theme & Aesthetic Decisions
- **Palette**: Near-black midnight navy (`#05070f`, `#0b1226`), aged gold (`#d4a63a`, `#f3d27a`), parchment scroll cards (`#e8d9b0` accents), crimson (`#8b1a1a`) for Archmage level.
- **Typography**: Google Fonts `Cinzel` & `Cinzel Decorative` for gothic headings, combined with high-contrast `Inter` for body text.
- **Visuals**: Castle skyline vector with glowing moon, floating spark embers (`ParticleEffect`), lightning-bolt dividers, owl-post logo motif.
- **Vocabulary**: Quests (Challenges), House Points (XP), Apprentice/Adept/Archmage (Difficulty), Cast Your Spell (Submit), Hall of Wizards (Leaderboard), Candle Streak (Streak).

---

## 🛠️ Technology Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v3, Custom CSS Variables, Google Fonts
- **Animations**: Framer Motion v13, HTML5 Canvas Particle System
- **Audio**: Web Audio API Sound Synthesizer (`lib/audio.ts`)
- **State Management**: Client-side `localStorage` with SSR hydration guards
- **Deployment**: Static Export / Vercel / Netlify (Zero server dependencies or env vars required)

---

## 💻 Local Run Instructions

```bash
# 1. Clone repository & install dependencies
npm install

# 2. Run TypeScript typecheck
npm run typecheck

# 3. Run ESLint code checks
npm run lint

# 4. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🚀 Static Production Build & Deployment

```bash
# Run production build
npm run build
```

The app builds 100% statically and can be deployed directly to **Vercel**, **Netlify**, or **Cloudflare Pages** with zero environment variables needed.

---

## 🎬 5-6 Minute Demo Video Script & Walkthrough

1. **0:00 - 0:45 | Hero Landing & Theme Intro**
   - Introduce the app as **Git Club Challenge Arena** built for the CHARUSAT Website Challenge (Problem Statement 4).
   - Point out the gothic wizarding theme, castle skyline vector with glowing moon, event info strip (Sept 30, CSPIT CHARUSAT), and opt-in background music toggle.
2. **0:45 - 2:00 | Quests Vault & Detail Page**
   - Navigate to `/challenges`. Demonstrate searching for a quest and filtering by category (*Coding*, *Git*) and difficulty (*Archmage*).
   - Show tab switching between **Active**, **Upcoming** (dimmed with lock date), and **Completed** (gold seal).
   - Open a detailed quest like **"The Sorting Hat Algorithm"** (`/challenges/quest-sorting-hat`). Show problem description, parchment code scroll, requirements checklist, and rules.
3. **2:00 - 3:15 | "Cast Your Spell" Submission Flow & Level Up**
   - Click **"Begin Quest & Submit"**. Enter a valid GitHub repository link (`https://github.com/charusat/sorting-hat-algo`) and notes.
   - Click **"Cast Your Spell"** to trigger the simulated 2.5-second automated **Sorting Hat review**.
   - Watch the instant completion fanfare: +175 House Points awarded, level-up overlay modal pops up, confetti explodes on screen, and sound effects play.
4. **3:15 - 4:15 | Hall of Wizards Leaderboard**
   - Navigate to `/leaderboard`. Show top 3 podium cards (Gold, Silver, Bronze) and live re-ranked table with highlighted user row (`#1` rank).
   - Toggle between **Individual Wizards** and **House Teams**. Point out the sticky mobile rank bar (`You are ranked #1`).
5. **4:15 - 5:15 | Progress Dashboard & Secret Chamber Unlock**
   - Navigate to `/dashboard`. Highlight the XP progress bar, category radar chart (`StatRadarChart`), badge vault, and "What Next?" recommendation card.
   - Return to Home page and enter the secret code `ALOHOMORA` in the Secret Chamber box to unlock the secret chamber badge!
   - Demonstrate the **"Enter Great Hall"** modal and **"Reset Demo Data"** button to reset state cleanly for re-testing.
