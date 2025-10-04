<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="images/my-icon.ico" type="image/x-icon" />

    <title>JavaScript Demo Assignment</title>
  </head>
  <body>
    <h1>JavaScript Assignment Demo</h1>
    <p id="greeting">Hello there!</p>
    <p id="loop-result"></p>
    <p id="condition-result"></p>

    <button id="changeTextBtn">Change Greeting</button>
    <button id="sumBtn">Show Sum of Numbers</button>

    <script src="script.js"></script>
  </body>
</html>

//script.jss 
// ============================================
// Part 1: Variables and Conditionals
// ============================================
let userName = "Alex";
let age = 20;

if (age >= 18) {
  document.getElementById("condition-result").innerText = `${userName} is an adult.`;
} else {
  document.getElementById("condition-result").innerText = `${userName} is a minor.`;
}

// ============================================
// Part 2: Custom Functions
// ============================================

// Function 1: Change greeting text
function changeGreeting() {
  document.getElementById("greeting").innerText = "Welcome to the JavaScript world!";
}

// Function 2: Calculate sum of numbers from 1 to n
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// ============================================
// Part 3: Loops Examples
// ============================================

// Example 1: For loop
let numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  console.log("Number:", numbers[i]);
}

// Example 2: While loop
let counter = 0;
while (counter < 3) {
  console.log("Counter:", counter);
  counter++;
}

// ============================================
// Part 4: DOM Interactions
// ============================================

// Interaction 1: Add click event to change greeting
document.getElementById("changeTextBtn").addEventListener("click", changeGreeting);

// Interaction 2: Show sum of numbers when button clicked
document.getElementById("sumBtn").addEventListener("click", function() {
  let total = calculateSum(10);
  document.getElementById("loop-result").innerText = `The sum of numbers 1-10 is ${total}.`;
});

// Interaction 3: Change page background on load
document.body.style.backgroundColor = "#f0f8ff";
