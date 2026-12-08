const express = require('express');
const { getGreeting } = require('./greetingService');

const app = express();
app.use(express.json());

app.get('/api/greet', (req, res) => {
  const message = getGreeting(req.query.name);
  res.json({ message });
});

module.exports = app;
