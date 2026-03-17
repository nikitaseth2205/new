// marks of student and print grade (A,B,C,F) using if-else

const prompt = require("prompt-sync")();

function grades() {
  let a = Number(prompt("Enter your marks: "));

  if (a >= 85) {
    console.log("You have scored A grade");
  }
  else if (a >= 60 && a < 85) {
    console.log("You have scored B grade");
  }
  else if (a >= 45 && a < 60) {
    console.log("You have scored C grade");
  }
  else {
    console.log("You are failed");
  }
}

grades();
