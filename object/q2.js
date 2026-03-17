//modify an object

const myobj = {
  name: "nikita",
  age: 19
}
const tojson = JSON.stringify(myobj)
console.log("json is: ", tojson)
console.log(typeof(tojson))

const objj = JSON.parse(tojson)
console.log("Obj is: ",objj)
console.log(typeof(objj))

const response1 = '{"status":200,"data":{"token":"2202"}}';
const responseinobj = JSON.parse(response1);
console.log("token is: ", responseinobj.data.token)



