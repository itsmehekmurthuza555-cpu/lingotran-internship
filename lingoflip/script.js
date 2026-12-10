// ===== all the words =====
const allWords = [
  { word: "Water", meaning: "ನೀರು", say: "neeru", sound: "nee · ru", emoji: "💧" },
  { word: "Milk", meaning: "ಹಾಲು", say: "haalu", sound: "haa · lu", emoji: "🥛" },
  { word: "Food", meaning: "ಊಟ", say: "oota", sound: "oo · ta", emoji: "🍛" },
  { word: "House", meaning: "ಮನೆ", say: "mane", sound: "ma · ne", emoji: "🏠" },
  { word: "Mother", meaning: "ಅಮ್ಮ", say: "amma", sound: "am · ma", emoji: "👩" },
  { word: "Friend", meaning: "ಸ್ನೇಹಿತ", say: "snehita", sound: "snay · hi · ta", emoji: "🤝" },
  { word: "Book", meaning: "ಪುಸ್ತಕ", say: "pustaka", sound: "pus · ta · ka", emoji: "📖" },
  { word: "Flower", meaning: "ಹೂವು", say: "hoovu", sound: "hoo · vu", emoji: "🌸" },
  { word: "Thank you", meaning: "ಧನ್ಯವಾದ", say: "dhanyavaada", sound: "dhan · ya · vaa · da", emoji: "🙏" },
  { word: "Come", meaning: "ಬಾ", say: "baa", sound: "baa", emoji: "👋" },
  { word: "Father", meaning: "ಅಪ್ಪ", say: "appa", sound: "ap · pa", emoji: "👨" },
  { word: "Tree", meaning: "ಮರ", say: "mara", sound: "ma · ra", emoji: "🌳" },
  { word: "Sun", meaning: "ಸೂರ್ಯ", say: "soorya", sound: "soor · ya", emoji: "☀️" },
  { word: "Dog", meaning: "ನಾಯಿ", say: "naayi", sound: "naa · yi", emoji: "🐶" },
  { word: "Rain", meaning: "ಮಳೆ", say: "male", sound: "ma · le", emoji: "🌧️" }
];

const QUESTIONS_PER_GAME = 10;
const SECONDS_PER_QUESTION = 10;

// ===== game variables =====
let questions = [];
let index = 0;
let score = 0;
let lives = 3;
let streak = 0;
let bestStreak = 0;
let correctCount = 0;
let missed = [];
let answered = false;
let timeLeft = 0;
let timer;
let hintUsed = false;

// ===== grab elements from the page =====
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const livesText = document.getElementById("lives");
const counterText = document.getElementById("counter");
const scoreText = document.getElementById("score");
const streakText = document.getElementById("streak");
const progressBar = document.getElementById("progressBar");
const timerBar = document.getElementById("timerBar");
const emoji = document.getElementById("emoji");
const wordText = document.getElementById("word");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const feedbackText = document.getElementById("feedbackText");
const sayBox = document.getElementById("sayBox");
const hintBtn = document.getElementById("hintBtn");


// ===== helper: shuffle an array (same trick as before!) =====
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

// ===== helper: show only one screen =====
function showScreen(screen) {
  startScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

// ===== best score (saved in the browser) =====
function getBest() {
  return Number(localStorage.getItem("lingoflipBest")) || 0;
}

document.getElementById("bestStart").textContent = getBest();


// ===== start a new game =====
function startGame() {
  questions = shuffle([...allWords]).slice(0, QUESTIONS_PER_GAME);
  index = 0;
  score = 0;
  lives = 3;
  streak = 0;
  bestStreak = 0;
  correctCount = 0;
  missed = [];
  hintUsed = false;
  updateHintButton();

  showScreen(gameScreen);
  showQuestion();
}


// ===== show one question =====
function showQuestion() {
  const current = questions[index];
  answered = false;

  emoji.textContent = current.emoji;
  wordText.textContent = current.word;
  counterText.textContent = `${index + 1} / ${questions.length}`;
  progressBar.style.width = (index / questions.length) * 100 + "%";
  livesText.textContent = "❤️".repeat(lives) + "🤍".repeat(3 - lives);
  scoreText.textContent = `⭐ ${score}`;
  feedback.classList.add("hidden");
  sayBox.classList.add("hidden");
  hintBtn.classList.remove("hidden");

  // make 4 choices: 1 right + 3 wrong
  const wrongOnes = shuffle(allWords.filter(function (w) {
    return w.word !== current.word;
  })).slice(0, 3);
  const choices = shuffle([current, ...wrongOnes]);

  // create the buttons
  optionsBox.innerHTML = "";
  choices.forEach(function (choice, i) {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = `
      <span class="key">${i + 1}</span>
      <span class="kn">${choice.meaning}</span>
      <span class="say">${choice.say}</span>
    `;
    btn.addEventListener("click", function () {
      checkAnswer(btn, choice);
    });
    optionsBox.appendChild(btn);
  });

  startTimer();
}


// ===== countdown timer =====
function startTimer() {
  clearInterval(timer);
  timeLeft = SECONDS_PER_QUESTION;
  timerBar.style.width = "100%";
  timerBar.style.background = "#4ade80";

  timer = setInterval(function () {
    timeLeft -= 0.1;
    timerBar.style.width = (timeLeft / SECONDS_PER_QUESTION) * 100 + "%";

    // colour changes as time runs out
    if (timeLeft < 3) {
      timerBar.style.background = "#fb7185";
    } else if (timeLeft < 6) {
      timerBar.style.background = "#facc15";
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      checkAnswer(null, null); // time's up = wrong
    }
  }, 100);
}


// ===== check the answer =====
function checkAnswer(button, choice) {
  if (answered) return;
  answered = true;
  clearInterval(timer);

  const current = questions[index];
  const buttons = optionsBox.querySelectorAll(".option");

  // lock all buttons and show the right one in green
  buttons.forEach(function (btn) {
    btn.disabled = true;
    if (btn.querySelector(".kn").textContent === current.meaning) {
      btn.classList.add("correct");
    }
  });

  if (choice && choice.word === current.word) {
    // RIGHT
    streak++;
    correctCount++;
    if (streak > bestStreak) bestStreak = streak;

    const bonus = Math.round(timeLeft); // faster = more points
    const points = 10 + bonus + (streak - 1) * 2;
    score += points;

    feedbackText.textContent = `Correct! +${points} 🎉`;
    feedbackText.style.color = "#15803d";
    playSound(true);
    confetti(15);
  } else {
    // WRONG (or time ran out)
    streak = 0;
    lives--;
    missed.push(current);
    if (button) button.classList.add("wrong");

    feedbackText.textContent = button
      ? `Oops! It's ${current.meaning} (${current.say})`
      : `⏰ Time's up! It's ${current.meaning} (${current.say})`;
    feedbackText.style.color = "#be123c";
    playSound(false);
  }

  streakText.textContent = streak >= 2 ? `🔥 ${streak} in a row!` : "Keep going!";
  scoreText.textContent = `⭐ ${score}`;
  livesText.textContent = "❤️".repeat(lives) + "🤍".repeat(3 - lives);
  hintBtn.classList.add("hidden");
  feedback.classList.remove("hidden");
}


// ===== go to next question (or end) =====
function nextQuestion() {
  index++;

  if (lives <= 0 || index >= questions.length) {
    endGame();
  } else {
    showQuestion();
  }
}


// ===== results screen =====
function endGame() {
  progressBar.style.width = "100%";
  showScreen(endScreen);

  document.getElementById("finalScore").textContent = score;
  document.getElementById("finalCorrect").textContent = `${correctCount}/${questions.length}`;
  document.getElementById("finalStreak").textContent = bestStreak;

  // title + emoji depending on how you did
  const trophy = document.getElementById("trophy");
  const endTitle = document.getElementById("endTitle");

  if (lives <= 0) {
    trophy.textContent = "💔";
    endTitle.textContent = "Out of lives!";
  } else if (correctCount === questions.length) {
    trophy.textContent = "🏆";
    endTitle.textContent = "Perfect score!";
  } else if (correctCount >= 7) {
    trophy.textContent = "🌟";
    endTitle.textContent = "Great job!";
  } else {
    trophy.textContent = "💪";
    endTitle.textContent = "Nice try!";
  }

  // new best score?
  const newBest = document.getElementById("newBest");
  if (score > getBest()) {
    localStorage.setItem("lingoflipBest", score);
    newBest.classList.remove("hidden");
    confetti(80);
  } else {
    newBest.classList.add("hidden");
  }
  document.getElementById("bestStart").textContent = getBest();

  // list the words you got wrong
  const practiceBox = document.getElementById("practiceBox");
  const practiceList = document.getElementById("practiceList");
  practiceList.innerHTML = "";

  if (missed.length > 0) {
    practiceBox.classList.remove("hidden");
    missed.forEach(function (w) {
      practiceList.innerHTML += `
        <div class="practice-item">
          <span>${w.emoji} ${w.word}</span>
          <span><b>${w.meaning}</b> · ${w.say}</span>
        </div>
      `;
    });
  } else {
    practiceBox.classList.add("hidden");
  }
}


// ===== show how to say the word =====
function showHowToSay() {
  const current = questions[index];
  sayBox.innerHTML = `
    <span class="say-big">${current.sound}</span>
    <span class="say-tip">Say it slowly, one part at a time 🙂</span>
  `;
  sayBox.classList.remove("hidden");
}


// ===== 50/50 hint: hide 2 wrong answers (once per game) =====
function useHint() {
  if (answered || hintUsed) return;
  hintUsed = true;

  const current = questions[index];
  const buttons = optionsBox.querySelectorAll(".option");
  let removed = 0;

  buttons.forEach(function (btn) {
    const isRight = btn.querySelector(".kn").textContent === current.meaning;
    if (!isRight && removed < 2) {
      btn.disabled = true;
      btn.classList.add("gone");
      removed++;
    }
  });

  updateHintButton();
}

function updateHintButton() {
  hintBtn.disabled = hintUsed;
  hintBtn.textContent = hintUsed ? "💡 Hint used" : "💡 50/50 hint (1 left)";
}


// ===== little beep sounds =====
function playSound(isRight) {
  const audio = new (window.AudioContext || window.webkitAudioContext)();
  const beep = audio.createOscillator();
  const volume = audio.createGain();

  beep.connect(volume);
  volume.connect(audio.destination);

  beep.frequency.value = isRight ? 660 : 200;
  volume.gain.value = 0.1;

  beep.start();
  beep.stop(audio.currentTime + (isRight ? 0.15 : 0.3));
}


// ===== confetti =====
function confetti(amount) {
  const colours = ["#a78bfa", "#f472b6", "#7dd3fc", "#facc15", "#4ade80"];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colours[Math.floor(Math.random() * colours.length)];
    piece.style.animationDuration = Math.random() * 2 + 1.5 + "s";
    document.body.appendChild(piece);

    // remove it after it falls
    setTimeout(function () {
      piece.remove();
    }, 4000);
  }
}


// ===== floating kannada letters in the background =====
function makeLetters() {
  const letters = "ಅಆಇಈಉಕಗಚಜಟತದನಪಬಮಯರಲವಸಹ";
  const box = document.getElementById("letters");

  for (let i = 0; i < 18; i++) {
    const span = document.createElement("span");
    span.className = "letter";
    span.textContent = letters[Math.floor(Math.random() * letters.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.fontSize = Math.random() * 30 + 20 + "px";
    span.style.animationDuration = Math.random() * 10 + 12 + "s";
    span.style.animationDelay = -Math.random() * 20 + "s";
    box.appendChild(span);
  }
}

makeLetters();


// ===== buttons =====
document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("againBtn").addEventListener("click", startGame);
document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("sayBtn").addEventListener("click", showHowToSay);
hintBtn.addEventListener("click", useHint);

// ===== keyboard: 1-4 to answer, H for hint, Enter for next =====
document.addEventListener("keydown", function (event) {
  if (gameScreen.classList.contains("hidden")) return;

  const buttons = optionsBox.querySelectorAll(".option");

  if (!answered && event.key >= "1" && event.key <= "4") {
    buttons[Number(event.key) - 1].click();
  } else if (!answered && (event.key === "h" || event.key === "H")) {
    useHint();
  } else if (answered && event.key === "Enter") {
    event.preventDefault();
    nextQuestion();
  }
});
