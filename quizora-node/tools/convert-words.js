// Turns the old Quizora data files into data/words.json for the new server.
// Run: node tools/convert-words.js <folder with questions.js and words.js>
// Each word: { k: unique key, w: word, mean: meaning, wrong: [3 wrong answers] (optional),
//              q: question text (for "What is the opposite of..." items),
//              say: how it sounds (Kannada), pos: part of speech, ex: example sentence, tip: extra help }
// pos / ex / tip are empty for the old words. New word batches fill them in.
const fs = require('fs');
const path = require('path');

const dir = process.argv[2];
if (!dir) { console.log('Usage: node tools/convert-words.js <folder>'); process.exit(1); }

function load(file, names) {
  const code = fs.readFileSync(path.join(dir, file), 'utf8');
  return new Function(code + '; return {' + names.join(',') + '};')();
}
const { QUESTIONS } = load('questions.js', ['QUESTIONS']);
const { WORDS } = load('words.js', ['WORDS']);

const out = { en: {}, kn: {}, es: {} };
for (const g of ['kids', 'teens', 'pros']) {
  for (const L of ['en', 'kn', 'es']) out[L][g] = {};
  for (const lvl of ['easy', 'medium', 'hard']) {
    // English: [question or word, RIGHT, wrong, wrong, wrong]
    out.en[g][lvl] = QUESTIONS[g][lvl].map(set => set.map(item => {
      const [first, right, ...wrong] = item;
      const isWord = !/[ ?.]/.test(first);
      return isWord
        ? { k: first.toLowerCase(), w: first, mean: right, wrong }
        : { k: 'q:' + first.toLowerCase(), q: first, mean: right, wrong };
    }));
    // Kannada and Spanish: [English meaning, Kannada word, how it sounds, Spanish word]
    out.kn[g][lvl] = WORDS[g][lvl].map(set => set.map(([en, kn, sound]) => ({ k: kn, w: kn, say: sound, mean: en })));
    out.es[g][lvl] = WORDS[g][lvl].map(set => set.map(([en, , , es]) => ({ k: es.toLowerCase(), w: es, mean: en })));
  }
}
fs.writeFileSync(path.join(__dirname, '..', 'data', 'words.json'), JSON.stringify(out, null, 1));
let n = 0; for (const L in out) for (const g in out[L]) for (const l in out[L][g]) for (const s of out[L][g][l]) n += s.length;
console.log('Wrote data/words.json with', n, 'words');
