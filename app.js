// const { readFile, readdir } = require('fs');
// let os=require('os');
// let totalmem=os.totalmem();
// let freemem=os.freemem();
// console.log('Total Memory:', totalmem);
// console.log('Free Memory:', freemem);
// // or we can 
// // console.log(`Total Memory: ${totalmem}`);
// // console.log(`Free Memory: ${freemem}`);





// // console.log('OS Information:',os);
// //  console.log('OS Type:', os.type());
// //  console.log('OS Platform:', os.platform());
// //  console.log('OS Release:', os.release());
// //  console.log('OS Architecture:', os.arch());
// //  console.log('OS CPU Info:', os.cpus());
// //  console.log('OS Free Memory:', os.freemem());
// // console.log('OS Total Memory:', os.totalmem());
// // console.log('OS Uptime:', os.uptime(), 'seconds');
// // console.log('OS Network Interfaces:', os.networkInterfaces());
// let fs = require('fs'); // Declare only once

// // Reading from fentaw.txt
// fs.readFile('./fentaw.txt', 'utf8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log('File Content:', data);
// });

// // Writing to message.txt
// fs.writeFile('./message.txt', 'Hello, World! are you sure want to came here ', (err) => {
//     if (err) {
//         console.error('Error writing file:', err);
//         return;
//     }
//     console.log('File written successfully');
// });
// fs.readFile('./message.txt', 'utf8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log('File Content:', data);
// });



// const events = require('events');
// const eventEmitter = new events.EventEmitter();
// const myEventHandler = function () {
//     console.log('hi selam new aman selam byalew ');
// }
// eventEmitter.on('Abebe', myEventHandler);
// eventEmitter.emit('Abebe');
// this is all about seen the http methods 
// const http = require('http');
// console.log('Starting server...',http);
// to create your own servers
// const http = require("http");

// const server = http.createServer(function(req, res) {
//     console.log("request received");
//     res.end("hello there");
// });

// server.listen(4000, function() {
//     console.log("Server is listening on port 4000");
// });
//   what is the different between the two why the above is displayed twice 
// const http = require('http');

// const server = http.createServer(function(req, res) {
//     if (req.url === '/favicon.ico') {
//         res.writeHead(204); // No Content
//         res.end();
//         return;
//     }
//     console.log("Request received for:", req.url);
//     res.end("hello there");
// });

// server.listen(2000, function() {
//     console.log("Server is listening on port 2000");
// });

// conditional tags about this 
// const http = require('http');

// const server = http.createServer((req, res) => {
//     console.log('Request received for:', req.url);

//     if (req.url === '/') {
//         res.write("<h1>Welcome to the Home Page</h1>");
//         res.end();
//     } else if (req.url === '/about') {
//         res.write("<h1>This is the About Page</h1>");
//         res.end();
//     } else if (req.url === '/contact') {
//         res.write("<h1> this is Contact Us at");
//         res.end();
//     } else {
//         res.write("<h1>404 Not Found</h1>");
//         res.end();
//     }
// });

// server.listen(5000, () => {
//     console.log('Server is listening on port 5000');
// });
// const http = require('http');
// const fs = require('fs');
// const path = require('path');

// const serverMyStaticSite = http.createServer((req, res) => {
//     let reqpath = req.url;
//     console.log('Request received for:', reqpath);

//     // Default to index.html
//     if (reqpath === "/") {
//         reqpath = '/index.html';
//     }

//     // Construct the full path to the requested file
//     let requestedFile = path.join(__dirname, 'abebe', reqpath);
//     console.log('Requested file:', requestedFile);

//     // Read and serve the file
//     fs.readFile(requestedFile, (err, content) => {
//         if (err) {
//             res.writeHead(404, { 'Content-Type': 'text/plain' });
//             res.end('404 Not Found');
//         } else {
//             res.writeHead(200, { 'Content-Type': 'text/html' });
//             res.end(content);
//         }
//     });
// });

// serverMyStaticSite.listen(5050, () => {
//     console.log('Server is listening on port 5050');
// });


// we can use the mime apps to detect aoutomatically the type of the file
// const http = require('http');
// const fs = require('fs');
// const mime = require('mime-types').lookup;

// const bootstrapdemo = http.createServer((req, res) => {
//     let filePath = req.url;
//     if (filePath === '/') {
//         filePath = '/index.html';
//     }

//     let requestedFile = "./bootstrapdemo" + filePath;
//     console.log("Requested file path:", requestedFile);

//     fs.readFile(requestedFile, function(err, content) {
//         if (err) {
//             res.writeHead(404, { 'Content-Type': 'text/plain' });
//             res.end('404 Not Found');
//         } else {
//             const contentType = mime(filePath) || 'text/html';
//             res.writeHead(200, { 'Content-Type': contentType });
//             res.end(content);
//         }
//     });
// });

// const bootPort = 3000;
// bootstrapdemo.listen(bootPort, () => {
//     console.log(`✅ Server is listening on port http://localhost:${bootPort}`);
// });
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from 'bootstrapdemo' folder
app.use(express.static(path.join(__dirname, 'bootstrapdemo')));

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'bootstrapdemo', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Express server is running at http://localhost:${PORT}`);
});
https://github.com/fg0712/javascriptprojectpractice