const arr = ["i", "am", "nikita"];

let longest = "";

for (let i = 0; i < arr.length; i++) {
  if (arr[i].length > longest.length) {
    longest = arr[i];
  }
}

console.log(longest);
