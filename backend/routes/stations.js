const express = require('express');
const RefillStation = require('../models/RefillStation');
const router = express.Router();

// Get all stations
router.get('/', async (req, res) => {
  try {
    const stations = await RefillStation.find({ isActive: true });
    res.json(stations);
  } catch (error) {
    // Fallback to mock data if DB fails
    const mockStations = [
      {
        _id: '1',
        name: 'Walmart Supercenter',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        refillTypes: ['Detergent', 'Shampoo', 'Soap'],
        hours: '9:00 AM - 9:00 PM'
      },
      {
        _id: '2',
        name: 'Walmart Neighborhood Market',
        address: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        refillTypes: ['Detergent', 'Conditioner', 'Lotion'],
        hours: '8:00 AM - 10:00 PM'
      }
    ];
    res.json(mockStations);
  }
});

// Get station by ID
router.get('/:id', async (req, res) => {
  try {
    const station = await RefillStation.findById(req.params.id);
    if (!station) {
      return res.status(404).json({ message: 'Station not found' });
    }
    res.json(station);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create station (admin)
router.post('/', async (req, res) => {
  try {
    const station = new RefillStation(req.body);
    await station.save();
    res.status(201).json(station);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;


