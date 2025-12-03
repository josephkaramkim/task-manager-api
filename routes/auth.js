// Import express 
const express = require('express');
// Import router for paths
const router = express.Router();
// Import User db 
const User = require('../models/User');
// Import library for encrypting passwords
const bcrypt = require('bcryptjs');
// Import JWT for tokens and secret key
const jwt = require('jsonwebtoken');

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

    // Create a "View" object of User without the password for the frontend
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

// Login route 
router.post('/login', async (req, res) => {
  try {
    // Destructure const password = req.body.password;
    const { email, password } = req.body;
    // Check if data is null
    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide email and password'})
    }
    
    // Find email in User database from post request object
    const user = await User.findOne({ email });
    
    // Verify that user exists and is in database
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials'});
    }
    
    // Compares req password with User database hashedpassword since user matches now
    const isMatch = await bcrypt.compare(password, user.password);
    
    // If the password doesn't match hashed password, send error    
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Create token using JWT
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      {expiresIn: process.env.JWT_EXPIRE}
    );
    // Creating a response object of User login data for the frontend
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email
      }
    });
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
});

module.exports = router;