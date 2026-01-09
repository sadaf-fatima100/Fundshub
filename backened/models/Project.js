

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a project title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a project description'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please add a project category'],
    enum: ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other']
  },
  fundingGoal: {
    type: Number,
    required: [true, 'Please add a funding goal'],
    min: [100, 'Funding goal must be at least $100']
  },
  currentFunding: {
    type: Number,
    default: 0
  },
  status: { 
    type: String, 
    enum: ['draft', 'pending', 'approved', 'funding', 'active', 'completed', 'failed', 'cancelled'], 
    default: 'draft' 
  },
  creatorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  profitSharing: {
    creatorPercentage: { 
      type: Number, 
      default: 20,
      min: [0, 'Creator percentage cannot be negative'],
      max: [50, 'Creator percentage cannot exceed 50%']
    },
    investorDistribution: { 
      type: String, 
      enum: ['equal', 'proportional'], 
      default: 'proportional' 
    }
  },
  duration: {
    startDate: { type: Date },
    endDate: { type: Date },
    fundingDeadline: { type: Date }
  },
  backers: {
    type: Number,
    default: 0
  },
  milestones: [{
    title: { type: String, required: true },
    description: { type: String, required: true },
    amount: { type: Number, required: true, min: [1, 'Milestone amount must be at least $1'] },
    status: { type: String, enum: ['pending', 'approved', 'completed', 'released'], default: 'pending' },
    estimatedCompletion: { type: Date, required: true },
    actualCompletion: { type: Date },
    proofDocuments: [{ type: String }],
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: { type: Date }
  }],
  riskAssessment: {
    riskLevel: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    riskFactors: [{ type: String }],
    mitigationStrategies: [{ type: String }]
  },
  financials: {
    totalRaised: { type: Number, default: 0 },
    platformFeesPaid: { type: Number, default: 0 },
    profitGenerated: { type: Number, default: 0 },
    lossIncurred: { type: Number, default: 0 }
  },
  media: {
    images: [{ type: String }],
    videos: [{ type: String }],
    documents: [{ type: String }]
  },
  tags: [{ type: String, trim: true }],
  backersCount: { type: Number, default: 0 },
  viewsCount: { type: Number, default: 0 },
  featured: { type: Boolean, default: false }
}, {
  timestamps: true
});

// Automatically set dates on save if not provided
projectSchema.pre('save', function(next) {
  const today = new Date();
  if (!this.duration.startDate) this.duration.startDate = today;
  if (!this.duration.fundingDeadline) {
    const deadline = new Date(today);
    deadline.setDate(deadline.getDate() + 3); // 3 days admin approval window
    this.duration.fundingDeadline = deadline;
  }
  next();
});

// Virtuals
projectSchema.virtual('fundingProgress').get(function() {
  if (this.fundingGoal === 0) return 0;
  return Math.round((this.currentFunding / this.fundingGoal) * 100);
});

projectSchema.virtual('isSuccessfullyFunded').get(function() {
  return this.currentFunding >= this.fundingGoal;
});

module.exports = mongoose.model('Project', projectSchema);






