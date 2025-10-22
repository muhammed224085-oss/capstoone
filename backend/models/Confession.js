const mongoose = require('mongoose');

const confessionSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'Confession content is required'],
    trim: true,
    minLength: [5, 'Confession must be at least 5 characters long'],
    maxLength: [500, 'Confession cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Love', 'College Life', 'Friendship', 'Others'],
    default: 'Others'
  },
  upvotes: {
    type: Number,
    default: 0,
    min: [0, 'Upvotes cannot be negative']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for better query performance
confessionSchema.index({ category: 1 });
confessionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Confession', confessionSchema);