const express = require('express');
const app = express();

const TIER = process.env.TIER || 'dev';
const PORT = process.env.PORT || 4001;

app.get('/triage/health', (req, res) => {
  res.json({
    system: 'MediPulse Triage',
    tier: TIER,
    status: 'OK'
  });
});

app.listen(PORT, () => {
  console.log(`MediPulse [${TIER}] listening on ${PORT}`);
});
