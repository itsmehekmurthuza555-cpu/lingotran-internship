# Quizora (Node.js version)

**Your daily dose of knowledge.** The same retro arcade word quiz as `lingoquest/`
(English, Kannada and Spanish, with audio), now running on a **Node.js + Express** server.

My mentor asked me to rebuild Quizora with Node.js and keep the pronunciation feature.
(Replit's free plan no longer lets you create projects, so I built and ran it locally in VS Code.)

## What's new

- `server.js` sends the game to the browser, so the HEAR IT sounds work without Live Server.
- **Shared high scores**: scores are saved on the server in `scores.json`,
  so everyone who plays on the same server sees the same top 5.
  - `GET /api/scores` gives the top 5
  - `POST /api/scores` adds a new score

Everything else (3 languages, Kids/Teens/Pros, levels, timer, 50:50, hear it, how to say it) works the same.

## How to run it

You need Node.js installed (nodejs.org).

**Easy way:** double-click `start-quizora.bat`. It installs Express, starts the server and opens the game.

**Terminal way:**

```
cd quizora-node
npm install
npm start
```

Then open http://localhost:3000

## Files

```
quizora-node/
  server.js          the Node.js server (game files + high scores API)
  package.json       project info and the Express package
  start-quizora.bat  double-click to run on Windows
  public/            the game (same as lingoquest/, but high scores use the server)
    index.html, style.css, script.js
    data/            questions, words, pronunciation
    assets/          audio clips and the how-to-play video
```

`node_modules/` and `scores.json` are made when you run it, so they are not on GitHub.
