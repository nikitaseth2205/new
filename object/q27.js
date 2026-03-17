const user = {
  name: "Nikita",
  address: {
    city: "Delhi",
    pincode: 110001
  }
};

const { address: { city } } = user;

console.log(city);
