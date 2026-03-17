const student = {
  name :"nikita",
  class:"btechcse",
  rollno:20
}

const student1 = {
  city: "jalandhar",
  rollno:23
}

const mergeobj = {...student,...student1}
console.log(mergeobj)