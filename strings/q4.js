const vowelcheck = (str) => {
  let vowel = 0;
  let consonant = 0;

  str = str.toLowerCase();

  for (let i = 0; i < str.length; i++) {
    if ("aeiou".includes(str[i])) {
      vowel++;
    } 
    else if (str[i] >= 'a' && str[i] <= 'z'){
      consonant++;
    }
  }

  console.log("Number of vowels = " + vowel);
  console.log("Number of consonants = " + consonant);
};

vowelcheck("nikita1");
