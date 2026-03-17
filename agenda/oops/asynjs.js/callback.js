function getuser(callback){
  setTimeout(()=>{
    callback("user data")
  })
}
console.log("before")

function data(a){
  console.log(a)
}
getuser(data)
console.log("after")