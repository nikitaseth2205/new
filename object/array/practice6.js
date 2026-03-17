const arr = [1,2,3,4,2];
const arr1 = [1,2,3,2,4];

if (arr.length !== arr1.length) {
  console.log("Arrays are not equal");
} else {
  const sorted1 = [...arr].sort((a,b) => a-b);
  const sorted2 = [...arr1].sort((a,b) => a-b);

  let equal = true;

  for (let i = 0; i < sorted1.length; i++) {
    if (sorted1[i] !== sorted2[i]) {
      equal = false;
      break;
    }
  }

  console.log(equal ? "Arrays are equal" : "Arrays are not equal");
}