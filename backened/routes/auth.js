


const express = require('express');
const router = express.Router();
const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { protect } = require('../middleware/auth');

// Register user
router.post('/register', async (req, res) => {
  try {
    console.log('Registration attempt:', req.body);
    
    const { name, email, password, role } = req.body;
    
    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide name, email, and password' 
      });
    }
    
    // Validate role
    const validRoles = ['user', 'creator', 'investor', 'admin'];
    if (role && !validRoles.includes(role)) {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid role. Valid roles: user, creator, investor, admin' 
      });
    }
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: 'User with this email already exists' 
      });
    }
    
    // Create user
    const user = new User({
      name,
      email,
      password,
      role: role || 'user'
    });
    
    await user.save();
    
    // Create token payload
    const payload = {
      id: user._id,
      role: user.role
    };
    
    // Generate token
    jwt.sign(
      payload, 
      process.env.JWT_SECRET, 
      { expiresIn: '30d' }, 
      (err, token) => {
        if (err) {
          console.error('JWT Error:', err);
          return res.status(500).json({ 
            success: false,
            message: 'Error generating token' 
          });
        }
        
        res.status(201).json({
          success: true,
          message: 'User registered successfully',
          data: {
            token,
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              role: user.role
            }
          }
        });
      }
    );
    
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: 'Server error during registration',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Login user - FIXED VERSION
router.post('/login', async (req, res) => {
  try {
    console.log('Login attempt:', req.body);
    
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide email and password' 
      });
    }
    
    // Find user and include password field for comparison
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid credentials' 
      });
    }
    
    console.log('User found:', user.email);
    
    // Check if account is active
    if (!user.isActive) {
      return res.status(401).json({ 
        success: false,
        message: 'Account is deactivated. Please contact support.' 
      });
    }
    
    // Check if password matches
    const isMatch = await user.matchPassword(password);
    console.log('Password match:', isMatch);
    
    if (!isMatch) {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid credentials' 
      });
    }
    
    // Update last login time using updateOne to avoid validation issues
    await User.updateOne(
      { _id: user._id },
      { $set: { lastLogin: new Date() } }
    );
    
    // Create token payload
    const payload = {
      id: user._id,
      role: user.role
    };
    
    // Generate token
    jwt.sign(
      payload, 
      process.env.JWT_SECRET, 
      { expiresIn: '30d' }, 
      (err, token) => {
        if (err) {
          console.error('JWT Error:', err);
          return res.status(500).json({ 
            success: false,
            message: 'Error generating token' 
          });
        }
        
        // Create user response object with all required fields
        const userResponse = {
          id: user._id,
          email: user.email,
          role: user.role,
          isVerified: user.isVerified || false,
          profile: user.profile || {}
        };
        
        // Add name field - this should now be populated
        if (user.name) {
          userResponse.name = user.name;
        } else {
          // Fallback to email prefix if name is somehow missing
          userResponse.name = user.email.split('@')[0];
        }
        
        // FIXED: Proper response structure with nested data object
        const responseData = {
          success: true,
          message: 'Login successful',
          data: {
            token: token,
            user: userResponse
          }
        };
        
        console.log('Sending login response:', JSON.stringify(responseData, null, 2));
        
        res.json(responseData);
      }
    );
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error during login',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get user profile
router.get('/profile', protect, async (req, res) => {
  try {
    // Find user by ID from token (added by protect middleware)
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: {
        user: user
      }
    });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Fix user data - run this once to fix existing users
router.post('/fix-user', async (req, res) => {
  try {
    const { email, name } = req.body;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }
    
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Update user with name if missing
    if (!user.name || user.name.trim() === '') {
      let newName = name;
      
      // If no name provided, generate from email
      if (!newName) {
        newName = user.email.split('@')[0];
        newName = newName.charAt(0).toUpperCase() + newName.slice(1);
        
        // Special case for admin
        if (user.role === 'admin') {
          newName = 'Admin';
        }
      }
      
      user.name = newName;
      await user.save();
      
      return res.json({
        success: true,
        message: 'User fixed successfully',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
          }
        }
      });
    } else {
      return res.json({
        success: false,
        message: 'User already has a name',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
          }
        }
      });
    }
  } catch (error) {
    console.error('Fix user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;