// Object creation
const person = {
  name: "Alice",
  age: 25,
  isStudent: false,
  greet: function () {
    console.log("Hi, I'm " + this.name);
  }
};

console.log(person.name);      // Access property
person.greet();                // Call method
person.city = "New York";     // Add new property
delete person.age;            // Delete property
console.log(person);           // Check final object


// ✅ Explored object creation and manipulation
// ✅ Learned about properties and methods
// ✅ Understood how to access and modify object properties
// ✅ Practiced adding and deleting properties
// ✅ Understood the concept of 'this' in methods
// ✅ Learned about object mutability and immutability