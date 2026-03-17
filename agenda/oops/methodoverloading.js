class overload{
  sum(...args){
  if (args.length== 2){
    return args[0]+args[1]
  }
  else if(args.length===3){
    return args[0]+args[1]+args[2]
  }
  else{
    return 0
  }
}}
let obj = new overload();
console.log(obj.sum(10,20,30))


