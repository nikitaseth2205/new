/*const reversesentence = (str) =>{
  let str1 = str.split(" ").reverse().join(" ")
  console.log(str1)
}
reversesentence("i am nikita")*/

const reverserChar = (str) => {
  let result = str.split(" ").map(word => word.split("").reverse().join("")).join(" ");

  console.log(result);
}

reverserChar("i am nikita");
