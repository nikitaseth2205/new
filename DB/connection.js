const mysql = require("mysql2")
const connection = mysql.createConnection({
  host:"localhost",
  user :"root",
  password:"NIKITA123",
  // database:"MyDatabase"
});
connection.connect((err) =>{
if(err){
  console.log(err)
}
else{
  console.log("connected")
}
})
