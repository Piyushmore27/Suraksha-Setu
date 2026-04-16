const express = require('express');
const router = express.Router();
const { readCollection, writeCollection } = require('../database/db');

// GET /api/settings
router.get('/', (req, res) => {
  const data = readCollection('settings');
  res.json(data);
});

// PATCH /api/settings
router.patch('/', (req, res) => {
  const current = readCollection('settings');
  const updated = { ...current, ...req.body };
  writeCollection('settings', updated);
  res.json(updated);
});

module.exports = router;
