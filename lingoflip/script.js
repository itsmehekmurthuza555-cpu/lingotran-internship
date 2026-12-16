// ===== the words (same as before) =====
const allWords = [
  { word: "Water", kn: "ನೀರು", say: "neeru", parts: "nee · ru", pic: "💧" },
  { word: "Milk", kn: "ಹಾಲು", say: "haalu", parts: "haa · lu", pic: "🥛" },
  { word: "Food", kn: "ಊಟ", say: "oota", parts: "oo · ta", pic: "🍛" },
  { word: "House", kn: "ಮನೆ", say: "mane", parts: "ma · ne", pic: "🏠" },
  { word: "Mother", kn: "ಅಮ್ಮ", say: "amma", parts: "am · ma", pic: "👩" },
  { word: "Friend", kn: "ಸ್ನೇಹಿತ", say: "snehita", parts: "snay · hi · ta", pic: "🤝" },
  { word: "Book", kn: "ಪುಸ್ತಕ", say: "pustaka", parts: "pus · ta · ka", pic: "📖" },
  { word: "Flower", kn: "ಹೂವು", say: "hoovu", parts: "hoo · vu", pic: "🌸" },
  { word: "Thank you", kn: "ಧನ್ಯವಾದ", say: "dhanyavaada", parts: "dhan · ya · vaa · da", pic: "🙏" },
  { word: "Come", kn: "ಬಾ", say: "baa", parts: "baa", pic: "👋" },
  { word: "Father", kn: "ಅಪ್ಪ", say: "appa", parts: "ap · pa", pic: "👨" },
  { word: "Tree", kn: "ಮರ", say: "mara", parts: "ma · ra", pic: "🌳" },
  { word: "Sun", kn: "ಸೂರ್ಯ", say: "soorya", parts: "soor · ya", pic: "☀️" },
  { word: "Dog", kn: "ನಾಯಿ", say: "naayi", parts: "naa · yi", pic: "🐶" },
  { word: "Rain", kn: "ಮಳೆ", say: "male", parts: "ma · le", pic: "🌧️" }
];
const ROUND = 10;

let questions = [];
let index = 0;
let results = []; // true / false for each question
let answered = false;

const $ = (id) => document.getElementById(id);

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function show(id) {
  ["home", "quiz", "results"].forEach((s) => $(s).classList.add("hidden"));
  $(id).classList.remove("hidden");
  window.scrollTo(0, 0);
}

function getBest() {
  try { return Number(localStorage.getItem("lingoflipBest")) || 0; } catch (e) { return 0; }
}
function setBest(n) {
  try { localStorage.setItem("lingoflipBest", n); } catch (e) {}
}

// ===== start =====
function startGame() {
  questions = shuffle([...allWords]).slice(0, ROUND);
  index = 0;
  results = [];
  show("quiz");
  showQuestion();
}

// ===== progress dots =====
function drawDots() {
  $("dots").innerHTML = questions.map((q, i) => {
    let cls = "";
    if (i < results.length) cls = results[i] ? "ok" : "no";
    else if (i === index) cls = "now";
    return `<i class="${cls}"></i>`;
  }).join("");
}

// ===== one question =====
function showQuestion() {
  const q = questions[index];
  answered = false;

  $("card").classList.remove("flipped");
  $("pic").textContent = q.pic;
  $("word").textContent = q.word;
  $("nextBtn").classList.add("hidden");
  drawDots();

  const wrong = shuffle(allWords.filter((w) => w.word !== q.word)).slice(0, 3);
  const choices = shuffle([q, ...wrong]);

  $("opts").innerHTML = "";
  choices.forEach((c) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.innerHTML = `<b>${c.kn}</b><small>${c.say}</small>`;
    b.addEventListener("click", () => pick(b, c));
    $("opts").appendChild(b);
  });
}

// ===== check answer + flip the card =====
function pick(btn, choice) {
  if (answered) return;
  answered = true;

  const q = questions[index];
  const right = choice.word === q.word;
  results.push(right);

  $("opts").querySelectorAll(".opt").forEach((b, i) => {
    b.disabled = true;
    const isAnswer = b.querySelector("b").textContent === q.kn;
    if (isAnswer) b.classList.add("right");
    else if (b !== btn) b.classList.add("dim");
  });
  if (!right) btn.classList.add("wrong");

  $("big").textContent = q.kn;
  $("roman").textContent = q.say;
  $("parts").textContent = q.parts;
  $("badge").textContent = right ? "Got it" : "Not quite";
  $("badge").className = "badge " + (right ? "ok" : "no");

  $("card").classList.add("flipped");
  drawDots();

  $("nextBtn").textContent = index === questions.length - 1 ? "See results" : "Next";
  $("nextBtn").classList.remove("hidden");
}

function next() {
  index++;
  if (index >= questions.length) endGame();
  else showQuestion();
}

// ===== results =====
function endGame() {
  const score = results.filter(Boolean).length;
  $("final").textContent = score;

  let msg = "Good start, keep flipping";
  if (score === 10) msg = "Perfect round!";
  else if (score >= 7) msg = "Great job!";
  else if (score >= 4) msg = "Nice, you're getting there";
  $("msg").textContent = msg;

  if (score > getBest()) {
    setBest(score);
    $("newBest").classList.remove("hidden");
  } else {
    $("newBest").classList.add("hidden");
  }
  $("bestHome").textContent = getBest();

  $("review").innerHTML = questions.map((q, i) => `
    <button class="mini ${results[i] ? "" : "miss"}" aria-label="${q.word}">
      <div class="in">
        <div class="f"><b>${q.word}</b><small>${results[i] ? "got it" : "practise"}</small></div>
        <div class="f"><b>${q.kn}</b><small>${q.say}</small></div>
      </div>
    </button>`).join("");

  $("review").querySelectorAll(".mini").forEach((m) =>
    m.addEventListener("click", () => m.classList.toggle("open"))
  );

  show("results");
}

// ===== buttons =====
$("bestHome").textContent = getBest();
$("playBtn").addEventListener("click", startGame);
$("againBtn").addEventListener("click", startGame);
$("homeBtn").addEventListener("click", () => show("home"));
$("quitBtn").addEventListener("click", () => show("home"));
$("nextBtn").addEventListener("click", next);
