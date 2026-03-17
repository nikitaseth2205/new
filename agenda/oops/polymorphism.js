class shape {
  area(){
    console.log("area is defined")
  }
}
class circle extends shape {
  area(radius){
    console.log(radius*radius*3.14)
  }
}

class square extends shape {
  area(side){
    console.log(side*side)
  }
}

let objsq = new square
let objci = new circle

console.log(objsq.area(2))