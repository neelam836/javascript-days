let a = 10, b = 3;
console.log("a+b :" , a + b); // 13
console.log("a % b :" , a % b); // 1
console.log("a > b :" , a > b); // true
console.log("a < b :" , a < b); // false
console.log("a == b :" , a == b); // false
console.log("a != b :" , a != b); // true
console.log("a === b :" , a === b); // false
console.log("a !== b :" , a !== b); // true
console.log("a++ :" , a++); // 10 (post-increment)
console.log("a :" , a); // 11 (after increment)
console.log("++b :" , ++b); // 4 (pre-increment)
console.log("b-- :" , b--); // 4 (post-decrement)
console.log("b :" , b); // 3 (after decrement)
console.log("a * b :" , a * b); // 33
console.log("a / b :" , a / b); // 3.6666666666666665
console.log("a ** b :" , a ** b); // 1331 (10 raised to the power of 3)
console.log("a - b :" , a - b); // 8
console.log("Hello" + " " + "World!"); // "Hello World!"
console.log( "string concatenation :"+"5" + 5); // "55" (string concatenation)
console.log( "string concatenation :"+ 5 + "5"); // "55" (string concatenation)
console.log( "5 - 2 :" , 5 - "2"); // 3 (string converted to number)
console.log("5 - 2 :" , "5" - 2); // 3 (string converted to number)
console.log("5 * 2 :" , "5" * 2); // 10 (string converted to number)

console.log("5 / 2 :" , "5" / 2); // 2.5 (string converted to number)
console.log("5 % 2 :" , "5" % 2); // 1 (string converted to number)
console.log("5 + 2 * 3 :" , 5 + 2 * 3); // 11 (multiplication before addition)
console.log("(5 + 2) * 3 :" , (5 + 2) * 3); // 21 (addition before multiplication)
console.log("5 > 3 && 3 < 2 :" , 5 > 3 && 3 < 2); // false (both conditions must be true)
console.log("5 > 3 || 3 < 2 :" , 5 > 3 || 3 < 2); // true (at least one condition is true)


console.log("5 == '5' :" , 5 == "5");  // true
console.log("5 === '5' :" , 5 === "5"); // false


console.log("true && false :" , true && false); // false
console.log("true || false :" , true || false); // true


let x = 5;
x += 2; // x = 7

let age = 20;
let isAdult = age >= 18 ? "Yes" : "No";
console.log("Is adult:", isAdult); // "Is adult: Yes" or "No" based on age


// ✅ Practiced arithmetic, comparison, and logical operators
// ✅ Understood operator precedence and associativity
// ✅ Explored type coercion and how it affects operations
// ✅ Learned about the ternary operator for conditional assignments

