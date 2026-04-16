const express = require('express');
const router = express.Router();
const { findAll, insert } = require('../database/db');
const { v4: uuidv4 } = require('uuid');

// GET /api/activity
router.get('/', (req, res) => {
  const data = findAll('activityFeed');
  res.json(data);
});

// POST /api/activity (add new activity)
router.post('/', (req, res) => {
  const { type, severity, title, detail, status, seniorId } = req.body;
  const newActivity = {
    id: `act-${uuidv4()}`,
    seniorId: seniorId || 'user-1',
    type, severity, title, detail, status,
    time: 'Just now',
    createdAt: new Date().toISOString()
  };
  insert('activityFeed', newActivity);
  res.status(201).json(newActivity);
});

module.exports = router;
