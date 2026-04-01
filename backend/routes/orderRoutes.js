const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST request to place a new order
router.post('/', async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    // --- Token Generation Logic ---
    // Count how many orders exist in the database to generate the next number
    const orderCount = await Order.countDocuments();
    const nextNumber = 101 + orderCount; 
    const generatedToken = 'JS-' + nextNumber; // Example: JS-101, JS-102

    // Create the new order
    const newOrder = new Order({
      tokenNumber: generatedToken,
      items: items,
      totalAmount: totalAmount
    });

    // Save it to MongoDB
    const savedOrder = await newOrder.save();

    // Send the success response back to the frontend with the token
    res.status(201).json({ 
      message: 'Order placed successfully!', 
      token: savedOrder.tokenNumber 
    });

  } catch (err) {
    res.status(500).json({ message: 'Error placing order', error: err });
  }
});

// GET request to fetch all orders (for the Admin Panel)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); // Newest first
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders', error: err });
  }
});

module.exports = router;