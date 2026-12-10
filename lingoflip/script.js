const cards = [
  { word: "Water", meaning: "ನೀರು", say: "neeru", emoji: "💧" },
  { word: "Milk", meaning: "ಹಾಲು", say: "haalu", emoji: "🥛" },
  { word: "Food", meaning: "ಊಟ", say: "oota", emoji: "🍛" },
  { word: "House", meaning: "ಮನೆ", say: "mane", emoji: "🏠" },
  { word: "Mother", meaning: "ಅಮ್ಮ", say: "amma", emoji: "👩" },
  { word: "Friend", meaning: "ಸ್ನೇಹಿತ", say: "snehita", emoji: "🤝" },
  { word: "Book", meaning: "ಪುಸ್ತಕ", say: "pustaka", emoji: "📖" },
  { word: "Flower", meaning: "ಹೂವು", say: "hoovu", emoji: "🌸" },
  { word: "Thank you", meaning: "ಧನ್ಯವಾದ", say: "dhanyavaada", emoji: "🙏" },
  { word: "Come", meaning: "ಬಾ", say: "baa", emoji: "👋" }
];

let index = 0;
let revealed = false;
let right = 0;
let tried = 0;
let typingTimer;

const question = document.getElementById("question");
const emoji = document.getElementById("emoji");
const front = document.getElementById("front");
const back = document.getElementById("back");
const sound = document.getElementById("sound");
const typing = document.getElementById("typing");
const answer = document.getElementById("answer");
const check = document.getElementById("check");
const counter = document.getElementById("counter");
const progressBar = document.getElementById("progressBar");
const score = document.getElementById("score");

function showCard() {
  const current = cards[index];

  emoji.textContent = current.emoji;
  front.textContent = current.word;
  back.textContent = current.meaning;
  sound.textContent = current.say;
  counter.textContent = `Word ${index + 1} of ${cards.length}`;
  progressBar.style.width = ((index + 1) / cards.length) * 100 + "%";

  clearTimeout(typingTimer);
  revealed = false;
  typing.classList.add("hidden");
  answer.classList.add("hidden");
  check.classList.add("hidden");

  question.classList.add("hidden");
  setTimeout(function () {
    question.classList.remove("hidden");
  }, 50);
}

function reveal() {
  if (revealed) {
    return;
  }
  revealed = true;

  // show "typing..." first, then the answer
  typing.classList.remove("hidden");
  typingTimer = setTimeout(function () {
    typing.classList.add("hidden");
    answer.classList.remove("hidden");
    check.classList.remove("hidden");
  }, 800);
}

function nextCard() {
  index = (index + 1) % cards.length;
  showCard();
}

function prevCard() {
  index = (index - 1 + cards.length) % cards.length;
  showCard();
}

function shuffleCards() {
  // go from the last card down to the second card
  for (let i = cards.length - 1; i > 0; i--) {
    // pick a random spot from 0 to i
    let j = Math.floor(Math.random() * (i + 1));

    // swap card i and card j using temp
    let temp = cards[i];
    cards[i] = cards[j];
    cards[j] = temp;
  }

  // go back to the first card and show it
  index = 0;
  showCard();
}

function markAnswer(isRight) {
  tried++;
  if (isRight) {
    right++;
  }
  score.textContent = `Score: ${right} / ${tried}`;
  nextCard();
}

document.getElementById("flipBtn").addEventListener("click", reveal);
document.getElementById("nextBtn").addEventListener("click", nextCard);
document.getElementById("prevBtn").addEventListener("click", prevCard);
document.getElementById("shuffleBtn").addEventListener("click", shuffleCards);
document.getElementById("rightBtn").addEventListener("click", function () {
  markAnswer(true);
});
document.getElementById("wrongBtn").addEventListener("click", function () {
  markAnswer(false);
});

document.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    event.preventDefault();
    reveal();
  } else if (event.code === "ArrowRight") {
    nextCard();
  } else if (event.code === "ArrowLeft") {
    prevCard();
  }
});

showCard();