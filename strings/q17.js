const charString = (str) => {
  let result = str.split("").filter((char, index, arr) => char !== " " && arr.indexOf(char) === arr.lastIndexOf(char)).sort().join(" ")

  console.log(result);
}

charString("i i am nikita");


