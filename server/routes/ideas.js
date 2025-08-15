const express = require('express');
const router = express.Router();

const {
  getAllFromDatabase,
  getFromDatabaseById,
  addToDatabase,
  updateInstanceInDatabase,
  deleteFromDatabasebyId
} = require('../db');

const checkMillionDollarIdea = require('../checkMillionDollarIdea');

// GET all ideas
router.get('/', (req, res) => {
  res.send(getAllFromDatabase('ideas'));
});

// POST create idea (must pass the million-dollar check)
router.post('/', checkMillionDollarIdea, (req, res) => {
  const created = addToDatabase('ideas', req.body);
  res.status(201).send(created);
});

// Param loader for :ideaId
router.param('ideaId', (req, res, next, id) => {
  const idea = getFromDatabaseById('ideas', id);
  if (!idea) return res.status(404).send();
  req.idea = idea;
  next();
});

// GET one idea
router.get('/:ideaId', (req, res) => {
  res.send(req.idea);
});

// PUT update idea (must pass the million-dollar check)
router.put('/:ideaId', checkMillionDollarIdea, (req, res) => {
  const updated = { ...req.body, id: req.params.ideaId };
  const saved = updateInstanceInDatabase('ideas', updated);
  if (!saved) return res.status(400).send();
  res.send(saved);
});

// DELETE idea
router.delete('/:ideaId', (req, res) => {
  const ok = deleteFromDatabasebyId('ideas', req.params.ideaId);
  if (!ok) return res.status(404).send();
  res.status(204).send();
});

module.exports = router;
