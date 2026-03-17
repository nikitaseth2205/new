//implicit type conversions

console.log(5+"6") // performs concatenation by converting 6 into string

console.log ("5"-2) // performs subtraction by converting 5 into number

console.log(2-"5")

console.log("a"-4) // subtraction and concatinaton not applicable

console.log(true-0) // true --> 1, false -->0

//explicit type conversion 
console.log(Number("a")) // can't convert 

let b = "10"
b=parseInt(b)
console.log(typeof(b))

a="100"
toString(a)
console.log(typeof(a))

a=true
Number(a)
console.log(typeof(a))


