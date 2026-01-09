const mongoose = require('mongoose');

const platformFeeSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['project_success', 'transaction', 'withdrawal', 'monthly'], 
    required: true 
  },
  percentage: {
    type: Number,
    required: [true, 'Please add fee percentage'],
    min: [0, 'Fee percentage cannot be negative'],
    max: [100, 'Fee percentage cannot exceed 100%']
  },
  fixedAmount: {
    type: Number,
    default: 0,
    min: [0, 'Fixed amount cannot be negative']
  },
  description: {
    type: String,
    required: [true, 'Please add fee description'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  isActive: { 
    type: Boolean, 
    default: true 
  },
  effectiveFrom: {
    type: Date,
    required: [true, 'Please add effective from date'],
    default: Date.now
  },
  effectiveTo: {
    type: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Validate dates
platformFeeSchema.pre('save', function(next) {
  if (this.effectiveTo && this.effectiveFrom >= this.effectiveTo) {
    next(new Error('Effective to date must be after effective from date'));
  }
  next();
});

// Index for faster queries
platformFeeSchema.index({ type: 1, isActive: 1 });
platformFeeSchema.index({ effectiveFrom: 1, effectiveTo: 1 });

module.exports = mongoose.model('PlatformFee', platformFeeSchema);