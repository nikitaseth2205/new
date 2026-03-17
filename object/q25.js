const student = {
  name: "Nikita",
  age: 20,
  course: "BTech",
  city: "chd"
};

const { city = "Delhi" } = student;

console.log(city);
