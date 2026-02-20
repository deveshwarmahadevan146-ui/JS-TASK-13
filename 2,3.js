function getUser() {
  return new Promise((resolve, reject) => {
    let user = true;

    if (!user) {
      reject(new Error("User not found"));
    } else {
      resolve("John");
    }
  });
}

getUser()
  .then((name) => {
    console.log("User:", name);
    return "Welcome " + name;   
  })
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });
