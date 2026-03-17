//to check a palindrome string

const isPalindrome = (str) => {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
};

console.log(isPalindrome("madam")); 
console.log(isPalindrome("hello")); 



