
//  Day-12.js
//  Conditional (Ternary) Operator Example
// 🛒 1. Shopping Discount Checker

let cartTotal = 1200;
let hasCoupon = true;

let finalAmount = hasCoupon && cartTotal > 1000 
  ? cartTotal * 0.9 
  : cartTotal;

console.log("Amount to Pay: ₹" + finalAmount);
// 💡 Used logical and ternary operators to apply discounts smartly!

// 🏠 2. Home Loan Eligibility Checker
let income = 80000;
let creditScore = 750;

let isEligible = income > 50000 && creditScore > 700
  ? "Eligible for Loan"
  : "Not Eligible for Loan";

console.log(isEligible);

// 🏫 3. Student Grade Checker
let marks = 85;

let grade = marks >= 90
  ? "A"
  : marks >= 75
  ? "B"
  : marks >= 60
  ? "C"
  : "D";

console.log("Student Grade:", grade);


// // 🕒 4. Greeting Based on Time of Day
// let hour = new Date().getHours();
// console.log("Current Hour:", hour);
// let greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

// console.log(greeting);

let hour = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false });

console.log("Current Hour (IST):", hour);

hour = parseInt(hour); // Ensure it's a number

let greeting = hour < 12
  ? "Good Morning"
  : hour < 18
  ? "Good Afternoon"
  : "Good Evening";

console.log(greeting);
