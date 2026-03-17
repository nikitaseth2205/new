const prompt = require("prompt-sync")();
let p = (prompt("Enter a string: "))
const stringcheck = (str) => {
  let str2 = str.split("").reverse().join("")
     if(str2[0]==str[0]){
      console.log("string starts and ends with same character")
     }
     else{
      console.log("string starts and ends with diffrent character")
     }
      
    }
    stringcheck(p)
