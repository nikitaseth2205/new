class Student {
  constructor(name){
    this.name = name;
  }
}

Student.prototype.sayBye = function(){
  console.log("Bye " + this.name);
}

let s1 = new Student("Nikita");
s1.sayBye();