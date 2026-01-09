const mongoose = require('mongoose');

const profitDistributionSchema = new mongoose.Schema({
  projectId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project',
    required: true
  },
  totalProfit: {
    type: Number,
    required: [true, 'Please add total profit amount'],
    min: [0, 'Total profit cannot be negative']
  },
  totalInvestment: {
    type: Number,
    required: [true, 'Please add total investment amount'],
    min: [0, 'Total investment cannot be negative']
  },
  distributions: [{
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User',
      required: true
    },
    userRole: {
      type: String,
      enum: ['creator', 'investor'],
      required: true
    },
    investmentAmount: {
      type: Number,
      default: 0,
      min: [0, 'Investment amount cannot be negative']
    },
    profitShare: {
      type: Number,
      required: [true, 'Please add profit share'],
      min: [0, 'Profit share cannot be negative']
    },
    amountReceived: {
      type: Number,
      required: [true, 'Please add amount received'],
      min: [0, 'Amount received cannot be negative']
    },
    status: { 
      type: String, 
      enum: ['pending', 'processed', 'completed'], 
      default: 'pending' 
    },
    transactionId: {
      type: String
    },
    processedAt: {
      type: Date
    }
  }],
  platformFee: {
    type: Number,
    required: [true, 'Please add platform fee'],
    min: [0, 'Platform fee cannot be negative']
  },
  distributedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  distributionMethod: {
    type: String,
    enum: ['automatic', 'manual'],
    default: 'manual'
  },
  notes: {
    type: String,
    maxlength: [1000, 'Notes cannot exceed 1000 characters']
  }
}, {
  timestamps: true
});

// Validate that total distributions match expected amounts
profitDistributionSchema.pre('save', function(next) {
  const totalDistributed = this.distributions.reduce((sum, d) => sum + d.amountReceived, 0);
  const expectedTotal = this.totalProfit - this.platformFee;
  
  // Allow small rounding differences
  if (Math.abs(totalDistributed - expectedTotal) > 0.01) {
    next(new Error(`Total distributed amount (${totalDistributed}) does not match expected total (${expectedTotal})`));
  }
  next();
});

// Virtual for distribution summary
profitDistributionSchema.virtual('summary').get(function() {
  const creatorShare = this.distributions.find(d => d.userRole === 'creator');
  const investorShares = this.distributions.filter(d => d.userRole === 'investor');
  
  return {
    totalDistributed: this.distributions.reduce((sum, d) => sum + d.amountReceived, 0),
    creatorAmount: creatorShare ? creatorShare.amountReceived : 0,
    investorsTotal: investorShares.reduce((sum, d) => sum + d.amountReceived, 0),
    platformFee: this.platformFee,
    totalProfit: this.totalProfit,
    distributionCount: this.distributions.length,
    completedDistributions: this.distributions.filter(d => d.status === 'completed').length
  };
});

// Index for faster queries
profitDistributionSchema.index({ projectId: 1, createdAt: -1 });
profitDistributionSchema.index({ 'distributions.userId': 1, createdAt: -1 });
profitDistributionSchema.index({ distributedBy: 1, createdAt: -1 });

module.exports = mongoose.model('ProfitDistribution', profitDistributionSchema);