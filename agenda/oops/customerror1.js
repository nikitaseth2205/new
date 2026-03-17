class UsernameError extends Error {
  constructor(message) {
    super(message);
    this.name = "UsernameError";
  }
}

class PasswordError extends Error {
  constructor(message) {
    super(message);
    this.name = "PasswordError";
  }
}

function userid(name, password) {
  if (name !== "nikita") {
    throw new UsernameError("Invalid username");
  } 
  else if (password !== "nikita123") {
    throw new PasswordError("Invalid password");
  }
  
  return "Successfully login!!";
}

try {
  console.log(userid("nikita", "nikita12"));
}
catch (error) {
  if (error instanceof UsernameError) {
    console.log("Username error:", error.message);
  }
  else if (error instanceof PasswordError) {
    console.log("Password error:", error.message);
  }
  else {
    console.log("Unknown error:", error.message);
  }
}