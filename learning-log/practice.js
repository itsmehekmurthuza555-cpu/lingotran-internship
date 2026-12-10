// 1. Count the vowels in a word
function countVowels(word) {
  let count = 0;
  for (let letter of word.toLowerCase()) {
    if ("aeiou".includes(letter)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("water")); // 2

// 2. Find the longest word in a list
function longestWord(words) {
  let longest = "";
  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}
console.log(longestWord(["milk", "water", "flower"])); // flower

// 3. Reverse a list
function reverseList(list) {
  let reversed = [];
  for (let i = list.length - 1; i >= 0; i--) {
    reversed.push(list[i]);
  }
  return reversed;
}
console.log(reverseList([1, 2, 3, 4])); // [4, 3, 2, 1]

// 4. Add up all numbers in a list
function sumList(numbers) {
  let total = 0;
  for (let num of numbers) {
    total = total + num;
  }
  return total;
}
console.log(sumList([5, 10, 15])); // 30

// 5. Check if a number is even
function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(isEven(4)); // true
console.log(isEven(7)); // false