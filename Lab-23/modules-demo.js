const url = require('url');
const EventEmitter = require('events');
const querystring = require('querystring');
const zlib = require('zlib');

// 1. URL Module
console.log('--- URL Module ---');
const urlString = 'https://www.amity.edu/path?name=Swayam&dept=CSE';
const parsedUrl = url.parse(urlString, true);
console.log('Protocol:', parsedUrl.protocol);
console.log('Host:', parsedUrl.host);
console.log('Pathname:', parsedUrl.pathname);
console.log('Query Object:', parsedUrl.query);

// 2. QueryString Module
console.log('\n--- QueryString Module ---');
const obj = { name: 'Swayam', dept: 'CSE' };
const queryString = querystring.stringify(obj);
console.log('Serialized:', queryString);
console.log('Parsed back:', querystring.parse(queryString));

// 3. Buffer Module
console.log('\n--- Buffer Module ---');
const str = 'Hello Amity!';
const buf = Buffer.from(str, 'utf8');
console.log('Original string:', str);
console.log('Buffer (hex):', buf.toString('hex'));
console.log('Decoded from buffer:', buf.toString('utf8'));

// 4. Events Module
console.log('\n--- Events Module ---');
class MyEmitter extends EventEmitter {}
const myEmitter = new MyEmitter();

myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

myEmitter.emit('greet', 'Swayam');

// 5. Zlib Module (Compression)
console.log('\n--- Zlib Module ---');
const input = 'This is a sample text for compression demo in Node.js lab.';
const compressed = zlib.deflateSync(input);
const decompressed = zlib.inflateSync(compressed).toString();
console.log('Original length:', input.length);
console.log('Compressed length:', compressed.length);
console.log('Decompressed matches:', input === decompressed);

// 6. Timer Methods
console.log('\n--- Timer Methods ---');

// setTimeout
setTimeout(() => {
    console.log('setTimeout executed after 1 second.');
}, 1000);

// setInterval + clearInterval
let count = 0;
const intervalId = setInterval(() => {
    count++;
    console.log(`setInterval tick ${count}`);
    if (count === 3) {
        clearInterval(intervalId);
        console.log('setInterval stopped after 3 ticks.');
    }
}, 500);