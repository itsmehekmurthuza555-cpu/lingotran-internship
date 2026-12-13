# Quizora (Node.js version 2)

**Learn a new word every day.** A vocabulary game in English, Kannada and Spanish for Kids, Teens and Pros.
It runs on a Node.js + Express server and saves every player's progress in a Postgres database, so it works
on phones and laptops and many people can play at once.

## What's in this version

- **Title screen**: your name, language and a big START button.
- **Journey map**: three worlds (Kids land, Teens town, Pros peak), each with Easy, Medium and Hard stops.
  A star on one stop opens the next one. A mascot shows the word of the day.
- **Daily challenge**: 5 words a day. Each finished question gives 10 XP, and finishing all 5 gives a 50 XP bonus,
  once per day. The last question is a spelling question (not in Kannada).
- **Explanation after every answer**: right or wrong, the right answer, meaning, how to say it and HEAR IT.
  Nothing moves on until you press Next.
- **Results page**: stars, score, accuracy, average time, XP and level bar, badges, the words from the round,
  and Review mistakes.
- **Streaks and badges**: Streak Star (5 days), Vocab Champion (10 days), Star Hunter, Word Collector.
  Missing a day only resets the streak.
- **Sound**: recorded word audio (the original Quizora clips, slow version for Kids) and happy or "oh no" voices.
- **Top players** list on the Badges screen.

## How words are given out

- Every level has **4 sets** of words. New players take turns starting on set 1, 2, 3 and 4,
  so friends who join together get different words.
- A player **never gets the same word twice** until they have finished every word in that level.
  Then that level starts fresh.
- The server picks the words and checks the answers, so nobody can cheat, and XP can't be claimed twice.

Words live in `data/words.json` (1,080 words now: 4 sets × 10 words × 3 levels × 3 groups × 3 languages).
`tools/convert-words.js` made it from the original `lingoquest/data/questions.js` and `words.js`.
Each word can also have `pos` (part of speech), `ex` (example sentence) and `tip`. These are filled in
by the next word batches, which grow each set to 50 words.

## Run it on your laptop

You need Node.js (nodejs.org).

**Easy way:** double-click `start-quizora.bat`.

**Terminal way:**

```
cd quizora-node
npm install
npm start
```

Then open http://localhost:3000. Without a database address it saves to `data/players.json`, which is
fine for testing.

## Put it online for everyone (free)

The game runs on **Render** (free) and the data is kept on **Neon** (free Postgres that doesn't expire).
Render's own free database is deleted after 30 days, and Render's free server forgets files when it
restarts, so the data must live on Neon.

1. **Neon**: sign up at neon.tech, create a project called `quizora`, then click **Connect**, choose the
   **pooled connection** and copy the address (it starts with `postgresql://`).
2. **Render**: sign up at render.com with GitHub, click **New > Blueprint**, pick the `lingotran-internship`
   repo. Render reads `render.yaml` and sets up the `quizora` web service.
3. When Render asks for `DATABASE_URL`, paste the Neon address. Click **Apply**.
4. After a few minutes the game is live at `https://quizora-xxxx.onrender.com`. Open
   `/api/health` on that address to check it says `"store":"postgres"`.

The free Render server sleeps after 15 minutes with no players. The first visit after that takes about
a minute, and the game shows "Waking up the server…" while it waits.

## Server API

| Request | What it does |
| --- | --- |
| `POST /api/player` | New player, returns their id |
| `POST /api/me` | Player's XP, level, streak, stars, badges, today's daily |
| `POST /api/daily` | Start or continue today's daily challenge |
| `POST /api/stop` | Start a map stop (Easy, Medium or Hard) |
| `POST /api/answer` | Check one answer, give XP, return the explanation |
| `POST /api/fifty` | 50:50 power-up (once per round) |
| `POST /api/finish` | Finish a round: stars, XP, streak, badges |
| `GET /api/wod` | Word of the day |
| `GET /api/scores` | Top 10 players |
| `GET /api/health` | Is the server and database OK |

## Load test

`node tools/load-test.js 1000 200 http://localhost:3000` makes 1000 players play at once (200 at the same
moment), including double taps and double "finish" to check rewards are only given once.

Result on a Postgres database: **1000/1000 players finished, 22,000 requests, no errors, no double rewards**,
95% of requests answered in under 0.25 seconds. Every player's XP was correct, no word was repeated, and
the players were spread evenly over the 4 sets (250 each).

## Files

```
quizora-node/
  server.js            web server and API
  lib/game.js          game rules: words, answers, XP, streaks, badges
  lib/store.js         saving: Postgres (online) or a file (laptop)
  data/words.json      all words, 4 sets per level
  public/              the game: index.html, app.js, icon, video, audio, pronunciation data
  tools/               convert-words.js (makes words.json), load-test.js
  start-quizora.bat    double-click to run on Windows
render.yaml            (in the repo's main folder) Render setup
```
