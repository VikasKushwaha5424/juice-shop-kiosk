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

// PUT request to mark an order as Completed
router.put('/:id/complete', async (req, res) => {
  try {
    // Find the order by its database ID and change status to 'Completed'
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'Completed' },
      { new: true } // Returns the updated document
    );
    res.json({ message: 'Order completed!', order: updatedOrder });
  } catch (err) {
    res.status(500).json({ message: 'Error updating order', error: err });
  }
});

// DELETE request to clear all completed orders
router.delete('/clear-completed', async (req, res) => {
  try {
    await Order.deleteMany({ status: 'Completed' });
    res.json({ message: 'Completed orders cleared successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Error clearing orders', error: err });
  }
});

module.exports = router;