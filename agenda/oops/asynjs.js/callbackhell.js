setTimeout(()=>{
  console.log("step 1")

    setTimeout(()=>{
      console.log("step 2")
    
        setTimeout(()=>{
          console.log("step 3")
        },10000)
      },5000)
    },10000)