const obj = {
  name:"Nikita",
  greet:function(){
    console.log("Hi "+this.name);
  }
}
obj.greet();


function Person() {
  this.name = "Nikita";

  setTimeout(() => {
    console.log(this.name);
  }, 1000);
}

new Person();
