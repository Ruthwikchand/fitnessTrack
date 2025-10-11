const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress'); 

// Create a new progress entry
router.post('/', async (req, res) => {
  try {
    const progress = await Progress.create(req.body);
    res.status(201).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all progress entries for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.params.userId });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a progress entry by ID
router.get('/:id', async (req, res) => {
  try {
    const progress = await Progress.findById(req.params.id);
    if (!progress) return res.status(404).json({ message: 'Progress not found' });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a progress entry
router.put('/:id', async (req, res) => {
  try {
    const progress = await Progress.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!progress) return res.status(404).json({ message: 'Progress not found' });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a progress entry
router.delete('/:id', async (req, res) => {
  try {
    const progress = await Progress.findByIdAndDelete(req.params.id);
    if (!progress) return res.status(404).json({ message: 'Progress not found' });
    res.json({ message: 'Progress deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
