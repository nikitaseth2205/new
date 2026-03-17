class BankAccount {

  constructor(acc_no, acc_balance){
    this.acc_no = acc_no;
    this.acc_balance = acc_balance;
  }

  async deposit(amount){
    try{
      if(amount <= 0){
        throw new Error("Invalid deposit amount");
      }

      this.acc_balance = this.acc_balance + amount;

      return "Deposit successful. Balance: " + this.acc_balance;
    }
    catch(error){
      throw error;
    }
  }

  async withdrawal(amount){
    try{
      if(amount > this.acc_balance){
        throw new Error("Insufficient balance");
      }

      this.acc_balance = this.acc_balance - amount;

      return "Withdrawal successful. Balance: " + this.acc_balance;
    }
    catch(error){
      throw error;
    }
  }
}

async function runBank(){
  try{

    let acc = new BankAccount(101, 1000);

    let d = await acc.deposit(500);
    console.log(d);

    let w = await acc.withdrawal(200);
    console.log(w);

  }
  catch(error){
    console.log("Error:", error.message);
  }
}

runBank();