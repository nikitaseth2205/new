class student{
  name = "nikita"
  id = 2202;
}

class admin extends student{
  fees = 12000;
  scholorship = 1200;
  paid = 2000;
  remaining = this.fees-(this.scholorship+this.paid)
}

class attendence extends student{
  lectures = 120
  attended = 100
  percentage= (this.attended/this.lectures)*100 
}
let obj = new attendence
let obj1 = new admin
console.log(obj.name)
console.log(obj.percentage)
console.log(obj1.fees)