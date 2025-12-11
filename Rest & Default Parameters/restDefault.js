console.log("=== Rest & Default Parameters ===");

// 1. Sum 
const sumAll = (...nums) => nums.reduce((a,b) => a + b);

console.log("1 + 2 + 3 + 4 =", sumAll(1,2,3,4));

// 2. Multiply 
const multiplyAll = (...nums) => nums.reduce((a,b) => a * b);

console.log("2 x 3 x 4 =", multiplyAll(2,3,4));

// 3. Default greet
const greetPerson = (name="Guest") => `Hello, ${name}!`;

console.log(greetPerson());
console.log(greetPerson("Alice"));

// 4. Default power
const power = (base, exponent=2) => base ** exponent;

console.log("3 squared:", power(3));
console.log("2 cubed:", power(2,3));

// 5. Find max 
const findMaxRest = (...arr) => Math.max(...arr);

console.log("Max of 5,10,3:", findMaxRest(5,10,3));

// 6. Join strings 
const joinStrings = (strings, separator = ",") => strings.join(separator);

console.log(joinStrings(["a","b","c"]));     
console.log(joinStrings(["x","y","z"], "-"));  

// 7. Array of first elements
const firstElements = (arr, n=1) => arr.slice(0,n);

console.log("First 2 elements of [1,2,3,4]:", firstElements([1,2,3,4], 2));

// 8. Array of last elements
const lastElements = (arr, n=1) => arr.slice(-n);

console.log("Last 2 elements of [1,2,3,4]:", lastElements([1,2,3,4], 2));

// 9. Repeat 
const repeatString = (str, times=2) => str.repeat(times);

console.log("Repeat 'Hi':", repeatString("Hi"));
console.log("Repeat 'Bye' 4 times:", repeatString("Bye",4));

// 10. Merge multiple arrays
const mergeMultipleArrays = (...arrays) => arrays.flat();

console.log("Merging [1,2],[3,4],[5]:", mergeMultipleArrays([1,2],[3,4],[5]));

// 11. Filter greater values
const filterGreater = (nums, limit = 0) => nums.filter(n => n > limit);

console.log("Numbers > 5:", filterGreater([2,6,8,3], 5));

// 12. Repeat elements in array
const repeatElements = (arr, times=2) => arr.flatMap(el => Array(times).fill(el));

console.log("Repeat [1,2] twice:", repeatElements([1,2]));

// 13. Greeting people
const greetMultiple = (...names) => names.map(n => `Hello, ${n}!`);

console.log(greetMultiple("Alice","Bob","Charlie"));

// 14. Find min 
const findMinRest = (...nums) => Math.min(...nums);

console.log("Min of 5,2,9:", findMinRest(5,2,9));

// 15. Create array from rest parameters
const createArray = (...items) => items;

console.log("Array from 1,2,3:", createArray(1,2,3));
