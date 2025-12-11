console.log("=== Arrow Functions ===");

// 1. Addition
const add = (a, b) => a + b;
console.log("5 + 3 =", add(5, 3));

// 2. Squaring
const square = (x) => x * x;
console.log("8 square is:", square(8));

// 3. Sum of an array
const sumArray = (arr) => {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total;
}
console.log("Sum of [1,2,3,4]:", sumArray([1,2,3,4]));

// 4. Even numbers
const getEvenNumbers = (arr) => {
    let evenNumbers = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        }
    }
    return evenNumbers;
}
console.log("In [1,2,3,4,5], Even number are:", getEvenNumbers([1,2,3,4,5]));

// 5. Doubling
const doubleArray = (arr) => {
    let doubled = [];
    for (let i = 0; i < arr.length; i++) {
        doubled.push(arr[i] * 2);
    }
    return doubled;
}
console.log("Doubling [1,2,3]: ", doubleArray([1,2,3]));

// 6. Find largest number
const findMax = (arr) => Math.max(...arr);
console.log("Largest number in [5,10,2]:", findMax([5,10,2]));

// 7. Positive or negative
const isPositive = (num) => {
    if (num > 0) {
        return true;
    } else {
        return false;
    }
}
console.log("-5 is a positive number.", isPositive(-5));

// 8. Greeting
const greet = (name) => `Hello, ${name}!`
console.log(greet("Alice"));

// 9. Factorial 
const factorial = (n) => {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log("Factorial of 3 is:", factorial(3)); 

// 10. Find object
const people = [
    { name: "Alice", age: 25, city: "London" },
    { name: "Bob", age: 30, city: "Paris" },
    { name: "Charlie", age: 20, city: "New York" }
];

const findByName = (arr, name) => arr.find(person => person.name === name);

console.log(findByName(people, "Bob")); 

// 11. Ascending order
const sortAscending = (arr) => arr.slice().sort((a, b) => a - b);

console.log("Sorting [5,2,8,1]:", sortAscending([5,2,8,1]));

// 12. Reversing
const reverseString = (str) => str.split("").reverse().join("");

console.log("Reversing 'hello':", reverseString("hello"));

// 13. Check if a string is a palindrome
const isPalindrome = str => str === str.split("").reverse().join("");

console.log("Is 'madam' a palindrome?", isPalindrome("madam")); 

// 14. Merge two arrays together
const mergeArrays = (arr1, arr2) => [...arr1, ...arr2];

console.log("Merging [1,2] and [3,4]:", mergeArrays([1,2],[3,4]));

// 15. Remove duplicate numbers
const removeDuplicates = (arr) => [...new Set(arr)];

console.log("Removing duplicates [1,2,2,3]:", removeDuplicates([1,2,2,3]));

// 16. Flatten array
const flattenArray = (arr) => arr.flat();

console.log("Flattening [[1,2],[3,4]]:", flattenArray([[1,2],[3,4]]));

// 17. Count words
const countWords = str => str.split(" ").length;

console.log("'Hello world' has", countWords("Hello world"), "words.");

// 18. Uppercase
const uppercaseArray = arr => arr.map(letter => letter.toUpperCase());

console.log("Uppercasing ['a','b','c']:", uppercaseArray(['a','b','c']));

// 19. Generate a random number between min and max
const randomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

console.log("A random number between 1 and 10:", randomNumber(1,10));
