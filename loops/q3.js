const prompt = require("prompt-sync")();

let n = Number(prompt("Enter a number: "));
let fact = 1;

function factorial() {
  for (let i = 1; i <= n; i++) {
    fact = fact * i;
  }
  console.log("Factorial =", fact);
}

factorial();
