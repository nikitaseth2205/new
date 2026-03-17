const prompt = require("prompt-sync")();
let a = prompt("Enter username: ")
let b = prompt("Enter password: ")

let prename = "admin"
let prepass = "nikita@2205"

function verification(){
  if( a ===prename && b === prepass){
    console.log("success")
  }
  else{
    console.log("enter valid credentials")
  }
}

verification();