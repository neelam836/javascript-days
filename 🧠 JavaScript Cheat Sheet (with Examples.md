🧠 JavaScript Cheat Sheet (with Examples)
🔹 1. Variables
js
Copy
Edit
var name = "Alice";     // Function-scoped
let age = 25;           // Block-scoped
const PI = 3.14;        // Constant value


🔹 2. Data Types
String: "Hello"

Number: 123, 3.14

Boolean: true, false

Null: null

Undefined: undefined

Object: { key: "value" }

Array: [1, 2, 3]

js
Copy
Edit
console.log(typeof "Hello"); // string

🔹 3. Operators
Arithmetic: +, -, *, /, %, **

Comparison: ==, ===, !=, <, >, <=, >=

Logical: &&, ||, !

Assignment: =, +=, -=, *=, /=


🔹 4. Control Flow
js
Copy
Edit
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
js
Copy
Edit
let result = (age >= 18) ? "Adult" : "Minor";


🔹 5. Loops
js
Copy
Edit
for (let i = 0; i < 5; i++) {
  console.log(i);
}

while (condition) {
  // code
}

🔹 6. Functions
js
Copy
Edit
function greet(name) {
  return "Hello " + name;
}

const greetArrow = (name) => `Hi ${name}`;


🔹 7. Arrays
js
Copy
Edit
let arr = [1, 2, 3];
arr.push(4); // [1, 2, 3, 4]

arr.map(n => n * 2);   // [2, 4, 6]
arr.filter(n => n > 2); // [3]

🔹 8. Objects
js
Copy
Edit
let user = { name: "John", age: 30 };
console.log(user.name);

🔹 9. Destructuring
js
Copy
Edit
const { name, age } = user;
const [a, b] = [1, 2];

🔹 10. Template Literals
js
Copy
Edit
let message = `Hello, my name is ${name}`;

🔹 11. Events (DOM)
js
Copy
Edit
document.getElementById("btn").addEventListener("click", () => {
  alert("Button clicked");
});

🔹 12. DOM Manipulation
js
Copy
Edit
document.querySelector("h1").textContent = "New Heading";

🔹 13. Promises & Async/Await
js
Copy
Edit
fetch("https://api.example.com")
  .then(res => res.json())
  .then(data => console.log(data));

async function getData() {
  let res = await fetch("...");
  let data = await res.json();
}

🔹 14. Local Storage
js
Copy
Edit
localStorage.setItem("name", "Alice");
let name = localStorage.getItem("name");

🔹 15. Error Handling
js
Copy
Edit
try {
  throw new Error("Something went wrong");
} catch (e) {
  console.log(e.message);
}

🔹 16. Useful Methods
js
Copy
Edit
"abc".toUpperCase();
[1, 2, 3].includes(2);
Object.keys({ a: 1 });  // ["a"]

🔹 17. ES6 Features
Arrow functions

let and const

Template literals

Destructuring

Spread & Rest (...)

Modules: import / export

