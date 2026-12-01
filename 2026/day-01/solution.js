const fs = require("fs");
const path = require("path");

// --- Part One ---

// 1. Read the puzzle input
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8");

// 2. Convert input into an array of numbers
const ids = input.trim().split(/\s+/).map(Number);

// 3. Count the frequency of each ID
const frequency = new Map();

for (const id of ids) {
  frequency.set(id, (frequency.get(id) || 0) + 1);
}

// 4. Sort IDs by frequency (highest first)
const sortedHighIds = [...frequency.entries()].sort((a, b) => b[1] - a[1]);

// 5. Extract the three most common IDs
const topThree = sortedHighIds.slice(0, 3);

const topThreeIds = topThree.map(([id]) => id);

// 6. Multiply the three IDs together
const answerOne = topThreeIds.reduce((product, id) => product * id, 1);

// 7. Output the results
console.log("Three most common IDs:", topThreeIds);
console.log("Answer one:", answerOne);

// --- Part Two ---

// 1. Sort IDs by frequency (lowest first)
const sortedLowIds = [...frequency.entries()].sort((a, b) => a[1] - b[1]);

// 2. Extract the three least common IDs
const leastThree = sortedLowIds.slice(0, 3);

const leastThreeIds = leastThree.map(([id]) => id);

// 3. Multiply the three IDs together
const answerTwo = leastThreeIds.reduce((product, id) => product * id, 1);

// 4. Output the results
console.log("Three least common IDs:", leastThreeIds);
console.log("Answer two:", answerTwo);
