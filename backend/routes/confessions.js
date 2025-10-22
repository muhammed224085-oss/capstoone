const express = require('express');
const router = express.Router();
const Confession = require('../models/Confession');

// GET /api/confessions - Get all confessions with optional filtering
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = {};

    // Apply category filter
    if (category && category !== 'All') {
      filter.category = category;
    }

    // Apply search filter
    if (search) {
      filter.content = { $regex: search, $options: 'i' };
    }

    const confessions = await Confession.find(filter)
      .sort({ createdAt: -1 }) // Sort by newest first
      .exec();

    res.json({
      success: true,
      count: confessions.length,
      data: confessions
    });
  } catch (error) {
    console.error('Error fetching confessions:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching confessions',
      error: error.message
    });
  }
});

// POST /api/confessions - Create a new confession
router.post('/', async (req, res) => {
  try {
    const { content, category } = req.body;

    // Validation
    if (!content || !category) {
      return res.status(400).json({
        success: false,
        message: 'Content and category are required'
      });
    }

    const confession = new Confession({
      content: content.trim(),
      category
    });

    const savedConfession = await confession.save();

    res.status(201).json({
      success: true,
      message: 'Confession created successfully',
      data: savedConfession
    });
  } catch (error) {
    console.error('Error creating confession:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errorMessages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errorMessages
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating confession',
      error: error.message
    });
  }
});

// PATCH /api/confessions/:id/upvote - Increment upvote count
router.patch('/:id/upvote', async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user has already upvoted this confession in this session
    if (!req.session.upvotedConfessions) {
      req.session.upvotedConfessions = [];
    }

    if (req.session.upvotedConfessions.includes(id)) {
      return res.status(400).json({
        success: false,
        message: 'You have already upvoted this confession'
      });
    }

    const confession = await Confession.findByIdAndUpdate(
      id,
      { $inc: { upvotes: 1 } },
      { new: true, runValidators: true }
    );

    if (!confession) {
      return res.status(404).json({
        success: false,
        message: 'Confession not found'
      });
    }

    // Add confession to upvoted list in session
    req.session.upvotedConfessions.push(id);

    res.json({
      success: true,
      message: 'Upvote added successfully',
      data: confession
    });
  } catch (error) {
    console.error('Error upvoting confession:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while upvoting confession',
      error: error.message
    });
  }
});

// DELETE /api/confessions/:id - Delete a confession (admin function)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const confession = await Confession.findByIdAndDelete(id);

    if (!confession) {
      return res.status(404).json({
        success: false,
        message: 'Confession not found'
      });
    }

    res.json({
      success: true,
      message: 'Confession deleted successfully',
      data: confession
    });
  } catch (error) {
    console.error('Error deleting confession:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting confession',
      error: error.message
    });
  }
});

module.exports = router;