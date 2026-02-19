// Lab1_EventLoop.js
// This code shows you the ORDER that JavaScript executes things
console.log('🟢 STEP 1: I run first (synchronous code)');
// Change setTimeout delay to 1000ms (1 second)
setTimeout(() => {
 console.log('This takes 1 second!');
}, 15000);
// Add more Promises
Promise.resolve()
 .then(() => console.log('Promise 1'))
 .then(() => console.log('Promise 2'))
 .then(() => console.log('Promise 3'));
// What order do you expect?
// Try it and see!