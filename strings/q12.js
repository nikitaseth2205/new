// to check two strings are anagram

const anagram = (str,str2) =>{

  let str3 = str.toLowerCase().split("").sort().join("");
  let str1 = str2.toLowerCase().split("").sort().join("");

  if(str1 == str3){
    console.log("string is anagram")
  }
  else{
    console.log("string is not anagram")
  }

}

anagram("care","racey")