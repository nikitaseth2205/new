class validationerror extends Error{
  constructor(message){
    super (message)
      this.name = "Validation error"
  }
}

function emailverification(email){
  if(!email.includes("@bebotech")){
    throw new validationerror("Invalid email")
  }
  return "valid email"
}
try{
 emailverification(anuradha.gmail)

}
catch(error){
if (error instanceof validationerror){
  console.log("validation error: ",error.name)
}
else{
  
}

}
