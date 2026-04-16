const express = require('express');
const router = express.Router();
const { readCollection, writeCollection } = require('../database/db');

// GET /api/overview
router.get('/', (req, res) => {
  const data = readCollection('systemOverview');
  res.json(data);
});

// PATCH /api/overview
router.patch('/', (req, res) => {
  const current = readCollection('systemOverview');
  const updated = { ...current, ...req.body };
  writeCollection('systemOverview', updated);
  res.json(updated);
});

module.exports = router;
