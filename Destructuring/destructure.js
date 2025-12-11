console.log("=== Destructuring ===");

// 1. Array  
const arr1 = [10, 20];
const [a1, a2] = arr1;
console.log(a1, a2);

// 2. Skip values
const arr2 = [1, 2, 3];
const [, second] = arr2;
console.log(second);

// 3. Default values
const arr3 = [5];
const [x1, x2 = 100] = arr3;
console.log(x1, x2);

// 4. Swapping
let p = 1, q = 2;
[p, q] = [q, p];
console.log(p, q);

// 5. Rest array
const arr4 = [1,2,3,4];
const [firsts, ...rest] = arr4;
console.log(rest);

// 6. Nested array
const arr5 = [1, [2, 3]];
const [m, [n, o]] = arr5;
console.log(m, n, o);

// 7. Object
const user = {name:"Ali", age:20};
const {name, age} = user;
console.log(name, age);

// 8. Rename properties
const product = {id: 101, price: 500};
const {id: productId, price: productPrice} = product;
console.log(productId, productPrice);

// 9. Default object
const car = {brand:"Honda"};
const {brand, model="Unknown"} = car;
console.log(brand, model);

// 10. Nested object
const person = {info:{first:"Sara", last:"Khan"}};
const {info:{first, last}} = person;
console.log(first, last);

// 11. Rest object
const obj1 = {x:1, y:2, z:3};
const {x, ...others} = obj1;
console.log(others);

// 12. function params
const printUser = ({name, age}) => console.log(name, age);
printUser({name:"Sara", age:19});

// 13. Function with array
const sumFirstTwo = ([a,b]) => a + b;
console.log(sumFirstTwo([3,4]));

// 14. array + object
const arrUsers = [{id:1, name:"A"}, {id:2, name:"B"}];
const [{name: user1}, {name: user2}] = arrUsers;
console.log(user1, user2);

// 15. Deep nested
const deep = {
    a: {
        b: {
            c: 99
        }
    }
};
const {a: {b: {c}}} = deep;
console.log(c);
