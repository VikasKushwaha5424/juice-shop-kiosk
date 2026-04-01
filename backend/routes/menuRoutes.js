const express = require('express');
const router = express.Router();
const Menu = require('../models/Menu');

// GET request to fetch all available menu items
router.get('/', async (req, res) => {
  try {
    // Find all juices where 'available' is true
    const menuItems = await Menu.find({ available: true });
    res.json(menuItems);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching menu', error: err });
  }
});

module.exports = router;