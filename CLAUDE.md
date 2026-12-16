# Project context: lingotran-internship (read this first)

This file is for any AI model that continues this project. Claude Code loads it automatically.
Owner: Mehek Murthuza (BCA student, Lingotran LaunchPad technical intern). Mentor: Harshan Aiyappa (reviews PRs).

## How to work with Mehek
- She is a beginner. Explain simply, in short casual sentences, one small step at a time.
- Give full, complete, easy code, not partial snippets.
- ASK before changing or deleting any file, and say why for each change. Never erase anything without her OK.
- Never put API keys, passwords or database links in code or on GitHub. They go in Render/Vercel settings only.
- Do practice or demo runs separately first, without touching the main repo's data.
- Never push to `main` directly. Work goes on a branch, then a pull request.

## What this repo is
All her internship work in one repo: github.com/mehekuza/lingotran-internship
Local folder: `C:\Users\Mehek Murthuza\Documents\projects\lingotran-internship`
Current branch: `task6-quizora-node` (pull request #4). Each day's work goes in a new folder here, never a new repo.

| Folder | What it is | Status |
|---|---|---|
| `about-me/` | About-me page (HTML/CSS) | Done, may be redesigned |
| `learning-log/` | Daily log, glossary, practice.js | Ongoing |
| `lingoflip/` | Chat-style Kannada flashcard app | Done, may be redesigned |
| `lingoquest/` | Quizora v1: retro arcade quiz (plain HTML/CSS/JS) | Done (Task 5) |
| `quizora-node/` | **Quizora v2**: Node.js + Express game server | **Main current work (Task 6)** |
| `quizora-voice/` | Voice Translate: React + Vite app | **Current work** |
| `render.yaml` | Render hosting setup for quizora-node | In use |
| `*.bat` | Her helper scripts to push to GitHub | Helpers |

## Quizora v2 (quizora-node) in short
- Vocabulary game in English, Kannada and Spanish for Kids, Teens and Pros.
- Tech: Node.js (>=20.19), Express 4, Postgres (`pg`) online, `data/players.json` on the laptop; MongoDB for voice history.
- Features done: title screen, journey map (3 worlds × Easy/Medium/Hard), daily challenge (5 words, XP),
  explanation after every answer, results page, streaks, badges, top players, recorded audio.
- Words: `data/words.json` (1,080 words: 4 sets × 10 words × 3 levels × 3 groups × 3 languages).
  New players start on different sets, and nobody gets the same word twice until a level is finished.
- The server picks the words and checks answers (no cheating, no double XP).
- Style: neo-brutal. Kids grape purple, Teens honey gold, Pros forest green.
- Run locally: `cd quizora-node`, `npm install`, `npm start`, then open http://localhost:3000. Tests: `npm test`.
- Key files: `server.js`, `lib/game.js` (rules), `lib/store.js` (saving), `lib/voice*.js` (voice API), `public/` (frontend).

## Voice Translate (quizora-voice)
- Speak English/Kannada/Spanish, get the translation, pronunciation, a tip and an example.
- React app on Vercel → Quizora server on Render → Google Gemini (speech-to-text + translate) → MongoDB Atlas (history).
- Gemini was chosen because Azure wasn't available to her.
- Server settings (Render): `GEMINI_API_KEY`, `MONGODB_URI`, `VOICE_APP_URL`, `ALLOWED_ORIGINS`. `VOICE_ENGINE=mock` works without keys.

## Hosting
- Game: Render free plan (`render.yaml`, branch `task6-quizora-node`). It sleeps after 15 minutes idle.
- Database: Render's free Postgres expires after 30 days, so move it to Neon (free) and update `DATABASE_URL`.
- Voice app: Vercel, root directory `quizora-voice`.

## Pending / next tasks (check with Mehek before starting any)
1. Word batches: grow each set to 50 words (English first, then Spanish, then Kannada). Fill `pos`, `ex`, `tip`.
2. Finish the Voice Translate setup: Gemini key, MongoDB Atlas, deploy to Vercel, add the Render settings.
3. Move the database to Neon before the Render free database expires.
4. Add further Quizora changes to the same PR (#4).

## Known bugs / current errors
- None recorded here yet. Mehek: add any bug you're stuck on here, so the next model knows.
