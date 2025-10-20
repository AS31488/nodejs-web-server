const PORT = process.env.PORT || 8000;
const http = require('http');
const fs = require('fs');
const path = require('path');
const { StatusCodes } = require('http-status-codes');

console.log(`The server will listen on port ${PORT}`);
console.log(`The 'http' module has been imported.`);
console.log(`The 'fs' module has been imported.`);
console.log(`The 'path' module has been imported.`);
console.log(`The 'StatusCodes' object from http-status-codes is available.`);
console.log(`HTTP Status 200: ${StatusCodes.OK}`);

// Import resources for API
const resources = require("./models/resources");

// Create error handling / response
const sendErrorResponse = (res) => {
  res.writeHead(StatusCodes.NOT_FOUND, {
    "Content-Type": "text/html",
  });
  res.end('<h1>Resource not found</h1>');
};

// Create Web Server
const server = http.createServer((req, res) => {
  const url = req.url;

  // Implement healthcheck URL at /healthcheck
  if (url === "/healthcheck") {
    res.writeHead(StatusCodes.OK, { 'Content-Type': "text/html" });
    res.end('<h1>Server is Running</h1>');
  } 
  // Serve static file for /views/index.html
  else if (url === "/views/index.html" || url === "/") {
    const filePath = path.join(__dirname, "views", "index.html");
    fs.readFile(filePath, (error, data) => {
      if (error) {
        sendErrorResponse(res);
      } else {
        res.writeHead(StatusCodes.OK, { 'Content-Type': 'text/html' });
        res.end(data);
      }
    });
  }
  // Add a basic api to serve resources.js
  else if (url === "/api/resources") {
    res.writeHead(StatusCodes.OK, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(resources));
  }
  // Handle 404 for all other requests
  else {
    sendErrorResponse(res);
  }
});

server.listen(PORT, () => {
  console.log(`The server has started and is listening on port number: ${PORT}`);
});