// Function Declaration
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Neelam"));

// Function Expression
const square = function (num) {
  return num * num;
};
console.log(square(5));

// Arrow Function
const add = (a, b) => a + b;
console.log(add(3, 4));
// Named Function Expression
const multiply1 = function multiply1(a, b) {
    return a * b;
    }


console.log(multiply1(6, 7));
// Function with Parameters and Return Value
function divide(a, b) {     
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
    }
console.log(divide(10, 2)); // 5
console.log(divide(10, 0)); // "Cannot divide by zero"


// Function with Multiple Parameters
function subtract(a, b) {
    return a - b;
    }
console.log(subtract(10, 5)); // 5



// Immediately Invoked Function Expression (IIFE)
(function () {
  console.log("This is an IIFE!");
})();


// Function with Default Parameters
function multiply(a, b = 1) {   
  return a * b;
}   
console.log(multiply(5)); // 5
console.log(multiply(5, 2)); // 10


// Function with Rest Parameters
function sum1(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}   
console.log(sum1(1, 2, 3, 4)); // 10


// Function with Spread Operator
function logValues(...values) {
  console.log(...values);
}
logValues("Hello", "World", 42); // "Hello World 42"

// Function with Destructuring
function printPerson({ name, age }) {   
    console.log(`Name: ${name}, Age: ${age}`);
}
const person = { name: "Neelam", age: 25 };
printPerson(person); // "Name: Neelam, Age: 25"
// Function with Object as Parameter
function createUser({ name, age, isDev = false }) {
    return { name, age, isDev };
}
const user = createUser({ name: "Neelam", age: 25 });
console.log(user); // { name: "Neelam", age: 25, isDev: false }

// Function Returning Another Function
function createCounter() {  
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3


// Function with Callback
function fetchData(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "Neelam" };
    callback(data);
  }, 1000);
}
fetchData((data) => {
  console.log("Fetched Data:", data);
});


// Function with Error Handling     
function safeDivide(a, b) {
  try {
    if (b === 0) throw new Error("Division by zero is not allowed.");
    return a / b;
  } catch (error) {
    console.error(error.message);
  }
}   
console.log(safeDivide(10, 2)); // 5
console.log(safeDivide(10, 0)); // "Division by zero is not allowed."


// Function with Closure
function makeCounter() {
    let count = 0;
    return {
        increment: function () {
        count++;
        return count;
        },
        decrement: function () {
        count--;
        return count;
        },
        getCount: function () {
        return count;
        }
    };
    }
const counterObj = makeCounter();
console.log(counterObj.increment()); // 1
console.log(counterObj.increment()); // 2
console.log(counterObj.decrement()); // 1
console.log(counterObj.getCount());  // 1
// Function with this Context
function Person(name) {
  this.name = name;
  this.greet = function () {
    console.log(`Hello, my name is ${this.name}`);
  };
}
const person22 = new Person("Neelam");
person22.greet(); // "Hello, my name is Neelam"


// Function with Bind, Call, and Apply
const obj = {
    name: "Neelam",
    greet: function (greeting) {
        console.log(`${greeting}, my name is ${this.name}`);
    }
    };
const anotherObj = { name: "Alice" };
obj.greet.call(anotherObj, "Hi"); // "Hi, my name is Alice
obj.greet.apply(anotherObj, ["Hello"]); // "Hello, my name is Alice"


// Using bind to create a new function with a specific context
const boundGreet = obj.greet.bind(anotherObj, "Hey");
boundGreet(); // "Hey, my name is Alice"


// Function with Array Methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
const filtered = numbers.filter(num => num > 2);
console.log(filtered); // [3, 4, 5]
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15


// Function with Higher-Order Functions

function higherOrderFunction(arr, callback) {
    return arr.map(callback);
    }

const numbersArray = [1, 2, 3, 4];
const squaredNumbers = higherOrderFunction(numbersArray, num => num * num);
console.log(squaredNumbers); // [1, 4, 9, 16]


// Function with Throttle and Debounce
function throttle(func, delay) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      return func(...args);
    }
  };
}
function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
}

// // Example usage of throttle
// const throttledLog = throttle(() => console.log("Throttled!"), 2000);
// setInterval(throttledLog, 500); // Logs "Throttled!" every 2 seconds

// Example usage of debounce
const debouncedLog = debounce(() => console.log("Debounced!"), 2000);
setInterval(debouncedLog, 500); // Logs "Debounced!" only after
// 2 seconds of inactivity


// Function with Async/Await
async function fetchDataAsync(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    console.log("Fetched Data:", data);
  } catch (error) {
    console.error("Fetch error:", error);
  }
}   
fetchDataAsync("https://jsonplaceholder.typicode.com/posts/1");


// Function with Generators
function* numberGenerator() {
    let num = 1;
    while (true) {
        yield num++;
    }
    }
const gen = numberGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3


// Function with Memoization
function memoize(func) {

    const cache = {};
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache[key]) {
        return cache[key];
        }
        const result = func(...args);
        cache[key] = result;
        return result;
    };
    }       
const factorial = memoize(function (n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
);
console.log(factorial(5)); // 120
console.log(factorial(6)); // 720 (uses cached value for factorial(5))
