// backend/routes/users.js
const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User'); // ensure path correct
const router = express.Router();

// health check or test route
router.get('/test', (req, res) => {
  res.json({ ok: true, msg: 'users route working' });
});

// example: get current user by id (adjust to your auth middleware)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, error: 'Invalid user id' });
    }
    const user = await User.findById(id).select('-password');
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Export the router — THIS LINE IS CRUCIAL
module.exports = router;
