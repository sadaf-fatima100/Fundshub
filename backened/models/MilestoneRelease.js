const mongoose = require('mongoose');

const milestoneReleaseSchema = new mongoose.Schema({
  projectId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project',
    required: true
  },
  milestoneId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  creatorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: [true, 'Please add release amount'],
    min: [1, 'Release amount must be at least $1']
  },
  description: {
    type: String,
    required: [true, 'Please add release description'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  proofDocuments: [{
    type: String
  }],
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
    default: 'pending' 
  },
  reviewedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  reviewedAt: {
    type: Date
  },
  feedback: {
    type: String,
    maxlength: [1000, 'Feedback cannot exceed 1000 characters']
  },
  additionalNotes: {
    type: String,
    maxlength: [500, 'Additional notes cannot exceed 500 characters']
  },
  resubmissionAllowed: {
    type: Boolean,
    default: false
  },
  rejectionReason: {
    type: String,
    enum: ['insufficient_evidence', 'milestone_not_completed', 'quality_issues', 'documentation_missing', 'other']
  }
}, {
  timestamps: true
});

// Index for faster queries
milestoneReleaseSchema.index({ projectId: 1, status: 1 });
milestoneReleaseSchema.index({ creatorId: 1, status: 1 });

module.exports = mongoose.model('MilestoneRelease', milestoneReleaseSchema);