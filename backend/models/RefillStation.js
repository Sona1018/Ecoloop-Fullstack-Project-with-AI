const mongoose = require('mongoose');

const refillStationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  zipCode: {
    type: String,
    required: true
  },
  latitude: {
    type: Number
  },
  longitude: {
    type: Number
  },
  refillTypes: [{
    type: String
  }],
  hours: {
    type: String,
    default: '9:00 AM - 9:00 PM'
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('RefillStation', refillStationSchema);


