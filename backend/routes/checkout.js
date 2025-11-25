const express = require('express');
const router = express.Router();

// Process checkout
router.post('/', async (req, res) => {
  try {
    const { userId, packagingType } = req.body;

    // Calculate emissions savings based on packaging type
    const emissionsData = {
      minimal: { co2: 0.5, plastic: 0.3 },
      reusable: { co2: 1.2, plastic: 0.8 },
      grouped: { co2: 0.8, plastic: 0.5 }
    };

    const savings = emissionsData[packagingType] || { co2: 0, plastic: 0 };

    res.json({
      success: true,
      savings,
      message: `Checkout completed with ${packagingType} packaging`
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get emissions comparison
router.get('/emissions', (req, res) => {
  const comparison = {
    traditional: { co2: 2.5, plastic: 1.5 },
    minimal: { co2: 0.5, plastic: 0.3 },
    reusable: { co2: 1.2, plastic: 0.8 },
    grouped: { co2: 0.8, plastic: 0.5 }
  };
  res.json(comparison);
});

module.exports = router;


