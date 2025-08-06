 What is the DOM?
The DOM (Document Object Model) is a programming interface for web documents.

When a web page is loaded, the browser creates a tree structure of all HTML elements.

JavaScript can use the DOM to read, change, add, or remove elements on the page.

🗂️ DOM Tree Example
html
Copy
Edit
<!DOCTYPE html>
<html>
  <head><title>Page Title</title></head>
  <body>
    <h1 id="title">Hello World</h1>
    <p class="desc">This is a paragraph.</p>
    <button id="clickMe">Click Me</button>
  </body>
</html>
This HTML becomes a tree-like structure:

less
Copy
Edit
html
 ├─ head
 │   └─ title
 └─ body
     ├─ h1#title
     ├─ p.desc
     └─ button#clickMe
📌 DOM Methods and Properties
1. Accessing Elements
js
Copy
Edit
document.getElementById("title");         // Single element by ID
document.getElementsByClassName("desc");  // Collection by class
document.getElementsByTagName("p");       // Collection by tag
document.querySelector("h1");             // First match
document.querySelectorAll(".desc");       // NodeList of all matches
2. Changing Content
js
Copy
Edit
document.getElementById("title").textContent = "New Title";
document.querySelector(".desc").innerHTML = "<b>Bold text</b>";
3. Changing Styles
js
Copy
Edit
document.querySelector("h1").style.color = "blue";
document.querySelector("h1").style.fontSize = "30px";
4. Changing Attributes
js
Copy
Edit
let btn = document.getElementById("clickMe");
btn.setAttribute("disabled", true);   // Add disabled attribute
btn.removeAttribute("disabled");      // Remove it
5. Creating & Appending Elements
js
Copy
Edit
let newPara = document.createElement("p");
newPara.textContent = "This is a new paragraph";
document.body.appendChild(newPara);
6. Removing Elements
js
Copy
Edit
let para = document.querySelector(".desc");
para.remove(); // Modern way
7. Event Listeners
js
Copy
Edit
document.getElementById("clickMe").addEventListener("click", function() {
  alert("Button was clicked!");
});
8. Traversing the DOM
js
Copy
Edit
let title = document.getElementById("title");
console.log(title.parentElement);       // body
console.log(title.nextElementSibling);  // paragraph
console.log(title.childNodes);          // child elements (if any)
🛠️ Example: Full DOM Manipulation
HTML
html
Copy
Edit
<h1 id="heading">Hello</h1>
<input type="text" id="inputField" />
<button id="changeBtn">Change Text</button>
JavaScript
js
Copy
Edit
document.getElementById("changeBtn").addEventListener("click", function () {
  const newText = document.getElementById("inputField").value;
  document.getElementById("heading").textContent = newText;
});
✅ When user types something and clicks the button, the <h1> text will change.

📦 Summary Table
Task	Method / Property
Get by ID	getElementById()
Get by class	getElementsByClassName()
Get by CSS selector	querySelector() / querySelectorAll()
Change text	textContent, innerHTML
Change style	.style.color, .style.fontSize
Add/remove attributes	setAttribute(), removeAttribute()
Add element	createElement(), appendChild()
Remove element	.remove()
Handle event	addEventListener()