
const LANG_NAMES = {en:'ENGLISH', kn:'KANNADA', es:'SPANISH'};
const GROUP_NAMES = {kids:'KIDS', teens:'TEENS', pros:'PROS'};
const LEVEL_NAMES = {easy:'EASY', medium:'MEDIUM', hard:'HARD'};
const TIME_PER_QUESTION = 15;

let player = 'PLAYER';
let lang = 'en';
let group = '';
let level = '';
let setNumber = 0;
let quiz = [];        // the 10 questions for this round
let current = 0;
let score = 0;        // right answers out of 10
let points = 0;       // arcade points
let streak = 0;
let mistakes = [];
let fiftyUsed = false;
let timer = null;
let timeLeft = 0;
let soundOn = true;

function $(id){ return document.getElementById(id); }

function shuffle(list){
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Each player group has its own colours and background (see THEMES in the style)
function setTheme(name){
  if (name) document.body.dataset.group = name;
  else delete document.body.dataset.group;
  makeScene();
}

function showScreen(id){
  stopTimer();
  // Home, language and player screens use the home look
  if (['titleScreen','demoScreen','langScreen','groupScreen'].includes(id)) setTheme(null);
  // Stop the demo video when leaving its page
  if (id !== 'demoScreen') $('demoVideo').pause();
  ['titleScreen','demoScreen','langScreen','groupScreen','levelScreen','quizScreen','resultScreen'].forEach(function(s){
    $(s).classList.toggle('hidden', s !== id);
  });
  $('backBtn').classList.toggle('hidden', id === 'titleScreen');
  window.scrollTo(0, 0);
}

// Saving in the browser (wrapped in try so it never breaks the game)
function load(key, fallback){
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch(e) { return fallback; }
}
function save(key, value){
  try { localStorage.setItem(key, JSON.stringify(value)); } catch(e) {}
}

// ===== 5. SOUND (8-bit beeps) =====
let audio = null;
function beep(freq, length, delay){
  if (!soundOn) return;
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    const start = audio.currentTime + (delay || 0);
    const osc = audio.createOscillator();
    const vol = audio.createGain();
    osc.type = 'square';
    osc.frequency.value = freq;
    vol.gain.setValueAtTime(0.06, start);
    vol.gain.exponentialRampToValueAtTime(0.001, start + length);
    osc.connect(vol);
    vol.connect(audio.destination);
    osc.start(start);
    osc.stop(start + length);
  } catch(e) {}
}
function soundClick(){ beep(440, 0.06); }
function soundTick(){ beep(880, 0.04); }
function soundRight(){ beep(660, 0.08); beep(880, 0.12, 0.08); }
function soundWrong(){ beep(200, 0.15); beep(140, 0.2, 0.15); }
function soundWin(){ [523, 659, 784, 1046].forEach(function(f, i){ beep(f, 0.12, i * 0.12); }); }
function soundOver(){ [392, 330, 262, 196].forEach(function(f, i){ beep(f, 0.18, i * 0.18); }); }

// ===== 6. MAKING QUESTIONS =====
// Every question becomes the same simple shape:
// { text, options, answer, word (to spell), sound (how Kannada sounds), picture }

// How a word is shown in the answers. Kannada also shows how it sounds.
function showWord(entry){
  if (lang === 'kn') return entry[1] + ' (' + entry[2] + ')';
  return entry[3];
}
function rawWord(entry){
  return lang === 'kn' ? entry[1] : entry[3];
}

// English questions (from the QUESTIONS list)
function makeEnglishQuestion(item){
  const oneWord = !item[0].includes(' ');
  // The word to spell: the asked word ("brave", or the word in quotes),
  // but the answer for "opposite" and "called a..." questions
  const quoted = item[0].match(/"([^"]+)"/);
  let word = item[1];
  if (oneWord) word = item[0];
  else if (quoted && !item[0].includes('opposite')) word = quoted[1];
  return {
    text: oneWord ? 'What does "' + item[0] + '" mean?' : item[0],
    options: item.slice(1),
    answer: item[1],
    word: word,
    wordLang: 'en',
    sound: '',
    ask: oneWord ? {text: item[0], lang: 'en'} : (quoted ? {text: quoted[1], lang: 'en'} : null)
  };
}

// Kannada / Spanish questions (from the WORDS list), two styles mixed
function makeWordQuestion(entry, set, style){
  const others = shuffle(set.filter(function(e){ return e !== entry; })).slice(0, 3);
  const q = {word: rawWord(entry), wordLang: lang, sound: lang === 'kn' ? entry[2] : ''};
  if (style === 0) {
    q.ask = {text: rawWord(entry), lang: lang};
    q.text = 'What does "' + showWord(entry) + '" mean?';
    q.answer = entry[0];
    q.options = [entry[0]].concat(others.map(function(e){ return e[0]; }));
  } else {
    q.ask = {text: entry[0], lang: 'en'};
    q.text = 'What is "' + entry[0] + '" in ' + LANG_NAMES[lang].charAt(0) + LANG_NAMES[lang].slice(1).toLowerCase() + '?';
    q.answer = showWord(entry);
    q.options = [q.answer].concat(others.map(showWord));
  }
  return q;
}

// Picture questions: show a pixel drawing, pick the right word
function makePictureQuestion(pic, allPics){
  const others = shuffle(allPics.filter(function(p){ return p !== pic; })).slice(0, 3);
  const name = function(p){ return lang === 'en' ? p[0] : showWord(p); };
  return {
    text: lang === 'en' ? 'What does this picture show?' : 'What is this in ' + (lang === 'kn' ? 'Kannada' : 'Spanish') + '?',
    picture: pic[4],
    answer: name(pic),
    options: [name(pic)].concat(others.map(name)),
    word: lang === 'en' ? pic[0] : rawWord(pic),
    wordLang: lang,
    sound: lang === 'kn' ? pic[2] : '',
    ask: null          // no speaker here: it would give the answer away
  };
}

// Builds one round: 8 questions from the set + 2 picture questions
function buildRound(){
  const bank = lang === 'en' ? QUESTIONS : WORDS;
  const sets = bank[group][level];
  const key = 'quizora-v2-set-' + lang + '-' + group + '-' + level;
  setNumber = load(key, Math.floor(Math.random() * sets.length)) % sets.length;
  save(key, setNumber + 1);

  const set = sets[setNumber];
  const round = shuffle(set).slice(0, 8).map(function(item, i){
    return lang === 'en' ? makeEnglishQuestion(item) : makeWordQuestion(item, set, i % 2);
  });
  const pics = PICTURES[level];
  shuffle(pics).slice(0, 2).forEach(function(pic){
    const spot = Math.floor(Math.random() * (round.length + 1));
    round.splice(spot, 0, makePictureQuestion(pic, pics));
  });
  return round;
}

// Draw a pixel picture as an SVG
function drawPicture(rows){
  let rects = '';
  rows.forEach(function(row, y){
    row.split('').forEach(function(ch, x){
      if (PIXEL_COLORS[ch]) rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + PIXEL_COLORS[ch] + '"/>';
    });
  });
  return '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">' + rects + '</svg>';
}

// ===== 7. HEAR IT + HOW TO SAY IT =====
// Audio works on every device:
//  - English and Spanish use the device's own voice when it has one (sounds most natural)
//  - otherwise, and always for Kannada, the game plays its own recorded clips
//    from assets/audio-en.mp3, audio-kn.mp3 and audio-es.mp3 (positions are in AUDIO_CLIPS)
const VOICE_CODE = {en: 'en', kn: 'kn', es: 'es'};
const RATE = {kids: 0.7, teens: 0.9, pros: 1.0};   // speaking speed for each group
const sprites = {};                                  // loaded audio files
let playing = null;

function getAudio(){
  if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
  return audio;
}

function deviceVoice(l){
  if (l === 'kn' || !('speechSynthesis' in window)) return null;
  return speechSynthesis.getVoices().find(function(v){
    return v.lang.toLowerCase().replace('_', '-').startsWith(VOICE_CODE[l]);
  }) || null;
}

// The address of an audio file, worked out from the page's own address
// (more reliable than a short name inside some website frames)
function audioUrl(l){
  return new URL('assets/audio-' + l + '.mp3', location.href).href;
}

// Load (once) the audio file of a language.
// Gives back {buffer} (Web Audio) or, as a backup, {element} (a normal <audio> player)
function loadSprite(l){
  if (!sprites[l]) {
    const url = audioUrl(l);
    sprites[l] = fetch(url)
      .then(function(r){
        if (!r.ok) throw new Error('file not found (' + r.status + ')');
        return r.arrayBuffer();
      })
      .then(function(data){
        return new Promise(function(ok, fail){ getAudio().decodeAudioData(data, ok, fail); });
      })
      .then(function(buffer){ return {buffer: buffer}; })
      .catch(function(){
        // Backup: let the browser's own audio player handle the file
        return new Promise(function(ok, fail){
          const el = new Audio();
          el.preload = 'auto';
          el.addEventListener('canplay', function(){ ok({element: el}); }, {once: true});
          el.addEventListener('error', function(){ fail(new Error('the sound file could not load')); }, {once: true});
          el.src = url;
          el.load();
        });
      });
    sprites[l].catch(function(){ sprites[l] = null; });
  }
  return sprites[l];
}

// Shows what the sound is doing on a text button (HEAR IT / SLOW)
function soundStatus(btn, text){
  if (!btn || btn.querySelector('svg') || btn.classList.contains('lb')) return;
  if (!btn.dataset.label) btn.dataset.label = btn.textContent;
  btn.textContent = text || btn.dataset.label;
}

function showSoundProblem(msg){
  $('soundNote').textContent = msg ? 'Sound problem: ' + msg + '. Try refreshing the page.' : '';
}

// Play one clip from a language's audio file
function playClip(l, clip, btn){
  const ctx = getAudio();
  if (ctx.state === 'suspended') ctx.resume();
  soundStatus(btn, 'LOADING...');
  loadSprite(l).then(function(sound){
    if (playing) { try { if (playing.stop) playing.stop(); else playing.pause(); } catch(e) {} }
    if (sound.buffer) {
      playing = ctx.createBufferSource();
      playing.buffer = sound.buffer;
      playing.connect(ctx.destination);
      playing.start(0, clip[0], clip[1]);
    } else {
      const el = sound.element;
      el.currentTime = clip[0];
      el.play().catch(function(e){ showSoundProblem(e.message); });
      playing = el;
      setTimeout(function(){ if (playing === el) el.pause(); }, clip[1] * 1000 + 80);
    }
    showSoundProblem('');
    soundStatus(btn, 'PLAYING');
    setTimeout(function(){ soundStatus(btn, null); }, Math.max(700, clip[1] * 1000 + 200));
  }).catch(function(err){
    soundStatus(btn, null);
    showSoundProblem(err.message);
  });
}

// Say a word (or a letter / part of a word) out loud
function hear(text, l, slow, isPart, btn){
  const clips = AUDIO_CLIPS[l];
  let key = isPart ? 'L:' + text : text;
  // Kids hear the slow clip by default, everyone hears it with the SLOW button
  if (!isPart && (slow || group === 'kids') && clips[key + '|slow']) key += '|slow';
  const clip = clips[key];

  const voice = deviceVoice(l);
  if (voice) {
    const say = new SpeechSynthesisUtterance(isPart ? text.toLowerCase() : text);
    say.voice = voice;
    say.lang = voice.lang;
    say.rate = slow ? 0.6 : RATE[group] || 0.9;
    let started = false;
    say.onstart = function(){ started = true; soundStatus(btn, 'PLAYING'); };
    say.onend = function(){ soundStatus(btn, null); };
    // Some laptops list a voice but stay silent: if nothing starts soon, play our own clip
    setTimeout(function(){
      if (!started && clip) { speechSynthesis.cancel(); playClip(l, clip, btn); }
    }, 1200);
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    // a short pause after cancel() avoids a Chrome bug where the next word is skipped
    setTimeout(function(){ speechSynthesis.speak(say); }, 60);
    return;
  }
  if (clip) playClip(l, clip, btn);
}

// Start loading the clips a round may need, so the first tap plays at once
function preloadAudio(){
  if (lang === 'kn') loadSprite('kn');
  if (!deviceVoice(lang)) loadSprite(lang);
  if (lang !== 'en' && !deviceVoice('en')) loadSprite('en');
}

function canHear(text, l){
  return !!(deviceVoice(l) || (AUDIO_CLIPS[l] && AUDIO_CLIPS[l][text]));
}

// Simple fallback: letters joined with " - ", "/" between words
function spellOut(word){
  return Array.from(word).map(function(p){ return p === ' ' ? '/' : p.toUpperCase(); })
    .join(' - ').replace(/ - \/ - /g, '   /   ');
}

function makeEl(tag, cls, text){
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}

// "eg", "zaws", "tid" + loud part 1  ->  "eg-ZAWS-tid"
function joinParts(parts, loud, caps){
  return parts.map(function(p, i){ return caps && i === loud ? p.toUpperCase() : p; })
    .join('-').replace(/-\/-/g, ' / ');
}

const BLOCK_COLORS = ['#ff8fab', '#ffe066', '#8ce99a', '#a5d8ff', '#ffc078', '#d0bfff'];

function showHelp(q){
  const info = PRONOUNCE[q.wordLang] && PRONOUNCE[q.wordLang][q.word];
  if (!info && q.word.length > 22) return;     // too long to spell out nicely
  const body = $('helpBody');
  body.innerHTML = '';
  const l = q.wordLang;
  const hasStress = l !== 'kn' && info && info.stress >= 0;

  if (!info) {
    $('helpTitle').textContent = 'HOW TO SPELL IT';
    body.appendChild(makeEl('p', 'help-spell', spellOut(q.word) + (q.sound ? '   (' + q.sound + ')' : '')));
  } else if (group === 'kids') {
    // KIDS: big coloured blocks, tap one to hear it
    $('helpTitle').textContent = "LET'S SPELL IT! TAP A BLOCK";
    const row = makeEl('div', 'blocks-row');
    const units = l === 'en' ? Array.from(q.word) : info.syl;
    let colour = 0;
    units.forEach(function(u, i){
      if (u === ' ' || u === '/') { row.appendChild(makeEl('span', 'block-gap')); return; }
      const btn = makeEl('button', 'lb' + (l === 'kn' ? ' kn' : ''));
      btn.style.background = BLOCK_COLORS[colour++ % BLOCK_COLORS.length];
      btn.appendChild(makeEl('span', '', l === 'en' ? u.toUpperCase() : u));
      if (l === 'kn') btn.appendChild(makeEl('small', '', info.say[i]));
      const canTap = /[a-z]/i.test(u) || l !== 'en';
      if (canTap) btn.addEventListener('click', function(){
        hear(l === 'en' ? u.toUpperCase() : u, l, false, true, btn);
      });
      row.appendChild(btn);
    });
    body.appendChild(row);
    const parts = l === 'en' ? info.say : (l === 'kn' ? info.say : info.say);
    body.appendChild(makeEl('p', 'help-line', 'Say it: ' + joinParts(parts, -1, false)));
  } else {
    // TEENS and PROS: parts of the word, loud part highlighted
    $('helpTitle').textContent = group === 'pros' ? 'PRONUNCIATION' : 'SAY IT IN PARTS';
    const row = makeEl('div', 'chips');
    info.syl.forEach(function(s, i){
      if (s === '/') { row.appendChild(makeEl('span', 'block-gap')); return; }
      const chip = makeEl('span', 'chip' + (hasStress && i === info.stress ? ' loud' : '') + (l === 'kn' ? ' kn' : ''));
      chip.appendChild(makeEl('span', '', hasStress && i === info.stress ? s.toUpperCase() : s));
      if (l === 'kn') chip.appendChild(makeEl('small', '', info.say[i]));
      row.appendChild(chip);
    });
    body.appendChild(row);
    if (l !== 'kn') body.appendChild(makeEl('p', 'help-line', 'Spelling: ' + spellOut(q.word)));
    body.appendChild(makeEl('p', 'help-line', 'Sounds like: ' + joinParts(info.say, info.sayStress, l !== 'kn')));
    if (group === 'pros') {
      const notes = [];
      if (l === 'en' && info.sayStress >= 0 && info.say.length > 1) notes.push('Say the part in CAPITALS louder.');
      if (l === 'es' && info.rule) notes.push(info.rule);
      if (l === 'kn') (info.notes || []).forEach(function(n){ notes.push(n); });
      notes.forEach(function(n){ body.appendChild(makeEl('p', 'help-note', n)); });
      if (info.ex) body.appendChild(makeEl('p', 'help-ex', 'Example: "' + info.ex + '"'));
    }
  }

  const can = canHear(q.word, l);
  $('hearBtn').classList.toggle('hidden', !can);
  $('slowBtn').classList.toggle('hidden', !can);
  $('hearBtn').onclick = function(){ hear(q.word, l, false, false, $('hearBtn')); };
  $('slowBtn').onclick = function(){ hear(q.word, l, true, false, $('slowBtn')); };
  $('help').classList.remove('hidden');
}

// ===== 8. TITLE SCREEN =====
// Each letter of QUIZORA waves. Click a letter to make it spin.
'QUIZORA'.split('').forEach(function(letter, i){
  const span = document.createElement('span');
  span.textContent = letter;
  span.style.animationDelay = (i * 0.12) + 's';
  span.addEventListener('click', function(){
    beep(300 + i * 80, 0.1);
    span.classList.remove('spin');
    void span.offsetWidth;          // restart the animation
    span.classList.add('spin');
    burst(i % 2 ? '#3ad7ff' : '#ffd400');
  });
  span.addEventListener('animationend', function(e){
    if (e.animationName === 'flip') span.classList.remove('spin');
  });
  $('titleLetters').appendChild(span);
});

function showHighScores(){
  const list = load('quizora-v2-scores', []);
  const box = $('scoreList');
  box.innerHTML = '';
  if (!list.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No scores yet. Be the first!';
    box.appendChild(li);
    return;
  }
  list.forEach(function(s, i){
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = (i + 1) + '. ' + s.name + ' (' + s.mode + ')';
    const right = document.createElement('b');
    right.textContent = s.points;
    li.appendChild(left);
    li.appendChild(right);
    box.appendChild(li);
  });
}

function addHighScore(){
  const list = load('quizora-v2-scores', []);
  list.push({name: player, points: points, mode: LANG_NAMES[lang].slice(0, 3) + ' ' + GROUP_NAMES[group] + ' ' + LEVEL_NAMES[level]});
  list.sort(function(a, b){ return b.points - a.points; });
  save('quizora-v2-scores', list.slice(0, 5));
}

// ===== 9. PICK LANGUAGE, PLAYER AND LEVEL =====
function openLanguages(){
  player = $('nameInput').value.trim().toUpperCase() || 'PLAYER';
  $('hello').textContent = 'HI ' + player + '! PICK A LANGUAGE';
  showScreen('langScreen');
}

function openGroups(l){
  lang = l;
  $('groupTitle').textContent = LANG_NAMES[lang] + ': WHO IS PLAYING?';
  showScreen('groupScreen');
}

function openLevels(g){
  group = g;
  setTheme(g);
  $('levelTitle').textContent = GROUP_NAMES[g] + ': PICK A LEVEL';
  showScreen('levelScreen');
}

// ===== 10. QUIZ =====
function startQuiz(l){
  level = l;
  quiz = buildRound();
  preloadAudio();
  current = 0;
  score = 0;
  points = 0;
  streak = 0;
  mistakes = [];
  fiftyUsed = false;
  $('quizInfo').textContent = LANG_NAMES[lang] + ' - ' + GROUP_NAMES[group] + ' - ' + LEVEL_NAMES[level] + ' - SET ' + (setNumber + 1);
  $('points').textContent = '0';
  $('streakText').textContent = '0';
  showScreen('quizScreen');
  showQuestion();
}

function showQuestion(){
  const q = quiz[current];
  $('counter').textContent = (current + 1) + '/' + quiz.length;
  $('question').textContent = q.text;
  const canAsk = q.ask && canHear(q.ask.text, q.ask.lang);
  $('askSpeak').classList.toggle('hidden', !canAsk);
  $('askSpeak').onclick = canAsk ? function(){ hear(q.ask.text, q.ask.lang, false); } : null;
  $('result').textContent = '';
  $('help').classList.add('hidden');
  $('nextBtn').classList.add('hidden');
  $('fiftyBtn').disabled = fiftyUsed;

  // Picture (only for picture questions)
  $('picture').innerHTML = q.picture ? drawPicture(q.picture) : '';
  $('picture').classList.toggle('hidden', !q.picture);

  $('options').innerHTML = '';
  shuffle(q.options).forEach(function(answer, i){
    const btn = document.createElement('button');
    btn.className = 'opt';
    const key = document.createElement('span');
    key.className = 'key';
    key.textContent = (i + 1) + '.';
    btn.appendChild(key);
    btn.appendChild(document.createTextNode(answer));
    btn.dataset.answer = answer;
    btn.addEventListener('click', function(){ checkAnswer(btn, answer); });
    $('options').appendChild(btn);
  });
  startTimer();
}

// --- Timer ---
function startTimer(){
  stopTimer();
  timeLeft = TIME_PER_QUESTION;
  updateTimer();
  timer = setInterval(function(){
    timeLeft--;
    updateTimer();
    if (timeLeft <= 3 && timeLeft > 0) soundTick();
    if (timeLeft <= 0) checkAnswer(null, null);   // time up = wrong
  }, 1000);
}
function stopTimer(){
  clearInterval(timer);
  timer = null;
}
function updateTimer(){
  $('timeText').textContent = timeLeft;
  $('timeBar').style.width = (timeLeft / TIME_PER_QUESTION * 100) + '%';
  $('timeBar').classList.toggle('low', timeLeft <= 5);
}

// --- 50:50 power-up: hides 2 wrong answers, once per game ---
function useFifty(){
  if (fiftyUsed || !timer) return;
  fiftyUsed = true;
  $('fiftyBtn').disabled = true;
  beep(990, 0.08); beep(1320, 0.1, 0.08);
  const correct = quiz[current].answer;
  const wrongButtons = shuffle(Array.from($('options').querySelectorAll('.opt')).filter(function(b){
    return b.dataset.answer !== correct;
  }));
  wrongButtons.slice(0, 2).forEach(function(b){
    b.disabled = true;
    b.classList.add('gone');
  });
}

function showCombo(text){
  const pop = document.createElement('div');
  pop.className = 'combo';
  pop.textContent = text;
  document.body.appendChild(pop);
  setTimeout(function(){ pop.remove(); }, 900);
}

function checkAnswer(clicked, answer){
  if (!timer) return;            // already answered
  stopTimer();
  const q = quiz[current];
  $('fiftyBtn').disabled = true;

  $('options').querySelectorAll('.opt').forEach(function(b){
    b.disabled = true;
    if (b.dataset.answer === q.answer) b.classList.add('right');
  });

  if (answer === q.answer) {
    score++;
    streak++;
    const gained = 100 + timeLeft * 5 + (streak - 1) * 20;
    points += gained;
    $('result').textContent = 'CORRECT! +' + gained;
    $('result').style.color = 'var(--green)';
    soundRight();
    burst('#3ddc5a');
    if (streak >= 3) showCombo('COMBO x' + streak);
  } else {
    streak = 0;
    if (clicked) clicked.classList.add('wrong');
    $('result').textContent = (clicked ? 'WRONG! ' : "TIME'S UP! ") + 'Answer: ' + q.answer;
    $('result').style.color = 'var(--red)';
    mistakes.push(q);
    soundWrong();
    burst('#ff4d4d');
    showHelp(q);
  }
  $('points').textContent = points;
  $('streakText').textContent = streak;

  const lastOne = current === quiz.length - 1;
  $('nextBtn').textContent = lastOne ? 'SEE SCORE' : 'NEXT';
  $('nextBtn').classList.remove('hidden');
  $('nextBtn').focus();
}

function nextQuestion(){
  soundClick();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  current++;
  if (current < quiz.length) showQuestion();
  else showResult();
}

// ===== 11. RESULT =====
function showResult(){
  const total = quiz.length;
  $('overTitle').textContent = score >= 5 ? 'STAGE CLEAR' : 'NICE TRY';
  $('scoreText').textContent = 'You scored ' + score + ' out of ' + total;

  let face, rating;
  if (score === total)    { face = '🤩'; rating = 'WORD WIZARD! Perfect score!'; }
  else if (score >= 8)    { face = '😄'; rating = 'SUPER STAR! Almost perfect.'; }
  else if (score >= 6)    { face = '😊'; rating = 'GREAT JOB! Keep going.'; }
  else if (score >= 4)    { face = '🙂'; rating = 'GOOD TRY! Practice makes perfect.'; }
  else                    { face = '🥺'; rating = "DON'T GIVE UP! Try again."; }
  $('face').textContent = face;
  $('rating').textContent = rating;
  $('pointsText').textContent = player + ' got ' + points + ' points';

  addHighScore();

  // Answers to the questions they missed (hidden until they tap the button)
  const list = $('answerList');
  list.innerHTML = '';
  list.classList.add('hidden');
  $('answersBtn').textContent = 'SHOW ANSWERS';
  mistakes.forEach(function(m){
    const li = document.createElement('li');
    li.textContent = (m.picture ? 'Picture: ' : m.text + ' ');
    const b = document.createElement('b');
    b.textContent = m.answer;
    li.appendChild(b);
    list.appendChild(li);
  });
  $('review').classList.toggle('hidden', mistakes.length === 0);

  if (score >= 5) { soundWin(); burst('#ffd400'); } else soundOver();
  showScreen('resultScreen');
}

// ===== 12. BUTTONS =====
$('startBtn').addEventListener('click', function(){ soundClick(); openLanguages(); });
$('howBtn').addEventListener('click', function(){ soundClick(); showScreen('demoScreen'); });
$('demoPlayBtn').addEventListener('click', function(){ soundClick(); openLanguages(); });
$('nameInput').addEventListener('keydown', function(e){ if (e.key === 'Enter') $('startBtn').click(); });
document.querySelectorAll('[data-lang]').forEach(function(b){
  b.addEventListener('click', function(){ soundClick(); openGroups(b.dataset.lang); });
});
document.querySelectorAll('button[data-group]').forEach(function(b){
  b.addEventListener('click', function(){ soundClick(); openLevels(b.dataset.group); });
  // Hovering a player card shows a sneak peek of its look
  b.addEventListener('mouseenter', function(){ setTheme(b.dataset.group); });
  b.addEventListener('mouseleave', function(){ if (!$('groupScreen').classList.contains('hidden')) setTheme(null); });
});
document.querySelectorAll('[data-level]').forEach(function(b){
  b.addEventListener('click', function(){ soundClick(); startQuiz(b.dataset.level); });
});
$('fiftyBtn').addEventListener('click', useFifty);
$('nextBtn').addEventListener('click', nextQuestion);
$('restartBtn').addEventListener('click', function(){ soundClick(); startQuiz(level); });
$('levelsBtn').addEventListener('click', function(){ soundClick(); openLevels(group); });
$('homeBtn').addEventListener('click', function(){ soundClick(); showHighScores(); showScreen('titleScreen'); });
$('answersBtn').addEventListener('click', function(){
  soundClick();
  const hidden = $('answerList').classList.toggle('hidden');
  $('answersBtn').textContent = hidden ? 'SHOW ANSWERS' : 'HIDE ANSWERS';
});
// Back goes one screen back
$('backBtn').addEventListener('click', function(){
  soundClick();
  if (!$('langScreen').classList.contains('hidden') || !$('demoScreen').classList.contains('hidden')) { showHighScores(); showScreen('titleScreen'); }
  else if (!$('groupScreen').classList.contains('hidden')) showScreen('langScreen');
  else if (!$('levelScreen').classList.contains('hidden')) showScreen('groupScreen');
  else showScreen('levelScreen');
});
$('soundBtn').addEventListener('click', function(){
  soundOn = !soundOn;
  $('soundBtn').textContent = soundOn ? 'SOUND: ON' : 'SOUND: OFF';
  soundClick();
});

// Some browsers list their voices a moment after the page loads
if ('speechSynthesis' in window) speechSynthesis.getVoices();

// Keyboard: 1-4 to answer
document.addEventListener('keydown', function(e){
  if ($('quizScreen').classList.contains('hidden')) return;
  const n = Number(e.key);
  const btn = $('options').querySelectorAll('.opt')[n - 1];
  if (btn && !btn.disabled) btn.click();
});


// ===== 13. INTERACTIVE BACKGROUND =====
// Every look has its own little world behind the game:
//   home  = floating pixel blocks
//   kids  = candy sky with drifting clouds, pastel blocks and grass
//   teens = night city: windows light up as you score, stars twinkle
//   pros  = calm forest-green grid with a few gold blocks
// Blocks always scatter away from your mouse or finger.
const canvas = $('bgCanvas');
const ctx = canvas.getContext('2d');
const PX = 8;
const SCENE_COLORS = {
  home:  ['#ffe066', '#f472b6', '#22d3ee', '#8ce99a'],
  kids:  ['#ff8fab', '#ffe066', '#8ce99a', '#a5d8ff'],
  teens: ['#22d3ee', '#f472b6', '#a3e635'],
  pros:  ['#e9c46a', '#8fd3b6']
};
const blocks = [];
const sparks = [];
const clouds = [];
const stars = [];
const buildings = [];
const pointer = {x: -999, y: -999};
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let scene = 'home';
let tick = 0;

function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// Build the world for the current look
function makeScene(){
  scene = document.body.dataset.group || 'home';
  const w = canvas.width, h = canvas.height;
  const small = w < 600;

  blocks.length = 0;
  const colors = SCENE_COLORS[scene];
  const count = scene === 'pros' ? (small ? 8 : 14) : (small ? 18 : 32);
  for (let i = 0; i < count; i++) {
    blocks.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: (scene === 'pros' ? 0.12 : 0.2) + Math.random() * 0.4,
      pushX: 0,
      pushY: 0,
      size: PX * (1 + Math.floor(Math.random() * 3)),
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  clouds.length = 0;
  if (scene === 'kids') {
    for (let i = 0; i < (small ? 3 : 5); i++) {
      clouds.push({x: Math.random() * w, y: 30 + Math.random() * h * 0.5, speed: 0.15 + Math.random() * 0.25, size: 2 + Math.floor(Math.random() * 2)});
    }
  }

  stars.length = 0;
  buildings.length = 0;
  if (scene === 'teens') {
    for (let i = 0; i < (small ? 40 : 90); i++) {
      stars.push({x: Math.random() * w, y: Math.random() * h * 0.6, phase: Math.random() * 6});
    }
    // A row of buildings along the bottom, each with a grid of windows
    let x = 0;
    while (x < w) {
      const bw = PX * (6 + Math.floor(Math.random() * 6));
      const bh = PX * (12 + Math.floor(Math.random() * (small ? 18 : 30)));
      const windows = [];
      for (let wy = PX * 2; wy < bh - PX * 2; wy += PX * 2) {
        for (let wx = PX; wx < bw - PX; wx += PX * 2) {
          windows.push({x: wx, y: wy, seed: Math.random()});
        }
      }
      buildings.push({x: x, w: bw, h: bh, windows: windows});
      x += bw + PX;
    }
  }
  if (calm) draw();
}

// Pixel explosion from the middle of the screen
function burst(color){
  if (calm) return;
  const cx = canvas.width / 2, cy = canvas.height / 2.5;
  for (let i = 0; i < 30; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 6;
    sparks.push({x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color: color});
  }
}

function drawCloud(c){
  const s = PX * c.size;
  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = 0.9;
  ctx.fillRect(c.x, c.y, s * 4, s);
  ctx.fillRect(c.x + s, c.y - s, s * 2, s);
  ctx.fillRect(c.x - s, c.y + s * 0.5, s * 6, s);
}

function drawScene(){
  const w = canvas.width, h = canvas.height;

  if (scene === 'kids') {
    clouds.forEach(function(c){
      if (!calm) c.x += c.speed;
      if (c.x > w + 60) c.x = -120;
      drawCloud(c);
    });
    // grass at the bottom
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#8ce99a';
    ctx.fillRect(0, h - PX * 3, w, PX * 3);
    ctx.fillStyle = '#51cf66';
    for (let x = 0; x < w; x += PX * 2) ctx.fillRect(x, h - PX * 4, PX, PX);
  }

  if (scene === 'teens') {
    stars.forEach(function(s){
      ctx.globalAlpha = 0.4 + 0.4 * Math.sin(tick / 30 + s.phase);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(s.x, s.y, 2, 2);
    });
    // More windows light up as the player scores
    const lit = 0.12 + (typeof score === 'number' ? score : 0) / 10 * 0.8;
    buildings.forEach(function(b){
      const top = h - b.h;
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#2a2a48';
      ctx.fillRect(b.x, top, b.w, b.h);
      b.windows.forEach(function(win){
        ctx.fillStyle = win.seed < lit ? '#ffe066' : '#34345a';
        ctx.fillRect(b.x + win.x, top + win.y, PX, PX);
      });
    });
  }

  if (scene === 'pros') {
    ctx.globalAlpha = 0.07;
    ctx.fillStyle = '#e9c46a';
    for (let x = 0; x < w; x += PX * 6) ctx.fillRect(x, 0, 1, h);
    for (let y = 0; y < h; y += PX * 6) ctx.fillRect(0, y, w, 1);
  }
}

function draw(){
  tick++;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawScene();

  blocks.forEach(function(b){
    if (!calm) {
      const dx = b.x - pointer.x, dy = b.y - pointer.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130 && dist > 0) {
        b.pushX += dx / dist * 1.2;
        b.pushY += dy / dist * 1.2;
      }
      b.pushX *= 0.9;
      b.pushY *= 0.9;
      b.x += b.pushX;
      b.y += b.pushY - b.vy;
      if (b.y < -40) { b.y = canvas.height + 40; b.x = Math.random() * canvas.width; }
      if (b.x < -40) b.x = canvas.width + 40;
      if (b.x > canvas.width + 40) b.x = -40;
    }
    const x = Math.round(b.x / PX) * PX;
    const y = Math.round(b.y / PX) * PX;
    ctx.globalAlpha = scene === 'kids' ? 0.6 : 0.35;
    ctx.fillStyle = b.color;
    ctx.fillRect(x, y, b.size, b.size);
    if (scene === 'kids') {
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = '#5a1840';
      ctx.strokeRect(x + 0.5, y + 0.5, b.size - 1, b.size - 1);
    } else {
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, PX, PX / 2);
    }
  });

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.15;
    s.life -= 0.02;
    if (s.life <= 0) { sparks.splice(i, 1); continue; }
    ctx.globalAlpha = s.life;
    ctx.fillStyle = s.color;
    ctx.fillRect(Math.round(s.x / 4) * 4, Math.round(s.y / 4) * 4, 6, 6);
  }
  ctx.globalAlpha = 1;
}

function loop(){
  draw();
  requestAnimationFrame(loop);
}

// Phones fire "resize" while scrolling (the address bar hides), so only
// rebuild the world when the width really changes
let lastWidth = window.innerWidth;
window.addEventListener('resize', function(){
  resize();
  if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; makeScene(); }
  else if (calm) draw();
});
window.addEventListener('pointermove', function(e){ pointer.x = e.clientX; pointer.y = e.clientY; });
window.addEventListener('pointerdown', function(e){ pointer.x = e.clientX; pointer.y = e.clientY; });
window.addEventListener('pointerup', function(e){ if (e.pointerType !== 'mouse') { pointer.x = -999; pointer.y = -999; } });
document.addEventListener('mouseleave', function(){ pointer.x = -999; pointer.y = -999; });

resize();
makeScene();
if (calm) draw(); else loop();

// ===== 14. START: splash for 2 seconds, then the title screen =====
showHighScores();
setTimeout(function(){
  $('splash').classList.add('fade');
  setTimeout(function(){ $('splash').remove(); }, 400);
}, 2000);
