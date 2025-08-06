const numbers = [1, 2, 3, 4, 5];

// 🔁 map - transform array
const squared = numbers.map(num => num * num); // [1, 4, 9, 16, 25]
console.log(squared);

// ✅ filter - get elements that match condition
const even = numbers.filter(num => num % 2 === 0); // [2, 4]
console.log(even);

// ➕ reduce - combine values
const sum = numbers.reduce((acc, val) => acc + val, 0); // 15
console.log(sum);

// 🔍 forEach - loop through elements
numbers.forEach(num => console.log(num));


// 🧪 some - check if any element satisfies condition
const hasEven = numbers.some(num => num % 2 === 0); // true
console.log(hasEven);
// 🧪 every - check if all elements satisfy condition
const allPositive = numbers.every(num => num > 0); // true
console.log(allPositive);


//
