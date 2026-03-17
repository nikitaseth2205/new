

function promise1(){
  return new Promise((resolve, reject)=>{
    let success = true;
    if(success){
      resolve("task completed")
    }
    else{
      reject("task can't be completed")
    }
  });

}

async function runTask(){
  try{
    let result = await promise1();
    console.log(result);
  }
  catch(error){
    console.log(error);
  }
}

runTask();