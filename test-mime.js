const mime = require('mime-types');

const filePath = 'example.css';
const contentType = mime.lookup(filePath);

console.log(`MIME type for ${filePath} is: ${contentType}`);
