const charString = (str) => {
  let result = str.split("").filter((char, index, arr) => char !== " " && arr.indexOf(char) === arr.lastIndexOf(char))

  console.log(result[0]);
}

charString("i i am nikita");


