const extractUsername = (email) => {
  let atIndex = email.indexOf("@");
  return email.slice(0, atIndex);
};

console.log(extractUsername("nikita123@gmail.com"));
