console.log("=== Higher-Order Functions ===");

// 1. Function returns a function
function greets(name) {
    return function(message) {
        return "Hello " + name + ", " + message;
    }
}
const greetAli = greets("Ali");

console.log(greetAli("have a great day!"));

// 2. return function as argument
function calculator(a, b, operation) {
    return operation(a, b);
}
function adds(x, y) { return x + y; }
function multiplys(x, y) { return x * y; }

console.log("5 + 3 =", calculator(5, 3, adds));
console.log("5 x 3 =", calculator(5, 3, multiplys));

// 3. Map
function customMap(arr, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i], i, arr));
    }
    return result;
}
const numbers = [1,2,3,4];
const doubled = customMap(numbers, function(n) { return n * 2; });

console.log("Doubled array:", doubled);

// 4. Filter
function customFilter(arr, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            result.push(arr[i]);
        }
    }
    return result;
}
const evenNumbers = customFilter(numbers, function(n) { return n % 2 === 0; });
console.log("Even numbers:", evenNumbers);

// 5. Reduce
function customReduce(arr, callback, initialValue) {
    let accumulator = initialValue;
    for (let i = 0; i < arr.length; i++) {
        accumulator = callback(accumulator, arr[i]);
    }
    return accumulator;
}
const sum = customReduce(numbers, function(acc, val) { return acc + val; }, 0);
console.log("Sum of numbers:", sum);

// 6. returning a multiplier function
function multiplier(factor) {
    return function(num) {
        return num * factor;
    }
}
const triple = multiplier(3);

console.log("Triple 5 =", triple(5));

// 7. logging before and after callback
function logger(callback) {
    console.log("Before callback");
    callback();
    console.log("After callback");
}
logger(function() { console.log("Inside callback"); });

// 8. Compose two functions
function compose(f, g) {
    return function(x) {
        return f(g(x));
    }
}
function addOne(n) { return n + 1; }
function double(n) { return n * 2; }
const doubleThenAddOne = compose(addOne, double);
console.log("Double of 5 Then Add One =", doubleThenAddOne(5));

// 9. Function that filters and maps
function filterAndMap(arr, filterFn, mapFn) {
    return arr.filter(filterFn).map(mapFn);
}
const result = filterAndMap([1,2,3,4,5], function(n){ return n % 2 === 0 }, function(n){ return n*10 });

console.log("Filter even and multiply by 10:", result);

// 10. return callback multiple times
function repeat(callback, times) {
    for (let i = 0; i < times; i++) {
        callback(i);
    }
}
repeat(function(i) { console.log("Repetition", i+1); }, 3);
