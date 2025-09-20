const express = require('express'); // Import the express module

const app = express(); // Create an instance of an Express application

// Start the server and listen on port 3000

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});