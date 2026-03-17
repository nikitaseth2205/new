//implementation of arrow functions
// regular arrow function
const greet = () =>{
  console.log("hey everyone")
}

greet()

// with single parameter

const sq = x =>{
  console.log(x*x)
}
sq(2)

//with multiple parameters

const add = (a,b) =>{
  console.log(a+b)
}
add(2,3)

// single line
const sub=(a,b) => a-b;
console.log(sub(2,1))

//returning objects
const getuser =() => ({name:"Alex",age: 23})
console.log(getuser())

