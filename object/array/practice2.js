const freq = {};
const arr = [1,2,3,4,4];
const arr2 = [];

for (let i = 0; i < arr.length; i++) {
  freq[arr[i]] = (freq[arr[i]] || 0) + 1;
}

for (let i = 0; i < arr.length; i++) {
  if (freq[arr[i]] == 1) {
    arr2.push(arr[i]);
  }
}

console.log(arr2);