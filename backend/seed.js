const mongoose = require('mongoose');
require('dotenv').config(); 
const Menu = require('./models/Menu');

// The list of 30 juices without emojis
const juiceList = [
  { name: "Apple Juice", price: 60 },
  { name: "Orange Juice", price: 50 },
  { name: "Mango Juice", price: 70 },
  { name: "Pineapple Juice", price: 60 },
  { name: "Watermelon Juice", price: 40 },
  { name: "Papaya Juice", price: 50 },
  { name: "Pomegranate Juice", price: 80 },
  { name: "Banana Juice", price: 40 },
  { name: "Grapes Juice", price: 60 },
  { name: "Guava Juice", price: 50 },
  { name: "Strawberry Juice", price: 90 },
  { name: "Mosambi Juice", price: 50 },
  { name: "Kiwi Juice", price: 100 },
  { name: "Litchi Juice", price: 70 },
  { name: "Peach Juice", price: 80 },
  { name: "Pear Juice", price: 60 },
  { name: "Chikoo Juice", price: 50 },
  { name: "Dragon Fruit Juice", price: 120 },
  { name: "Blueberry Juice", price: 150 },
  { name: "Raspberry Juice", price: 140 },
  { name: "Amla Juice", price: 40 },
  { name: "Jamun Juice", price: 60 },
  { name: "Custard Apple Juice", price: 80 },
  { name: "Fig Juice", price: 90 },
  { name: "Apricot Juice", price: 70 },
  { name: "Plum Juice", price: 60 },
  { name: "Coconut Water", price: 50 },
  { name: "Passion Fruit Juice", price: 110 },
  { name: "Mulberry Juice", price: 100 },
  { name: "Star Fruit Juice", price: 80 }
];

// Connect to the database and insert the items
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to database. Starting seed process...');
    
    // Clear out any old menu items just in case
    await Menu.deleteMany({}); 
    
    // Insert the 30 juices
    await Menu.insertMany(juiceList);
    
    console.log('Successfully seeded 30 juice items into the database!');
    
    // Disconnect so the script finishes cleanly
    mongoose.connection.close(); 
  })
  .catch((err) => {
    console.error('Database connection error:', err);
  });