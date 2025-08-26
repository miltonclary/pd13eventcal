const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const app = express();

const dataFile = path.join(__dirname, 'signups.json');

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.use(express.static(__dirname));

app.get('/api/data', async (req, res) => {
  try {
    const data = await fs.readFile(dataFile, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).send('Error reading data file.');
  }
});

app.post('/api/data', async (req, res) => {
  try {
    await fs.writeFile(dataFile, JSON.stringify(req.body, null, 2));
    res.status(200).send('Data saved.');
  } catch (err) {
    res.status(500).send('Error saving data.');
  }
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Calendar available at http://10.172.1.57:${PORT}/pd13eventcal.html`);
});
