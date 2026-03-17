const removeVowels = (str) => {
  let result = str.split("").filter(char => !"aeiou".includes(char.toLowerCase())).join("");

  console.log(result);
}

removeVowels("i am nikita");
