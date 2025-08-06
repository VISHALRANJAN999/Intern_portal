const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// Dummy intern data
const internData = {
  name: 'Vishal Ranjan',
  referralCode: 'VishalRanjan2025',
  donationsRaised: 1200,
};

// GET: Intern Dashboard Data
app.get('/api/intern', (req, res) => {
  res.json(internData);
});

// GET: Dummy leaderboard
app.get('/api/leaderboard', (req, res) => {
  res.json([
    { name: 'Vishal', donations: $1500 },
    { name: 'Ranjan', donations: $1200 },
    { name: 'Rahul', donations: $800 },
  ]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Backend running on http://localhost:${PORT}`);
});
