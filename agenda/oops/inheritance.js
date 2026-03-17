//single inheritance
class student{
  name="nikita";
  class ="Btech";
}
class account extends student{
  balance = 1500;
  paid= 2500;
}

let obj = new account
console.log(obj.name);
console.log(obj.balance)