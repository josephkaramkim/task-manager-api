// Import express 
const express = require('express');
// Import router for paths
const router = express.Router();
// Import User db 
const User = require('../models/User');
// Import library for encrypting passwords
const bcrypt = require('bcryptjs');

// Route for posting registration information
router.post('/register', async (req, res) => {
  try {
    // destructure const email = req.body.email
    const { email, password } = req.body;

    // Verify if email and password exist and not null
    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide email and password'})
    }
    // Match given email object with user database
    const existingUser = await User.findOne({ email });
    // If it matches return an error
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    // Use bcrypt to hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create new user 
    const user = new User({
      email,
      password: hashedPassword
    });
    // Save new user
    await user.save();

    // Create a "View" object of User without the password
    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user._id,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  
})