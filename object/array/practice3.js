//count frequency of each element

const freq ={}
const arr = [1,2,3,4,4]
arr.forEach(v => {freq[v] = freq[v]|| 0 + 1});
console.log(freq)

