// server/routes/meetings.js
const express = require('express');
const router = express.Router();

const {
  getAllFromDatabase,
  addToDatabase,
  deleteAllFromDatabase,
  createMeeting
} = require('../db');

// GET all meetings
router.get('/', (req, res) => {
  res.send(getAllFromDatabase('meetings'));
});

// POST create a meeting (no body; auto-generated)
router.post('/', (req, res) => {
  const meeting = createMeeting();
  const created = addToDatabase('meetings', meeting);
  res.status(201).send(created);
});

// DELETE all meetings
router.delete('/', (req, res) => {
  deleteAllFromDatabase('meetings');
  res.status(204).send();
});

module.exports = router;
