const onlyDigit = (str) => {
  for (let i = 0; i < str.length; i++) {
    if (str[i] < '0' || str[i] > '9') {
      console.log(str + " does NOT contain only digits");
      return;
    }
  }
  console.log(str + " contains only digits");
}

onlyDigit("2202656");       // only digits
onlyDigit("my roll 2202656"); // not only digits
