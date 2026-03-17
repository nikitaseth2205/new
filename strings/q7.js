const duplicate = (str) => {
  let charcheck = {};
  let dupli= 0;

  for (let char of str) {
    if (charcheck[char]) {
      console.log("Duplicate found for " + char);
    
    } else {
      charcheck[char] = 1;
    }
   
  }
   console.log(dupli + " duplicates found")
};

duplicate("nikaitaa");
