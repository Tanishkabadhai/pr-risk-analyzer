const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/analyze', async (req, res) => {
  const { repoUrl, prDescription } = req.body;

  if (!repoUrl || !prDescription) {
    return res.status(400).json({ error: 'Please provide both a repo URL and PR description.' });
  }

  // IBM Bob will be integrated here in the next step
  // For now we return a placeholder response
  res.json({
    risk: 'Analysis pending IBM Bob integration',
    repoUrl,
    prDescription
  });
});

app.listen(3000, () => {
  console.log('PR Risk Analyzer running on http://localhost:3000');
});