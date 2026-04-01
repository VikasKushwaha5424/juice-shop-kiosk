const express = require('express');
const router = express.Router();
const Menu = require('../models/Menu');

// GET request to fetch ONLY available menu items (For Customer Kiosk)
router.get('/', async (req, res) => {
  try {
    const menuItems = await Menu.find({ available: true });
    res.json(menuItems);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching menu', error: err });
  }
});

// GET request to fetch ALL menu items (For Admin Panel)
router.get('/all', async (req, res) => {
  try {
    const menuItems = await Menu.find();
    res.json(menuItems);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching all menu items', error: err });
  }
});

// PUT request to toggle availability (Out of Stock feature)
router.put('/:id/toggle', async (req, res) => {
  try {
    const item = await Menu.findById(req.params.id);
    item.available = !item.available; // Flip true to false, or false to true
    await item.save();
    res.json({ message: 'Item availability updated!', item });
  } catch (err) {
    res.status(500).json({ message: 'Error updating item', error: err });
  }
});

module.exports = router;