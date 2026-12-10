console.log("Part B");
const numbers = [1,3,5,7,9,11,12,14];
let evens = [];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    evens.push(numbers[i]);
  }
}
console.log("Even numbers:", evens);

let biggest = numbers[0];
for (let num of numbers) {
  if (num > biggest) {
    biggest = num;
  }
}
console.log("Biggest number:", biggest);