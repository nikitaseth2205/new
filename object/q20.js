const student = {
  name :"nikita",
  class:"btechcse",
  rollno:20
}

const student1 = {
  name :"jasleen",
  class:"btechcse",
  rollno:23
}
const mergeobj1 = {...student1,...student}
const mergeobj = {...student,...student1}
console.log(mergeobj)
console.log(mergeobj1)