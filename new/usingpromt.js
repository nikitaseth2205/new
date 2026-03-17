const prompt = require("prompt-sync")();
    let p = Number(prompt("Enter Principal amount: "));
    let r = Number(prompt("Enter Rate of Interest: "));
    let t = Number(prompt("Enter Time (in years): "));

function simpleInterest() {
    let si = (p * r * t) / 100;
    console.log("Simple Interest =", si);
}

simpleInterest();

