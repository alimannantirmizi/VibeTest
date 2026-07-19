# ⚔️ QuestAcademy — Learn like it's a game

A story-driven, gamified learning app. Pick a course, journey through its world chapter by
chapter, battle domain bosses, and let the coaching corner patch every knowledge gap —
explained like you're 10.

## Features

- **Choose a quest** — ships with four fully hand-built courses:
  - **AWS Solutions Architect – Associate (SAA-C03)** — rebuild the floating city of Nimbus
    (4 domains mirroring the real exam domains and weights)
  - **Claude Architect Foundations** — master the Atelier of Minds: models, the Messages
    API, prompting, caching, tools, and agents on the Claude API
  - **Azure Fundamentals (AZ-900)** — lift the Sapphire Realm into the sky (cloud concepts,
    Azure architecture & services, management & governance)
  - **Google Cloud Digital Leader** — rewire the Verdant Grid (digital transformation,
    data & AI, modernization/security/operations)

  …or **forge a quest for any topic with AI** (Gemini generates the storyline, questions,
  and coaching).
- **Storyline learning** — every concept is taught inside a narrative world, with a proper
  explanation, an explain-like-I'm-10 analogy, and key points.
- **Quizzes & challenges** — multiple choice, multi-select, matching, and ordering questions
  at core/medium/advanced difficulty, including 🪤 **gotcha questions** built around common
  misconceptions. Each domain ends in a **boss battle** of advanced questions at double XP.
- **Coaching on gaps** — miss a question and its concept lands on your coaching list; after
  the quiz you get the ELI10 re-explanation, key points, and the exact question that got you.
- **Progress bar** — always-visible HUD showing % completion to the end of the game, XP,
  and answer streak.
- **Actual play time** — the clock only ticks while you're actually playing (hidden tabs
  don't count) and is shown in the HUD, map, and victory screens.
- **Pick up where you stopped** — progress is saved continuously (position, answers, XP,
  gaps, time) and resuming drops you at the exact scene or question you left.
- **Reminders** — enable notifications and the app nudges you if you wander off mid-quest;
  unfinished quests older than a day get a "Your quest awaits!" banner on the home screen.

## Run locally

**Prerequisites:** Node.js

1. `npm install`
2. (Optional, for AI-generated courses) set `GEMINI_API_KEY` in `.env.local`
3. `npm run dev`

The built-in AWS course works fully offline with no API key.

## Scripts

- `npm run dev` — dev server on port 3000
- `npm run build` — production build
- `npm run lint` — TypeScript check

## Structure

- `src/data/` — the hand-built courses (`awsSaa`, `claudeArchitect`, `az900`,
  `gcpDigitalLeader`); courses are pure data — add your own
- `src/lib/progress.ts` — game state machine: phases, XP, gap tracking, % completion
- `src/lib/storage.ts` — localStorage persistence for progress + generated courses
- `src/lib/gemini.ts` — AI course generation + defensive validation
- `src/lib/reminders.ts` — notification + stale-quest reminder logic
- `src/screens/` — home, course map, gameplay, victory
- `src/components/questions/` — MCQ, multi-select, matching, ordering views
