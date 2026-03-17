const compareMethods = (str) => {
  console.log("Original String:", str);
  console.log("------------- slice() -------------");
  console.log("slice(0,4):", str.slice(0, 4));
  console.log("slice(4,10):", str.slice(4, 10));
  console.log("slice(-6):", str.slice(-6));       // supports negative
  console.log("slice(5,2):", str.slice(5, 2));    // no swap

  console.log("------------- substring() -------------");
  console.log("substring(0,4):", str.substring(0, 4));
  console.log("substring(4,10):", str.substring(4, 10));
  console.log("substring(-6):", str.substring(-6)); // negative becomes 0
  console.log("substring(5,2):", str.substring(5, 2)); // swaps values
};

compareMethods("JavaScript");
