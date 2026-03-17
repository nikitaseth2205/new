function tryblock(){
try{
  return "returning from try block"
}

catch(e){
  console.log("error caught")
  console.log("Error occured: ",e.name)
  console.log("Error message: ",e.message)
}
finally {
  return "program execution completed";
}}
tryblock()