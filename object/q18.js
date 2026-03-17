const student = {
  name :"nikita",
  class:"btechcse",
  rollno:20
}
const entries = Object.entries(student)
console.log(entries)
const objentries = Object.fromEntries(entries)
console.log(objentries)