const prompt = require("prompt-sync")();

let a = Number(prompt("Enter a number: "));
let sum = 0;

function summing() {
  for (let i = 1; i <= a; i++) {
    sum = sum + i;
  }
  console.log("Sum =", sum);
}

summing();
