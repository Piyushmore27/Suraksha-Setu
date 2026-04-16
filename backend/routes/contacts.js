const express = require('express');
const router = express.Router();
const { findAll, findById, insert, update, remove } = require('../database/db');
const { v4: uuidv4 } = require('uuid');

// GET /api/contacts
router.get('/', (req, res) => {
  const contacts = findAll('contacts');
  res.json(contacts);
});

// GET /api/contacts/:id
router.get('/:id', (req, res) => {
  const contact = findById('contacts', req.params.id);
  if (!contact) return res.status(404).json({ error: 'Contact not found' });
  res.json(contact);
});

// POST /api/contacts
router.post('/', (req, res) => {
  const { name, relation, detail, role, phone, email, seniorId } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone required' });
  const newContact = {
    id: `contact-${uuidv4()}`,
    seniorId: seniorId || 'user-1',
    name, relation, detail, role: role || 'SECONDARY',
    status: 'VERIFICATION PENDING',
    verified: false,
    lastActive: null,
    available: null,
    phone, email,
    createdAt: new Date().toISOString()
  };
  insert('contacts', newContact);
  res.status(201).json(newContact);
});

// PATCH /api/contacts/:id
router.patch('/:id', (req, res) => {
  const updated = update('contacts', req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Contact not found' });
  res.json(updated);
});

// DELETE /api/contacts/:id
router.delete('/:id', (req, res) => {
  const deleted = remove('contacts', req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Contact not found' });
  res.json({ success: true });
});

module.exports = router;
