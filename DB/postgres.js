import pkg from  "pg";
const {Client} = pkg;
const client = new Client({
  user: "postgres",
  host:"localhost",
  database:"Company",
  password:"nikita123"

});
client.connect((err)=>{
  if(err){
    console.log("not connected")
  }
  else{
    console.log("connected")
  }
})
client.query(
"SELECT * FROM employee";
(err,res)=>{
  if(err){
    console.log(err.message);
  }
  else{
    console.log("Data inserted");
  }
}
);