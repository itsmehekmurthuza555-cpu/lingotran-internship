console.log("Part D");
const card = { word: "Water", meaning: "neeru" };
console.log(card.word + " means " + card.meaning);
const cards = [
  { word: "Water", meaning: "neeru" },
  { word: "Milk", meaning: "haalu" },
  { word: "House", meaning: "mane" }
];
for (let c of cards) {
  console.log(c.word + " = " + c.meaning);
}
function findMeaning(word) {
  for (let c of cards) {
    if (c.word === word) {
      return c.meaning;
    }
  }
  return "Not found";
}
console.log(findMeaning("Milk"));
console.log(findMeaning("Book"));