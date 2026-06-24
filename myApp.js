let express = require('express');
let app = express();
console.log("Hello World");

const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(port, () => {
  console.log('Hello World'); // This logs to console
  console.log(`Server running at http://localhost:3000`);
});




































 module.exports = app;
