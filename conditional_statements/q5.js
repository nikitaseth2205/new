//check vowels or consonanats

const prompt = require("prompt-sync")();
let ch = prompt("enter an alphabet: ")

function vowandconst(){
  if(ch === "a" || ch ==="e" ||ch ==="i" ||ch==="o" || ch ==="u"){
    console.log("character added is a vowel")
  }
  else{
    console.log("character is a consonant")
  }

}

vowandconst();