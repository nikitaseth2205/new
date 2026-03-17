const student = {
  name : "jasleen",
  age: 21,
 address:{
  houseno: 192,
  sector:6
 }
}
const student1 = {...student};
student1.address.houseno = 193

console.log(student)