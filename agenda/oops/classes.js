class student{
  /*getData(id,name){
    this.id =id
    this.name =name
  }*/
  id;
  name;
  display(){
    console.log(this.id,this.name)
  }
  constructor(){
  this.id = id;
  this.name = name;
}
}
let obj = new student(101,"david");
/*obj.id =1;
obj.name ="nikita"
obj.display();*/

//obj.getData(102,"john")
obj.display()