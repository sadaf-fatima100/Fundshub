



const mongoose = require('mongoose');
const transactionSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['investment', 'milestone_release', 'profit_distribution', 'fee_payment', 'withdrawal', 'wallet_funding'],
    required: true 
  },
  amount: {
    type: Number,
    required: [true, 'Please add transaction amount'],
    min: [0.01, 'Transaction amount must be at least $0.01']
  },
  fromUserId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  toUserId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  projectId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project' 
  },
  investmentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Investment' 
  },
  status: { 
    type: String, 
    enum: ['pending', 'completed', 'failed'], 
    default: 'pending' 
  },
  feeAmount: {
    type: Number,
    default: 0,
    min: [0, 'Fee amount cannot be negative']
  },
  description: {
    type: String,
    required: [true, 'Please add transaction description'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  transactionId: {
    type: String,
    unique: true,
    required: false, // Changed to false since we generate it in pre-save
    sparse: true // Allows multiple null values for uniqueness
  },
  paymentMethod: {
    type: String,
    enum: ['credit_card', 'debit_card', 'bank_transfer', 'wallet', 'other'],
    default: 'bank_transfer'
  },
  paymentReference: {
    type: String
  },
  processedAt: {
    type: Date
  },
  failureReason: {
    type: String,
    maxlength: [500, 'Failure reason cannot exceed 500 characters']
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Generate transaction ID before saving
transactionSchema.pre('save', function(next) {
  if (!this.transactionId) {
    const prefix = {
      'investment': 'INV',
      'milestone_release': 'MSR',
      'profit_distribution': 'PRD',
      'fee_payment': 'FEE',
      'withdrawal': 'WDR',
      'wallet_funding': 'WAL'
    };
    
    const typePrefix = prefix[this.type] || 'TXN';
    this.transactionId = `${typePrefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
  
  // Set processed time when status changes to completed
  if (this.isModified('status') && this.status === 'completed' && !this.processedAt) {
    this.processedAt = new Date();
  }
  
  next();
});

// Virtual for total amount including fees
transactionSchema.virtual('totalAmount').get(function() {
  return this.amount + this.feeAmount;
});

// Index for faster queries
transactionSchema.index({ type: 1, status: 1 });
transactionSchema.index({ fromUserId: 1, createdAt: -1 });
transactionSchema.index({ toUserId: 1, createdAt: -1 });
transactionSchema.index({ projectId: 1, createdAt: -1 });
transactionSchema.index({ transactionId: 1 }); // Added transactionId index

module.exports = mongoose.model('Transaction', transactionSchema);