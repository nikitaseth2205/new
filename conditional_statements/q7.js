const prompt = require("prompt-sync")();
function calculator() {
  let a = Number(prompt("Enter first number: "));
  let op = prompt("Enter operator (+, -, *, /): ");
  let b = Number(prompt("Enter second number: "));

  if (op === "+") {
    console.log("Result =", a + b);
  }
  else if (op === "-") {
    console.log("Result =", a - b);
  }
  else if (op === "*") {
    console.log("Result =", a * b);
  }
  else if (op === "/") {
    if (b === 0) {
      console.log("Division by zero not allowed");
    } else {
      console.log("Result =", a / b);
    }
  }
  else {
    console.log("Invalid operator");
  }
}

calculator();
