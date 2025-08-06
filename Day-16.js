// ✅ Cloning Arrays
const original = [1, 2, 3];
const copy = [...original];

// ✅ Merging Arrays
const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = [...arr1, ...arr2]; // [1, 2, 3, 4]
console.log(merged);

// ✅ Using in Function Calls
const nums = [5, 6, 7];
// Math.max(...nums); // 7
console.log(Math.max(...nums));

// ✅ Cloning Objects
const person = { name: "Neelam", age: 25 };
const clone = { ...person };
console.log(clone); // { name: "Neelam", age: 25 }

// ✅ Merging Objects
const job = { role: "Developer" };
const user = { ...person, ...job };
console.log(user); // { name: "Neelam", age: 25, role: "Developer" }


// ✅ Using in Function Calls
function greet({ name, age }) {
  console.log(`Hello, my name is ${name} and I'm ${age} years old.`);
}       
greet({ ...person }); // Hello, my name is Neelam and I'm 25 years old.
// ✅ Practiced spread operator for arrays and objects
// ✅ Understood how to clone, merge, and use in function calls
// ✅ Learned about immutability and how spread operator helps in creating new instances