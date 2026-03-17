class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log("Hello " + this.name);
  }
}

class Student extends Person {
  constructor(name, course) {
    super(name);   // calling parent constructor
    this.course = course;
  }

  greet() {
    super.greet();   
    console.log("Welcome to " + this.course);
  }
}

let s1 = new Student("Nikita", "AIML");
s1.greet();