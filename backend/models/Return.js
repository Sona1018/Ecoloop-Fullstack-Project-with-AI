const mongoose = require('mongoose');

const returnSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  packagingId: {
    type: String,
    required: true
  },
  scheduledDate: {
    type: Date,
    required: true
  },
  pickupDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  isSundayBonus: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Return', returnSchema);


