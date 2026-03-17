const student = {
  name: "nikita",
  rollno: 19,
  class : "btechcse"
}

const deepcopy = JSON.parse(JSON.stringify(student))
deepcopy.rollno = 21;
console.log(deepcopy)
console.log(student)