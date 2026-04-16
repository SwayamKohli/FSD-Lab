const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.txt');

// CREATE: Write initial data to file (overwrite if exists)
fs.writeFileSync(filePath, 'Initial content.\n', 'utf8');
console.log('CREATE: File created with initial content.');

// READ: Read and display file content
const content = fs.readFileSync(filePath, 'utf8');
console.log('READ:', content);

// UPDATE: Append new content to the file
fs.appendFileSync(filePath, 'Appended line.\n', 'utf8');
console.log('UPDATE: New line appended.');

// READ again to confirm update
const updatedContent = fs.readFileSync(filePath, 'utf8');
console.log('READ after update:', updatedContent);

// DELETE: Remove the file
fs.unlinkSync(filePath);
console.log('DELETE: File deleted.');

// Verify deletion (optional)
try {
    fs.readFileSync(filePath);
} catch (err) {
    if (err.code === 'ENOENT') {
        console.log('CONFIRM: File no longer exists.');
    }
}