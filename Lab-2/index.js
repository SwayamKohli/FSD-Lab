/**
 * Lab 2: Core JavaScript Concepts
 * Demonstrates: variables, arrays, loops, functions, objects, and duplicate removal
 * Run via: node lab2.js  (or paste in browser console)
 */

// ─── 1. VARIABLES ───────────────────────────────────────────────
console.log("=== 1. Variables ===");

var legacyVar = "Declared with var (function-scoped)";
let blockScoped = "Declared with let (block-scoped)";
const immutable = "Declared with const (block-scoped, immutable binding)";

console.log(legacyVar);
console.log(blockScoped);
console.log(immutable);

// Reassignment
blockScoped = "Updated value";
// immutable = "Error!"; // ❌ TypeError: Assignment to constant variable.

// ─── 2. ARRAYS ──────────────────────────────────────────────────
console.log("\n=== 2. Arrays ===");

let fruits = ["Apple", "Banana", "Cherry", "Banana", "Date", "Apple"];
console.log("Original array:", fruits);

// Access & modify
console.log("First fruit:", fruits[0]);
fruits[1] = "Blueberry";
console.log("After update:", fruits);

// ─── 3. LOOPS ───────────────────────────────────────────────────
console.log("\n=== 3. Loops ===");

// for loop
console.log("for loop:");
for (let i = 0; i < 3; i++) {
    console.log(`Iteration ${i + 1}`);
}

// while loop
console.log("while loop:");
let count = 0;
while (count < 3) {
    console.log(`While count: ${++count}`);
}

// for...of loop
console.log("for...of loop:");
for (const fruit of fruits) {
    console.log(`Fruit: ${fruit}`);
}

// ─── 4. FUNCTIONS ───────────────────────────────────────────────
console.log("\n=== 4. Functions ===");

// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}

// Function expression
const add = function (a, b) {
    return a + b;
};

// Arrow function
const multiply = (x, y) => x * y;

console.log(greet("Swayam"));
console.log("Add:", add(5, 3));
console.log("Multiply:", multiply(4, 7));

// ─── 5. OBJECTS ─────────────────────────────────────────────────
console.log("\n=== 5. Objects ===");

const student = {
    name: "Swayam Kohli",
    age: 20,
    isEnrolled: true,
    courses: ["FSD", "DAA", "OS"],
    address: {
        city: "Noida",
        state: "Uttar Pradesh"
    },
    // Method
    introduce() {
        return `Hi, I'm ${this.name} from ${this.address.city}.`;
    },
    // Computed property
    ["grade" + "2025"]: "A+"
};

console.log("Student object:", student);
console.log("Introduction:", student.introduce());
console.log("Grade 2025:", student.grade2025);

// ─── 6. REMOVE DUPLICATES FROM ARRAY ────────────────────────────
console.log("\n=== 6. Remove Duplicates ===");

const arrayWithDuplicates = [1, 2, 2, 3, 4, 4, 5, "apple", "banana", "apple"];

// Method 1: Using Set (ES6) – most concise
const uniqueSet = [...new Set(arrayWithDuplicates)];
console.log("Method 1 (Set):", uniqueSet);

// Method 2: Using filter + indexOf
const uniqueFilter = arrayWithDuplicates.filter(
    (item, index) => arrayWithDuplicates.indexOf(item) === index
);
console.log("Method 2 (filter + indexOf):", uniqueFilter);

// Method 3: Using reduce
const uniqueReduce = arrayWithDuplicates.reduce((acc, current) => {
    return acc.includes(current) ? acc : [...acc, current];
}, []);
console.log("Method 3 (reduce):", uniqueReduce);

// Method 4: For objects (if needed later) – not used here since array has primitives

// Bonus: Case-insensitive for strings
const fruitsMixedCase = ["Apple", "apple", "BANANA", "banana"];
const uniqueCaseInsensitive = [...new Set(fruitsMixedCase.map(f => f.toLowerCase()))];
console.log("Case-insensitive unique:", uniqueCaseInsensitive);