const student = {
  name :"nikita",
  class:"btechcse",
  rollno:20
}

Object.freeze(student)
 delete student.rollno

console.log(student)//changes not reflected

