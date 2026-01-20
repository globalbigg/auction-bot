const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('<h1 style="color: gold;">AUCTION WORKS</h1>');
});

app.listen(3000, () => {
  console.log('Server: http://localhost:3000');
});