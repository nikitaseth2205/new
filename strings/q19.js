const prompt = require("prompt-sync")();
    let p = Number(prompt("Enter a value: "));
const appenduse = (str)=>{
  let str1 = console.log(str.slice(0,p)+"...")
  console.log(str1)
}
appenduse("hey there")