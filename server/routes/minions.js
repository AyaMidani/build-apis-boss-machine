const express = require('express');
const router = express.Router();

const {
  getAllFromDatabase,
  getFromDatabaseById,
  addToDatabase,
  updateInstanceInDatabase,
  deleteFromDatabasebyId
} = require('../db');

// GET all minions
router.get('/', (req, res) => {
  res.send(getAllFromDatabase('minions'));
});

// POST create a minion
router.post('/', (req, res) => {
  const payload = { ...req.body };
  if (payload.salary !== undefined) payload.salary = Number(payload.salary);
  const created = addToDatabase('minions', payload); // DB assigns id
  res.status(201).send(created);
});

// Param loader for :minionId
router.param('minionId', (req, res, next, id) => {
  const minion = getFromDatabaseById('minions', id);
  if (!minion) return res.status(404).send();
  req.minion = minion;
  next();
});

// GET one minion
router.get('/:minionId', (req, res) => {
  res.send(req.minion);
});

// PUT update a minion
router.put('/:minionId', (req, res) => {
  const updated = { ...req.body, id: req.params.minionId };
  const saved = updateInstanceInDatabase('minions', updated);
  if (!saved) return res.status(400).send();
  res.send(saved);
});

// DELETE a minion
router.delete('/:minionId', (req, res) => {
  const ok = deleteFromDatabasebyId('minions', req.params.minionId);
  if (!ok) return res.status(404).send();
  res.status(204).send();
});

module.exports = router;
