const express = require('express');
const mongoose = require('mongoose');
const Return = require('../models/Return');
const User = require('../models/User');
const memoryStorage = require('../utils/memoryStorage');
const router = express.Router();

// Helper to check if MongoDB is connected
const isDbConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Get user returns
router.get('/user/:userId', async (req, res) => {
  try {
    if (isDbConnected()) {
      const returns = await Return.find({ userId: req.params.userId })
        .sort({ scheduledDate: -1 });
      return res.json(returns);
    } else {
      const returns = memoryStorage.returns
        .filter(r => r.userId === req.params.userId)
        .sort((a, b) => new Date(b.scheduledDate) - new Date(a.scheduledDate));
      return res.json(returns);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Schedule return
router.post('/', async (req, res) => {
  try {
    const { userId, packagingId, scheduledDate } = req.body;

    // Check if scheduled date is Sunday (bonus points)
    const date = new Date(scheduledDate);
    const isSunday = date.getDay() === 0;

    if (isDbConnected()) {
      const returnItem = new Return({
        userId,
        packagingId,
        scheduledDate,
        isSundayBonus: isSunday
      });

      await returnItem.save();
      return res.status(201).json(returnItem);
    } else {
      const returnId = `ret_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const returnItem = {
        _id: returnId,
        id: returnId,
        userId,
        packagingId,
        scheduledDate,
        isSundayBonus: isSunday,
        status: 'scheduled',
        pointsEarned: 0,
        createdAt: new Date()
      };

      memoryStorage.returns.push(returnItem);
      return res.status(201).json(returnItem);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Complete return
router.put('/:id/complete', async (req, res) => {
  try {
    // Calculate points (base 10, +5 for Sunday)
    let points = 10;

    if (isDbConnected()) {
      const returnItem = await Return.findById(req.params.id);
      if (!returnItem) {
        return res.status(404).json({ message: 'Return not found' });
      }

      if (returnItem.isSundayBonus) {
        points += 5;
      }

      returnItem.status = 'completed';
      returnItem.pickupDate = new Date();
      returnItem.pointsEarned = points;
      await returnItem.save();

      // Update user points
      const user = await User.findById(returnItem.userId);
      if (user) {
        user.loopPoints += points;
        await user.save();
      }

      return res.json(returnItem);
    } else {
      const returnItem = memoryStorage.returns.find(r => r.id === req.params.id || r._id === req.params.id);
      if (!returnItem) {
        return res.status(404).json({ message: 'Return not found' });
      }

      if (returnItem.isSundayBonus) {
        points += 5;
      }

      returnItem.status = 'completed';
      returnItem.pickupDate = new Date();
      returnItem.pointsEarned = points;

      // Update user points
      const user = memoryStorage.users.find(u => u.id === returnItem.userId);
      if (user) {
        user.loopPoints = (user.loopPoints || 0) + points;
      }

      return res.json(returnItem);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

