function display(callback) {
  console.log("Before callback");
  callback();
  console.log("After callback");
}

function sayHello() {
  console.log("Hello");
}

display(sayHello);