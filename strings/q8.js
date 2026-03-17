const duplicateremove = (str) => {
  let result = "";
  let charcheck = {};

  for (let char of str) {
    if (!charcheck[char]) {
      result += char;
      charcheck[char] = true;
    }
  }

  return result;
};

console.log(duplicateremove("nikita"));



