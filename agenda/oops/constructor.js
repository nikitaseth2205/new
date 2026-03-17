class account{
  id;
  balance;
  constructor(id,balance){
    this.id= id
    this.balance = balance
  }
  display(){
    console.log("Balance of id",this.id,"is",this.balance)
  }
}
let obj = new account(10,2000)
obj.display()