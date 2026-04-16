const express = require('express');
const router = express.Router();
const { readCollection, writeCollection } = require('../database/db');

// GET /api/insights
router.get('/', (req, res) => {
  const data = readCollection('aiInsights');
  res.json(data);
});

// PATCH /api/insights
router.patch('/', (req, res) => {
  const current = readCollection('aiInsights');
  const updated = { ...current, ...req.body };
  writeCollection('aiInsights', updated);
  res.json(updated);
});

module.exports = router;
