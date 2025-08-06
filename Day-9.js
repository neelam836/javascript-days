// for loop
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}

// while loop
let x = 1;
while (x <= 3) {
  console.log("While loop - Step", x);
  x++;
}

// do-while loop
let y = 1;
do {
  console.log("Do While - Attempt", y);
  y++;
} while (y <= 2);

// for...of loop (arrays)
let fruits = ["apple", "banana", "mango"];
for (let fruit of fruits) {
  console.log(fruit);
}

// for...in loop (objects)
let student = { name: "Neelam", age: 22, course: "JS" };
for (let key in student) {
  console.log(key + ":", student[key]);
}


// forEach loop (arrays)
fruits.forEach((fruit, index) => {
  console.log(`Fruit ${index + 1}: ${fruit}`);
}); 
// map loop (arrays)
let numbers = [1, 2, 3];
let squared = numbers.map(num => num * num);
console.log(squared);

// filter loop (arrays)
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2]

// reduce loop (arrays)
let sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum);


// ✅ Explored different types of loops in JavaScript
// ✅ Understood how to iterate over arrays and objects 
// ✅ Learned about for, while, do-while, for...of, for...in, forEach, map, filter, and reduce
// ✅ Practiced using loops for various tasks
