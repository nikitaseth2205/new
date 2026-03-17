const student = {
  name :"nikita",
  class:"btechcse",
  rollno:20
}
Object.seal(student)

student.address = "192,sector 6"
console.log(student)