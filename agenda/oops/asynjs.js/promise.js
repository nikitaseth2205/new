function myCallback(){
    console.log("This is a callback function");
}

let mypromise = new Promise(function(resolve,reject){
    let success = false;

    if(success){
        resolve("task completed")
    }
    else{
        reject("can't complete task")
    }
})

mypromise
.then((value)=>console.log(value))
.catch((error)=>console.log(error))
.finally(()=>myCallback())