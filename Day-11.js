const input = "";

if (input) {
  console.log("User entered something.");
} else {
  console.log("Input is empty."); // This will run
}


// 🧠 What I Learned:
// ✅ Falsy Values (evaluated as false in Boolean context):

// false

// 0

// "" (empty string)

// null

// undefined

// NaN

// ✅ Everything else is Truthy, like:

// [] (empty array)

// {} (empty object)

// " " (space string)

// 42, "hello", true