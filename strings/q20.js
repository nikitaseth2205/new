const stringmatch = (str1, str2) => {
  if (str1.toLowerCase() === str2.toLowerCase()) {
    console.log("strings match");
  } else {
    console.log("strings do not match");
  }
}

stringmatch("nikita 22", "NIKITA 23");

