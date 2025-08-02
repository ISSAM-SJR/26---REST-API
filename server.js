// server.js

// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './config/..env' });

// Initialize Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Import User model
const User = require('./models/User');

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI) .then(() => console.log('✅ Connected to MongoDB')) .catch((err) => console.error('❌ Connection error:', err));


// =======================
// 🔁 REST API Routes
// =======================

// GET: Return all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // Fetch all users
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Add a new user
app.post('/users', async (req, res) => {
  try {
    const newUser = new User(req.body); // Create new user from request body
    const savedUser = await newUser.save(); // Save to DB
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT: Edit a user by ID
app.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, // Get ID from URL
      req.body, // Updated data
      { new: true } // Return updated document
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE: Remove a user by ID
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id); // Delete user
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
