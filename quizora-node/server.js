// Quizora server (Node.js + Express)
// 1. Sends the game files (in the "public" folder) to the browser
// 2. Saves the high scores in scores.json, so everyone sees the same list

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const SCORES_FILE = path.join(__dirname, 'scores.json');

app.use(express.json());                                  // lets the server read JSON sent by the game
app.use(express.static(path.join(__dirname, 'public')));  // index.html, style.css, script.js, data, assets

// Read the scores from the file (empty list if the file isn't there yet)
function readScores() {
  try {
    return JSON.parse(fs.readFileSync(SCORES_FILE, 'utf8'));
  } catch (e) {
    return [];
  }
}

// GET /api/scores -> the top 5 scores
app.get('/api/scores', function (req, res) {
  res.json(readScores());
});

// POST /api/scores -> add a new score, keep the top 5
app.post('/api/scores', function (req, res) {
  const name = String(req.body.name || 'PLAYER').slice(0, 10);
  const points = Number(req.body.points) || 0;
  const mode = String(req.body.mode || '').slice(0, 30);

  const list = readScores();
  list.push({ name: name, points: points, mode: mode });
  list.sort(function (a, b) { return b.points - a.points; });
  const top5 = list.slice(0, 5);

  fs.writeFileSync(SCORES_FILE, JSON.stringify(top5, null, 2));
  res.json(top5);
});

app.listen(PORT, function () {
  console.log('Quizora is running at http://localhost:' + PORT);
});
