// Lab1_Promises.js
// Promises are the modern way to handle async operations
const fs = require('fs').promises; // Note: .promises version!
console.log('=== READING FILE WITH PROMISES ===\n');
// Create a Promise that reads a file
function readEventFile(filename) {
 return fs.readFile(filename, 'utf8')
 // .then() runs AFTER file is read
 .then(data => {
 try {
 return JSON.parse(data); // Try to parse as JSON
 } catch (err) {
 throw err; // If parsing fails, throw error
 }
 })
 // .catch() runs if ANYTHING goes wrong
 .catch(error => {
    console.log('❌ Error reading file:', error.message);
 throw error; // Re-throw so calling code knows there was error
 });
}
// USING THE PROMISE:
readEventFile('sample.txt')
 .then(data => {
 console.log('✅ Successfully read file!');
 console.log('Data:', data);
 })
 .catch(error => {
 console.log('❌ Final error handler:', error.message);
 })
 .finally(() => {
 console.log('✅ Operation completed (either success or failure)');
 });
console.log('File reading started (promise created)...');
// Lab1_Promises_Chaining.js
// Read event1.json, then event2.json, then event3.json
// ONE AFTER ANOTHER
fs.readFile('event1.json', 'utf8')
 .then(data1 => {
 console.log('✅ Read event1:', data1);
 return fs.readFile('event2.json', 'utf8'); // Chain to next operation
 })
 .then(data2 => {
 console.log('✅ Read event2:', data2);
 return fs.readFile('event3.json', 'utf8'); // Chain again
 })
 .then(data3 => {
 console.log('✅ Read event3:', data3);
 console.log('✅ All files read in sequence!');
 })
 .catch(error => {
   console.log('❌ Error:', error.message);
 });
console.log('Starting to read files...');
