const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');
const Return = require('../models/Return');
const memoryStorage = require('../utils/memoryStorage');
const router = express.Router();

// Helper to check if MongoDB is connected
const isDbConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Get dashboard data
router.get('/:userId', async (req, res) => {
  try {
    if (isDbConnected()) {
      const user = await User.findById(req.params.userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const returns = await Return.find({ userId: req.params.userId, status: 'completed' });

      const dashboardData = {
        loopPoints: user.loopPoints || 0,
        plasticSaved: user.plasticSaved || 0,
        co2Saved: user.co2Saved || 0,
        badges: user.badges || [],
        milestones: user.milestones || [],
        totalReturns: returns.length,
        recentReturns: returns.slice(0, 5)
      };

      return res.json(dashboardData);
    } else {
      const user = memoryStorage.users.find(u => u.id === req.params.userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const returns = memoryStorage.returns.filter(r => r.userId === req.params.userId && r.status === 'completed');

      const dashboardData = {
        loopPoints: user.loopPoints || 0,
        plasticSaved: user.plasticSaved || 0,
        co2Saved: user.co2Saved || 0,
        badges: user.badges || [],
        milestones: user.milestones || [],
        totalReturns: returns.length,
        recentReturns: returns.slice(0, 5)
      };

      return res.json(dashboardData);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user stats
router.put('/:userId/stats', async (req, res) => {
  try {
    const { plasticSaved, co2Saved } = req.body;
    
    if (isDbConnected()) {
      const user = await User.findById(req.params.userId);
      if (user) {
        user.plasticSaved += plasticSaved || 0;
        user.co2Saved += co2Saved || 0;
        await user.save();
        return res.json(user);
      }
    } else {
      const user = memoryStorage.users.find(u => u.id === req.params.userId);
      if (user) {
        user.plasticSaved = (user.plasticSaved || 0) + (plasticSaved || 0);
        user.co2Saved = (user.co2Saved || 0) + (co2Saved || 0);
        const { password, ...userWithoutPassword } = user;
        return res.json(userWithoutPassword);
      }
    }

    res.status(404).json({ message: 'User not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

