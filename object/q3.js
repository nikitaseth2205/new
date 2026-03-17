//destructuring of arrays

const details =["nikita","jasleen","anamika"]
const[b1,b2,b3]= details
console.log("details: ",b1,b2,b3)

//destructuring object 
const studentdetails ={
  name1: "Nikita",
  age: 19
}
const {name1,age}=studentdetails
console.log(name1,age)

//default value+renaming

const obj = {
  id : 2202,
  role: "qa"
}
let(user="nikita",id= 2203)=obj;
console.log(id)
