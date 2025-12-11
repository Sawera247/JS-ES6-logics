console.log("=== Promises & Async/Await ===");

// 1. promise resolves
const simplePromise = () => new Promise((resolve) => resolve("Promise resolved!"));

simplePromise().then(msg => console.log(msg));

// 2. Promise rejects
const rejectPromise = () => new Promise((resolve, reject) => reject("Promise rejected!"));

rejectPromise().catch(err => console.log(err));

// 3. Delay
const delay = (ms) => new Promise(resolve => setTimeout(() => resolve(`Waited ${ms}ms`), ms));

delay(1000).then(msg => console.log(msg));

// 4. Async function
const asyncReturn = async () => "Hello from async!";

asyncReturn().then(msg => console.log(msg));

// 5. Async function with await
const asyncDelay = async () => {
    const msg = await delay(500);
    console.log("Async delay:", msg);
}
asyncDelay();

// 6. Fetch
const fetchData = () => new Promise(resolve => resolve(
    {id:1, name:"Alice"}
));
const getData = async () => {
    const data = await fetchData();
    console.log("Fetched data:", data);
}
getData();

// 7. Multiple promises
const p1 = Promise.resolve(1);
const p2 = Promise.resolve(2);
const p3 = Promise.resolve(3);

Promise.all([p1,p2,p3]).then(results => console.log("All results:", results));

// 8. Promise.race 
const p4 = new Promise(resolve => setTimeout(() => resolve("First!"), 300));
const p5 = new Promise(resolve => setTimeout(() => resolve("Second!"), 500));

Promise.race([p4,p5]).then(winner => console.log("Winner:", winner));

// 9. Error handling
const asyncError = async () => {
    try {
        await Promise.reject("Something went wrong!");
    } catch(err) {
        console.log("Caught error:", err);
    }
}
asyncError();

// 10. Chaining promises
const chainPromises = () => Promise.resolve(2)
    .then(n => n*2)
    .then(n => n+1);

chainPromises().then(result => console.log("Chained result:", result));

// 11. Async function
const asyncArray = async () => [1,2,3].map(x => x*2);

asyncArray().then(result => console.log("Async array doubled:", result));

// 12. Simulate API call with delay
const fakeAPI = (value) => new Promise(resolve => setTimeout(() => resolve(value), 400));

const getAPIData = async () => {
    const a = await fakeAPI("Data 1");
    const b = await fakeAPI("Data 2");
    console.log("API data:", [a,b]);
}
getAPIData();

// 13. Conditional resolve/reject
const conditionalPromise = (num) => new Promise((resolve,reject) => {
    if(num > 5) {resolve("Greater than 5!");}
    else if(num === 5) {resolve("Exactly 5!");}
    else {reject("Less than 5!");}
});

conditionalPromise(7).then(console.log).catch(console.log);
conditionalPromise(3).then(console.log).catch(console.log);
conditionalPromise(5).then(console.log).catch(console.log);

// 14. Async function with loop
const asyncLoop = async () => {
    for(let i=1;i<=3;i++){
        const msg = await delay(i*200);
        console.log("Loop message:", msg);
    }
}
asyncLoop();

// 15. Multiple async tasks in parallel
const asyncTask = (id) => delay(id*100).then(() => `Task ${id} done`);

Promise.all([asyncTask(1), asyncTask(2), asyncTask(3)])
    .then(results => console.log("Parallel tasks:", results));
