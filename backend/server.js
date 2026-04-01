const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); 

const app = express();

// --- Middleware ---
app.use(cors()); 
app.use(express.json()); 

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB successfully!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// --- Basic Test Route ---
app.get('/', (req, res) => {
  res.send('Juice Shop Kiosk Backend is running!');
});

// --- Import Routes ---
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');

// --- Use Routes ---
app.use('/api/menu', menuRoutes); 
app.use('/api/orders', orderRoutes);

// --- Start the Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});