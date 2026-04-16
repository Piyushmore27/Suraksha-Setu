const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Run seed on startup
require('./database/seed');

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/overview', require('./routes/overview'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/insights', require('./routes/insights'));
app.use('/api/activity', require('./routes/activity'));
app.use('/api/settings', require('./routes/settings'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Suraksha Setu API running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🛡️  Suraksha Setu backend running on http://localhost:${PORT}`);
});
