




const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Investment = require('../models/Investment');
const MilestoneRelease = require('../models/MilestoneRelease');
const Transaction = require('../models/Transaction');
const Notification = require('../models/Notification');
const { protect, authorize } = require('../middleware/auth');
const profitLossCalculator = require('../utils/profitLossCalculator');

// @desc    Create milestone release request
// @route   POST /api/milestones/request
// @access  Private (Creators only)
router.post('/request', protect, authorize('creator'), async (req, res) => {
  try {
    const { projectId, milestoneId, amount, description, proofDocuments } = req.body;
    const creatorId = req.user._id;
    
    // Verify project exists and belongs to creator
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }
    
    if (project.creator.toString() !== creatorId.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Access denied' 
      });
    }
    
    // Verify milestone exists and is pending
    const milestone = project.milestones.id(milestoneId);
    if (!milestone) {
      return res.status(404).json({ 
        success: false,
        message: 'Milestone not found' 
      });
    }
    
    if (milestone.status !== 'pending') {
      return res.status(400).json({ 
        success: false,
        message: 'Milestone is not pending' 
      });
    }
    
    // Check if there's already a pending request for this milestone
    const existingRequest = await MilestoneRelease.findOne({
      project: projectId,
      milestoneId,
      status: 'pending'
    });
    
    if (existingRequest) {
      return res.status(400).json({ 
        success: false,
        message: 'Milestone release request already pending' 
      });
    }
    
    // Get project investments to calculate available funds
    const investments = await Investment.find({ project: projectId, status: 'completed' });
    const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
    
    // Calculate milestone release amount
    const milestoneCalculation = profitLossCalculator.calculateMilestoneRelease(
      project, milestone, investments
    );
    
    // Create milestone release request
    const releaseRequest = new MilestoneRelease({
      project: projectId,
      milestoneId,
      creator: creatorId,
      amount: milestoneCalculation.releasableAmount,
      description,
      proofDocuments,
      status: 'pending'
    });
    
    await releaseRequest.save();
    
    // Create notification for admin
    await Notification.create({
      user: 'admin', // In real app, get actual admin IDs
      type: 'milestone_requested',
      title: 'Milestone Release Requested',
      message: `Milestone release requested for project: ${project.title}`,
      data: { 
        projectId, 
        milestoneId, 
        requestId: releaseRequest._id,
        amount: milestoneCalculation.releasableAmount
      }
    });
    
    res.status(201).json({
      success: true,
      message: 'Milestone release request submitted successfully',
      request: releaseRequest,
      calculation: milestoneCalculation
    });
    
  } catch (error) {
    console.error('Milestone request error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Get creator's milestone requests
// @route   GET /api/milestones/creator/requests
// @access  Private (Creators only)
router.get('/creator/requests', protect, authorize('creator'), async (req, res) => {
  try {
    const creatorId = req.user._id;
    
    const requests = await MilestoneRelease.find({ creator: creatorId })
      .populate('project', 'title')
      .sort({ createdAt: -1 });
    
    // Enhance with milestone details
    const enhancedRequests = await Promise.all(requests.map(async (request) => {
      const project = await Project.findById(request.project._id);
      const milestone = project.milestones.id(request.milestoneId);
      
      return {
        ...request.toObject(),
        milestone: milestone ? {
          title: milestone.title,
          description: milestone.description,
          estimatedCompletion: milestone.estimatedCompletion,
          status: milestone.status
        } : null,
        project: {
          ...request.project.toObject(),
          currentFunding: project.currentFunding,
          fundingGoal: project.fundingGoal
        }
      };
    }));
    
    res.json({
      success: true,
      requests: enhancedRequests
    });
    
  } catch (error) {
    console.error('Get creator requests error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Get pending milestone requests for admin
// @route   GET /api/milestones/admin/pending
// @access  Private (Admin only)
router.get('/admin/pending', protect, authorize('admin'), async (req, res) => {
  try {
    const requests = await MilestoneRelease.find({ status: 'pending' })
      .populate('project', 'title creator')
      .populate('creator', 'name email')
      .sort({ createdAt: -1 });
    
    // Enhance with milestone details
    const enhancedRequests = await Promise.all(requests.map(async (request) => {
      const project = await Project.findById(request.project._id);
      const milestone = project.milestones.id(request.milestoneId);
      
      // Get project investments
      const investments = await Investment.find({ project: project._id, status: 'completed' });
      const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
      
      // Calculate milestone release details
      const milestoneCalculation = profitLossCalculator.calculateMilestoneRelease(
        project, milestone, investments
      );
      
      return {
        ...request.toObject(),
        milestone: milestone ? {
          title: milestone.title,
          description: milestone.description,
          estimatedCompletion: milestone.estimatedCompletion,
          amount: milestone.amount
        } : null,
        project: {
          ...request.project.toObject(),
          currentFunding: project.currentFunding,
          fundingGoal: project.fundingGoal,
          totalInvested
        },
        calculation: milestoneCalculation,
        riskAssessment: project.riskAssessment
      };
    }));
    
    res.json({
      success: true,
      requests: enhancedRequests
    });
    
  } catch (error) {
    console.error('Get pending requests error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Approve milestone release
// @route   POST /api/milestones/approve/:requestId
// @access  Private (Admin only)
router.post('/approve/:requestId', protect, authorize('admin'), async (req, res) => {
  try {
    const { requestId } = req.params;
    const { feedback, additionalNotes } = req.body;
    const adminId = req.user._id;
    
    const releaseRequest = await MilestoneRelease.findById(requestId);
    if (!releaseRequest) {
      return res.status(404).json({ 
        success: false,
        message: 'Milestone release request not found' 
      });
    }
    
    if (releaseRequest.status !== 'pending') {
      return res.status(400).json({ 
        success: false,
        message: 'Request is not pending' 
      });
    }
    
    const project = await Project.findById(releaseRequest.project);
    const milestone = project.milestones.id(releaseRequest.milestoneId);
    
    // Get project investments
    const investments = await Investment.find({ project: project._id, status: 'completed' });
    
    // Calculate milestone release
    const milestoneCalculation = profitLossCalculator.calculateMilestoneRelease(
      project, milestone, investments
    );
    
    // Update milestone release request
    releaseRequest.status = 'approved';
    releaseRequest.reviewedBy = adminId;
    releaseRequest.reviewedAt = new Date();
    releaseRequest.feedback = feedback;
    releaseRequest.additionalNotes = additionalNotes;
    await releaseRequest.save();
    
    // Update project milestone
    milestone.status = 'released';
    milestone.approvedBy = adminId;
    milestone.approvedAt = new Date();
    milestone.actualCompletion = new Date();
    await project.save();
    
    // Create transaction for milestone release
    const transaction = new Transaction({
      type: 'milestone_release',
      amount: milestoneCalculation.releasableAmount,
      fromUser: 'platform', // Platform escrow account
      toUser: releaseRequest.creator,
      project: project._id,
      status: 'completed',
      feeAmount: milestoneCalculation.platformFee,
      description: `Milestone release for project: ${project.title} - ${milestone.title}`,
      transactionId: `MR_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    });
    
    await transaction.save();
    
    // Update project financials
    project.financials.platformFeesPaid += milestoneCalculation.platformFee;
    await project.save();
    
    // Create notification for creator
    await Notification.create({
      user: releaseRequest.creator,
      type: 'milestone_approved',
      title: 'Milestone Release Approved',
      message: `Your milestone release request for "${milestone.title}" has been approved. Amount: $${milestoneCalculation.releasableAmount}`,
      data: { 
        projectId: project._id, 
        milestoneId: milestone._id,
        amount: milestoneCalculation.releasableAmount,
        feedback 
      }
    });
    
    // Notify investors about milestone completion
    const investorIds = [...new Set(investments.map(inv => inv.investor.toString()))];
    for (const investorId of investorIds) {
      await Notification.create({
        user: investorId,
        type: 'milestone_completed',
        title: 'Project Milestone Completed',
        message: `Milestone "${milestone.title}" completed for project: ${project.title}`,
        data: { 
          projectId: project._id, 
          milestoneId: milestone._id,
          milestoneTitle: milestone.title
        }
      });
    }
    
    res.json({
      success: true,
      message: 'Milestone release approved successfully',
      request: releaseRequest,
      transaction,
      calculation: milestoneCalculation
    });
    
  } catch (error) {
    console.error('Milestone approval error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Reject milestone release
// @route   POST /api/milestones/reject/:requestId
// @access  Private (Admin only)
router.post('/reject/:requestId', protect, authorize('admin'), async (req, res) => {
  try {
    const { requestId } = req.params;
    const { feedback, additionalNotes, resubmissionAllowed } = req.body;
    const adminId = req.user._id;
    
    const releaseRequest = await MilestoneRelease.findById(requestId);
    if (!releaseRequest) {
      return res.status(404).json({ 
        success: false,
        message: 'Milestone release request not found' 
      });
    }
    
    if (releaseRequest.status !== 'pending') {
      return res.status(400).json({ 
        success: false,
        message: 'Request is not pending' 
      });
    }
    
    const project = await Project.findById(releaseRequest.project);
    const milestone = project.milestones.id(releaseRequest.milestoneId);
    
    // Update milestone release request
    releaseRequest.status = 'rejected';
    releaseRequest.reviewedBy = adminId;
    releaseRequest.reviewedAt = new Date();
    releaseRequest.feedback = feedback;
    releaseRequest.additionalNotes = additionalNotes;
    releaseRequest.resubmissionAllowed = resubmissionAllowed || false;
    await releaseRequest.save();
    
    // Update project milestone status
    milestone.status = 'rejected';
    await project.save();
    
    // Create notification for creator
    await Notification.create({
      user: releaseRequest.creator,
      type: 'milestone_rejected',
      title: 'Milestone Release Rejected',
      message: `Your milestone release request for "${milestone.title}" has been rejected.`,
      data: { 
        projectId: project._id, 
        milestoneId: milestone._id,
        feedback,
        resubmissionAllowed
      }
    });
    
    res.json({
      success: true,
      message: 'Milestone release request rejected successfully',
      request: releaseRequest,
      resubmissionAllowed
    });
    
  } catch (error) {
    console.error('Milestone rejection error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Get project milestones
// @route   GET /api/milestones/project/:projectId
// @access  Private
router.get('/project/:projectId', protect, async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user._id;
    
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }
    
    // Check if user has access to project milestones
    const hasAccess = project.creator.toString() === userId.toString() || req.user.role === 'admin';
    if (!hasAccess) {
      // Check if user is an investor
      const investment = await Investment.findOne({ project: projectId, investor: userId });
      if (!investment) {
        return res.status(403).json({ 
          success: false,
          message: 'Access denied' 
        });
      }
    }
    
    // Get milestone release requests
    const releaseRequests = await MilestoneRelease.find({ project: projectId })
      .sort({ createdAt: -1 });
    
    // Enhance milestones with request status
    const enhancedMilestones = project.milestones.map(milestone => {
      const request = releaseRequests.find(req => req.milestoneId.toString() === milestone._id.toString());
      
      return {
        ...milestone.toObject(),
        releaseRequest: request ? {
          id: request._id,
          status: request.status,
          amount: request.amount,
          requestedAt: request.createdAt,
          reviewedAt: request.reviewedAt,
          feedback: request.feedback
        } : null
      };
    });
    
    // Get project investments for calculations
    const investments = await Investment.find({ project: projectId, status: 'completed' });
    const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
    
    // Calculate milestone release projections
    const milestoneProjections = enhancedMilestones.map(milestone => {
      if (milestone.status === 'completed') {
        return {
          milestoneId: milestone._id,
          title: milestone.title,
          status: 'completed',
          releasedAmount: milestone.amount,
          releaseDate: milestone.actualCompletion
        };
      } else if (milestone.status === 'pending') {
        const calculation = profitLossCalculator.calculateMilestoneRelease(
          project, milestone, investments
        );
        
        return {
          milestoneId: milestone._id,
          title: milestone.title,
          status: 'pending',
          projectedAmount: calculation.releasableAmount,
          estimatedRelease: milestone.estimatedCompletion,
          calculation
        };
      }
      return null;
    }).filter(Boolean);
    
    res.json({
      success: true,
      project: {
        id: project._id,
        title: project.title,
        currentFunding: project.currentFunding,
        fundingGoal: project.fundingGoal,
        totalInvested
      },
      milestones: enhancedMilestones,
      milestoneProjections,
      summary: {
        totalMilestones: project.milestones.length,
        completedMilestones: project.milestones.filter(m => m.status === 'completed').length,
        pendingMilestones: project.milestones.filter(m => m.status === 'pending').length,
        totalReleased: milestoneProjections
          .filter(m => m.status === 'completed')
          .reduce((sum, m) => sum + m.releasedAmount, 0),
        projectedRemaining: milestoneProjections
          .filter(m => m.status === 'pending')
          .reduce((sum, m) => sum + (m.projectedAmount || 0), 0)
      }
    });
    
  } catch (error) {
    console.error('Get project milestones error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Create new milestone
// @route   POST /api/milestones/create/:projectId
// @access  Private (Creators only)
router.post('/create/:projectId', protect, authorize('creator'), async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description, amount, estimatedCompletion } = req.body;
    const creatorId = req.user._id;
    
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }
    
    if (project.creator.toString() !== creatorId.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Access denied' 
      });
    }
    
    // Add new milestone to project
    const newMilestone = {
      title,
      description,
      amount,
      estimatedCompletion: new Date(estimatedCompletion),
      status: 'pending'
    };
    
    project.milestones.push(newMilestone);
    await project.save();
    
    res.status(201).json({
      success: true,
      message: 'Milestone created successfully',
      milestone: project.milestones[project.milestones.length - 1]
    });
    
  } catch (error) {
    console.error('Create milestone error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

module.exports = router;