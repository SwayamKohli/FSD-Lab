const fs = require('fs');

console.log('1. Synchronous code starts');

// Phase 1: Synchronous operations
console.log('2. Registering setTimeout (0ms)');
setTimeout(() => {
    console.log('5. setTimeout callback executed');
}, 0);

console.log('3. Registering setImmediate');
setImmediate(() => {
    console.log('6. setImmediate callback executed');
});

console.log('4. Starting file read (async I/O)');
fs.readFile(__filename, () => {
    console.log('7. I/O callback (readFile) executed');
});

console.log('8. Synchronous code ends');