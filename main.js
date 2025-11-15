/**
 * My Expense Tracker CLI
 *
 * @author Tegar Wijaya Kusuma
 * @date 13 - 14 November 2025 - day 6 - 7
 */

// An array, I'll explain the structure below.
// An array works like a cabinet
// This one doesn't have keys but it has indexes with `id`
const expenses = [
  { id: 1, description: "OpenAI Subscription", amount: 200, category: "AI" }, // An object inside the drawer.
  { id: 2, description: "Gemini Subscription", amount: 179.98, category: "AI" },
  {
    id: 3,
    description: "Sink Repair",
    amount: 321.21,
    category: "Maintenance",
  },
];

// 1. Display All Expenses (formatted) using array.forEach();
// I finally fixed challenge number 1, I can assume that the parameter for .map works similarly like a function.
// The `item` parameter here could be interpreted as if calling the array `Expense` directly.
const displayAllExpenses = expenses.map((item) => {
  return `${item.id}. ${item.description} - $${item.amount.toFixed(2)} [${
    item.category
  }]`;
});
console.log("\n=== 1. All Expenses ===");
console.log(displayAllExpenses);

// 2. Calculate Total Spending
// First, we're separating the `amount` in an array to a variable.
const calculateTotalSpending = expenses.map((total) => {
  return total.amount;
});

// After separating it, we can directly use reduce and calculate its total.
const total = calculateTotalSpending.reduce((sum, amount) => {
  return sum + amount;
}, 0);
console.log("\n=== 2. Calculate total spending ===");
console.log(`$${total.toFixed(2)}`);

// 3. Show Expenses by Category
// Separate the array for the category alone
const expensesByCategory = expenses.filter((item) => {
  return item.category === "AI";
});

// I changed the value for the category to show that it works.
console.log("\n=== 3. Expense by category ===");
console.log(expensesByCategory);

// 4. Find Expensive Items
// Finally fixed it, there's a separated array with amount object inside.
// I'm copying the value amount array value unto a new const to be used in
// .filter first as the challenge demands.
// Apparently you don't need to separate it into a new array if you can do it like this.
const expensiveItem = expenses.filter((item) => {
  return item.amount >= 210;
});
console.log("\n=== 4. Find expensive items ===");
console.log(expensiveItem);

// 5. Currency Conversion
// My original code
const convertAmountToCurrency = calculateTotalSpending.map((convert) => {
  return convert / 1.5;
});
console.log("\n=== 5. Currency conversion ===");
console.log(convertAmountToCurrency);

// Gemini's recommendation, this is recommended after I finished the challenge so no cheating/spoiler, don't worry.
// The "pro" way to do this is to return the full objects,
// but with the amount changed.
// This uses the spread operator (...) to copy the file.
const convertedExpense = expenses.map((item) => {
  return {
    ...item, // <-- "Copy all properties from the original file"
    amount: parseFloat((item.amount / 1.5).toFixed(2)), // "But overwrite the 'amount' property"
  };
});
console.log("\n=== 5.1. Currency conversion from Gemini's ===");
console.log(convertedExpense);

// 6. Get Unique Categories
// There's an existing array with an object category inside, I can re-use it.
// The better version from Copilot.
const uniqueCategory = new Set(expenses.map((item) => item.category));

const getUniqueCategory = new Set(uniqueCategory);

// YEAH!!! I just passed the existing array into Set and it handle it by itself.
console.log("\n=== 6. Get unique category ===");
console.log(getUniqueCategory);
