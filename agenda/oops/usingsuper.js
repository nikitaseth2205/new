class Student {
  constructor(name, id) {
    this.name = name;
    this.id = id;
  }
}

class Admin extends Student {
  constructor(name, id, fees) {
    super(name, id);   // calling parent constructor
    this.fees = fees;  // assigning to object
  }
}

let obj = new Admin("Nikita", 2202, 12000);

console.log(obj.fees);   
console.log(obj.name);   