/* =========================================
   Part 1: Variables, Conditionals, Basics
========================================= */
document.getElementById("checkAgeBtn").addEventListener("click", () => {
  let age = prompt("Enter your age:"); // user input
  age = parseInt(age);

  if (isNaN(age)) {
    document.getElementById("ageResult").textContent = "❌ Please enter a valid number.";
  } else if (age >= 18) {
    document.getElementById("ageResult").textContent = "✅ You are an adult.";
  } else {
    document.getElementById("ageResult").textContent = "👶 You are underage.";
  }
});

/* =========================================
   Part 2: Functions
========================================= */
// Function to calculate total price
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Event listener to call the function
document.getElementById("calculateBtn").addEventListener("click", () => {
  let total = calculateTotal(50, 3); // Example: price = 50, qty = 3
  document.getElementById("totalResult").textContent = `💰 Total = $${total}`;
});

/* =========================================
   Part 3: Loops
========================================= */
document.getElementById("loopBtn").addEventListener("click", () => {
  let list = document.getElementById("loopList");
  list.innerHTML = ""; // Clear before repopulating

  // Example: loop through numbers 1–5
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = `Item ${i}`;
    list.appendChild(li);
  }
});

/* =========================================
   Part 4: DOM Manipulation
========================================= */
// 1. Toggle text highlight
document.getElementById("toggleBtn").addEventListener("click", () => {
  let text = document.getElementById("domText");
  text.classList.toggle("highlight");
});

// 2. Add new list items dynamically
document.getElementById("addItemBtn").addEventListener("click", () => {
  let list = document.getElementById("dynamicList");
  let newItem = document.createElement("li");
  newItem.textContent = "New dynamic item";
  list.appendChild(newItem);
});

// 3. Change text on click
document.getElementById("domText").addEventListener("click", () => {
  document.getElementById("domText").textContent = "✨ You clicked me!";
});
