class student{
  name="nikita";
  class ="Btech";
}
class account extends student{
  balance = 1500;
  paid= 2500;
}
class data extends account{
  id = 2022;
}

let obj = new data
console.log(obj.name)
console.log(obj.id)
console.log(obj.paid)