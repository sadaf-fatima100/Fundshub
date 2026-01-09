








const mongoose = require('mongoose');
const investmentSchema = new mongoose.Schema({
  projectId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project',
    required: true
  },
  investorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  
  transactionId: {
    type: String,
    required: false, // Changed to false since we generate it in pre-save
    unique: true,
    sparse: true // Allows multiple null values for uniqueness
  },
  amount: {
    type: Number,
    required: [true, 'Please add investment amount'],
    min: [1, 'Investment amount must be at least $1']
  },
  investmentType: { 
    type: String, 
    enum: ['equity', 'reward', 'donation'], 
    default: 'reward' 
  },
  expectedReturn: {
    type: Number,
    default: 20, // Default 20% expected return
    min: [0, 'Expected return cannot be negative'],
    max: [100, 'Expected return cannot exceed 100%']
  },
  actualReturn: {
    type: Number,
    default: 0
  },
  status: { 
    type: String, 
    enum: ['pending', 'completed', 'returned', 'lost'], 
    default: 'pending' 
  },
  profitReceived: {
    type: Number,
    default: 0
  },
  lossIncurred: {
    type: Number,
    default: 0
  },
  milestones: [{
    milestoneId: {
      type: mongoose.Schema.Types.ObjectId
    },
    amountReleased: {
      type: Number,
      default: 0
    },
    releasedAt: {
      type: Date
    },
    status: {
      type: String,
      enum: ['pending', 'released'],
      default: 'pending'
    }
  }],
  
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  }
}, {
  timestamps: true
});

// Generate transaction ID before saving
investmentSchema.pre('save', function(next) {
  if (!this.transactionId) {
    this.transactionId = `INV_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
  next();
});

// Calculate ROI
investmentSchema.virtual('roi').get(function() {
  if (this.amount === 0) return 0;
  return ((this.actualReturn - this.amount) / this.amount) * 100;
});

// Check if investment is profitable
investmentSchema.virtual('isProfitable').get(function() {
  return this.actualReturn > this.amount;
});

// Add compound unique index to prevent duplicate investments
investmentSchema.index({ investorId: 1, projectId: 1 }, { unique: true });

// Index for faster queries
investmentSchema.index({ projectId: 1, investorId: 1 });
investmentSchema.index({ investorId: 1, createdAt: -1 });
investmentSchema.index({ status: 1, createdAt: -1 });
investmentSchema.index({ transactionId: 1 });

module.exports = mongoose.model('Investment', investmentSchema);