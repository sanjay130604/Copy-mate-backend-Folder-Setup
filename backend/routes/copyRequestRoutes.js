const express = require('express');
const router = express.Router();
const CopyRequest = require('../models/CopyRequest');

// GET /api/copy -> list
router.get('/', async (req, res) => {
  const items = await CopyRequest.find().sort({ createdAt: -1 }).limit(50);
  res.json(items);
});

// GET /api/copy/:id -> single
router.get('/:id', async (req, res) => {
  const item = await CopyRequest.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

module.exports = router;