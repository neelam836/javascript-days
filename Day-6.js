//Today I explored one of the most powerful data structures in JavaScript: Arrays!

// 🔍 What I learned:
// ✅ How to declare arrays
// ✅ Access and modify elements
// ✅ Use built-in array methods like push(), pop(), shift(), unshift(), length
// ✅ Understand array mutability and immutability

const fruits = ["Apple", "Banana", "Orange"];
fruits.push("Mango");     // Add at end
fruits.pop();             // Remove from end
fruits.unshift("Grapes"); // Add at start
fruits.shift();           // Remove from start

console.log(fruits);      // Check final array
//[ 'Apple', 'Banana', 'Orange' ]
// [ 'Apple', 'Banana', 'Orange', 'Mango' ]  ==> fruits.push("Mango"); 
// [ 'Apple', 'Banana', 'Orange' ] ==> fruits.pop();
// [ 'Grapes', 'Apple', 'Banana', 'Orange' ] ==> fruits.unshift("Grapes");
// [ 'Apple', 'Banana', 'Orange' ] ==> fruits.shift();

console.log("Length of fruits array:", fruits.length); // 3
console.log("First fruit:", fruits[0]); // "Apple"
console.log("Last fruit:", fruits[fruits.length - 1]); // "Orange"

// ✅ Learned how to declare arrays
// ✅ Access and modify elements
// ✅ Practiced array operations
// ✅ Understood how arrays can hold mixed data types   