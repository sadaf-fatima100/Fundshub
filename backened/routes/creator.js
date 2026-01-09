



// // // // // const express = require('express');
// // // // // const router = express.Router();
// // // // // const Project = require('../models/Project');
// // // // // const Investment = require('../models/Investment');
// // // // // const User = require('../models/user');
// // // // // const Transaction = require('../models/Transaction');
// // // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // const Notification = require('../models/Notification');
// // // // // const { protect, authorize } = require('../middleware/auth');
// // // // // const profitLossCalculator = require('../utils/profitLossCalculator');

// // // // // // @desc    Get creator dashboard
// // // // // // @route   GET /api/creator/dashboard
// // // // // // @access  Private (Creator only)
// // // // // router.get('/dashboard', protect, authorize('creator'), async (req, res) => {
// // // // //   try {
// // // // //     const creatorId = req.user._id;
    
// // // // //     // Get creator details
// // // // //     const creator = await User.findById(creatorId).select('-password');
    
// // // // //     // Get all creator's projects - FIXED: Use creatorId instead of creator
// // // // //     const projects = await Project.find({ creatorId: creatorId })
// // // // //       .populate('creatorId', 'name email')
// // // // //       .sort({ createdAt: -1 });
    
// // // // //     // Get all investments for creator's projects
// // // // //     const projectIds = projects.map(p => p._id);
// // // // //     const investments = await Investment.find({ project: { $in: projectIds } })
// // // // //       .populate('investor', 'name email')
// // // // //       .populate('project', 'title');
    
// // // // //     // Calculate statistics
// // // // //     const stats = {
// // // // //       totalProjects: projects.length,
// // // // //       activeProjects: projects.filter(p => ['funding', 'active'].includes(p.status)).length,
// // // // //       completedProjects: projects.filter(p => p.status === 'completed').length,
// // // // //       failedProjects: projects.filter(p => p.status === 'failed').length,
// // // // //       totalFundingGoal: projects.reduce((sum, p) => sum + p.fundingGoal, 0),
// // // // //       totalRaised: projects.reduce((sum, p) => sum + p.currentFunding, 0),
// // // // //       totalInvestors: new Set(investments.map(i => i.investor._id.toString())).size,
// // // // //       totalProfitGenerated: projects.reduce((sum, p) => sum + (p.financials?.profitGenerated || 0), 0),
// // // // //       totalLossIncurred: projects.reduce((sum, p) => sum + (p.financials?.lossIncurred || 0), 0),
// // // // //       averageSuccessRate: projects.length > 0 ? (projects.filter(p => p.status === 'completed').length / projects.length) * 100 : 0
// // // // //     };
    
// // // // //     // Get milestone release requests
// // // // //     const milestoneRequests = await MilestoneRelease.find({ creator: creatorId })
// // // // //       .populate('project', 'title')
// // // // //       .sort({ createdAt: -1 });
    
// // // // //     // Get pending milestone requests
// // // // //     const pendingMilestones = milestoneRequests.filter(mr => mr.status === 'pending');
    
// // // // //     // Get recent transactions
// // // // //     const recentTransactions = await Transaction.find({
// // // // //       $or: [
// // // // //         { fromUser: creatorId },
// // // // //         { toUser: creatorId },
// // // // //         { project: { $in: projectIds } }
// // // // //       ]
// // // // //     })
// // // // //     .populate('fromUser', 'name')
// // // // //     .populate('toUser', 'name')
// // // // //     .populate('project', 'title')
// // // // //     .sort({ createdAt: -1 })
// // // // //     .limit(10);
    
// // // // //     // Get unread notifications - FIXED: Use userId instead of user
// // // // //     const unreadNotifications = await Notification.find({
// // // // //       userId: creatorId,
// // // // //       isRead: false
// // // // //     }).sort({ createdAt: -1 });
    
// // // // //     // Prepare project details
// // // // //     const projectDetails = projects.map(project => {
// // // // //       const projectInvestments = investments.filter(i => i.project._id.toString() === project._id.toString());
// // // // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
// // // // //       const projectMilestones = project.milestones || [];
// // // // //       const completedMilestones = projectMilestones.filter(m => m.status === 'completed');
// // // // //       const pendingMilestones = projectMilestones.filter(m => m.status === 'pending');
      
// // // // //       return {
// // // // //         id: project._id,
// // // // //         title: project.title,
// // // // //         description: project.description,
// // // // //         category: project.category,
// // // // //         fundingGoal: project.fundingGoal,
// // // // //         currentFunding: project.currentFunding,
// // // // //         minFunding: project.minFunding,
// // // // //         maxFunding: project.maxFunding,
// // // // //         status: project.status,
// // // // //         progress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // //         investorsCount: projectInvestments.length,
// // // // //         totalInvested,
// // // // //         profitSharing: project.profitSharing,
// // // // //         milestones: {
// // // // //           total: projectMilestones.length,
// // // // //           completed: completedMilestones.length,
// // // // //           pending: pendingMilestones.length,
// // // // //           nextMilestone: pendingMilestones[0] || null
// // // // //         },
// // // // //         financials: project.financials,
// // // // //         riskAssessment: project.riskAssessment,
// // // // //         duration: project.duration,
// // // // //         createdAt: project.createdAt,
// // // // //         updatedAt: project.updatedAt
// // // // //       };
// // // // //     });
    
// // // // //     // Get profit distributions
// // // // //     const profitDistributions = await ProfitDistribution.find({
// // // // //       project: { $in: projectIds }
// // // // //     }).populate('project', 'title');
    
// // // // //     // Calculate profit potential
// // // // //     const profitPotential = projects
// // // // //       .filter(p => p.status === 'active' || p.status === 'completed')
// // // // //       .reduce((sum, p) => {
// // // // //         const expectedProfit = p.currentFunding * 0.3; // Assume 30% average profit
// // // // //         return sum + expectedProfit;
// // // // //       }, 0);
    
// // // // //     const dashboardData = {
// // // // //       user: {
// // // // //         id: creator._id,
// // // // //         name: creator.name,
// // // // //         email: creator.email,
// // // // //         role: creator.role,
// // // // //         profile: creator.profile,
// // // // //         financial: creator.financial
// // // // //       },
// // // // //       stats,
// // // // //       projects: projectDetails,
// // // // //       investments: investments.map(inv => ({
// // // // //         id: inv._id,
// // // // //         project: inv.project,
// // // // //         investor: inv.investor,
// // // // //         amount: inv.amount,
// // // // //         expectedReturn: inv.expectedReturn,
// // // // //         actualReturn: inv.actualReturn,
// // // // //         status: inv.status,
// // // // //         profitReceived: inv.profitReceived,
// // // // //         createdAt: inv.createdAt
// // // // //       })),
// // // // //       milestoneRequests: milestoneRequests.map(mr => ({
// // // // //         id: mr._id,
// // // // //         project: mr.project,
// // // // //         milestoneId: mr.milestoneId,
// // // // //         amount: mr.amount,
// // // // //         description: mr.description,
// // // // //         status: mr.status,
// // // // //         createdAt: mr.createdAt
// // // // //       })),
// // // // //       pendingMilestones: pendingMilestones.length,
// // // // //       recentTransactions,
// // // // //       unreadNotifications: unreadNotifications.length,
// // // // //       profitDistributions,
// // // // //       profitPotential,
// // // // //       riskOverview: {
// // // // //         lowRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'low').length,
// // // // //         mediumRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'medium').length,
// // // // //         highRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'high').length
// // // // //       }
// // // // //     };
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: dashboardData
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Creator dashboard error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @desc    Create new project
// // // // // // @route   POST /api/creator/projects
// // // // // // @access  Private (Creator only)
// // // // // router.post('/projects', protect, authorize('creator'), async (req, res) => {
// // // // //   try {
// // // // //     const creatorId = req.user._id;
// // // // //     const {
// // // // //       title,
// // // // //       description,
// // // // //       category,
// // // // //       fundingGoal,
// // // // //       minFunding,
// // // // //       maxFunding,
// // // // //       endDate,
// // // // //       images,
// // // // //       documents
// // // // //     } = req.body;
    
// // // // //     // Validate required fields
// // // // //     if (!title || !description || !category || !fundingGoal || !endDate) {
// // // // //       return res.status(400).json({ 
// // // // //         success: false,
// // // // //         message: 'Please provide all required fields' 
// // // // //       });
// // // // //     }
    
// // // // //     // Validate endDate is in the future
// // // // //     const endDateObj = new Date(endDate);
// // // // //     if (endDateObj <= new Date()) {
// // // // //       return res.status(400).json({ 
// // // // //         success: false,
// // // // //         message: 'End date must be in the future' 
// // // // //       });
// // // // //     }
    
// // // // //     // Calculate dates for duration
// // // // //     const startDate = new Date();
    
// // // // //     // Set funding deadline to 7 days before end date
// // // // //     const fundingDeadline = new Date(endDateObj);
// // // // //     fundingDeadline.setDate(fundingDeadline.getDate() - 7);
    
// // // // //     // Ensure funding deadline is after start date
// // // // //     if (fundingDeadline <= startDate) {
// // // // //       fundingDeadline.setDate(startDate.getDate() + 7);
// // // // //     }
    
// // // // //     // Create project with consistent field names
// // // // //     const project = new Project({
// // // // //       title,
// // // // //       description,
// // // // //       category,
// // // // //       fundingGoal,
// // // // //       minFunding: minFunding || fundingGoal * 0.5,
// // // // //       maxFunding: maxFunding || fundingGoal * 2,
// // // // //       creatorId: creatorId, // Use only creatorId consistently
// // // // //       duration: {
// // // // //         startDate,
// // // // //         endDate: endDateObj,
// // // // //         fundingDeadline
// // // // //       },
// // // // //       media: {
// // // // //         images: images || [],
// // // // //         documents: documents || []
// // // // //       },
// // // // //       status: 'pending' // Start with pending status
// // // // //     });
    
// // // // //     await project.save();
    
// // // // //     // Create notifications for admin users using create() instead of insertMany()
// // // // //     try {
// // // // //       const adminUsers = await User.find({ role: 'admin' });
      
// // // // //       if (adminUsers && adminUsers.length > 0) {
// // // // //         const notificationPromises = adminUsers.map(admin => ({
// // // // //           userId: admin._id,
// // // // //           type: 'project_approved', // Using a valid type from your schema
// // // // //           title: 'New Project Submitted',
// // // // //           message: `New project "${project.title}" requires approval`,
// // // // //           data: { projectId: project._id },
// // // // //           priority: 'medium',
// // // // //           actionRequired: true,
// // // // //           actionUrl: `/admin/projects/${project._id}`
// // // // //         }));
        
// // // // //         await Notification.create(notificationPromises);
// // // // //       }
// // // // //     } catch (notificationError) {
// // // // //       console.error('Error creating notifications:', notificationError);
// // // // //       // Don't fail the project creation if notifications fail
// // // // //     }
    
// // // // //     res.status(201).json({ 
// // // // //       success: true,
// // // // //       message: 'Project created successfully',
// // // // //       project 
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Project creation error:', error);
    
// // // // //     // Handle validation errors
// // // // //     if (error.name === 'ValidationError') {
// // // // //       const messages = Object.values(error.errors).map(val => val.message);
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Validation Error',
// // // // //         errors: messages
// // // // //       });
// // // // //     }
    
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error',
// // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @desc    Get creator's projects
// // // // // // @route   GET /api/creator/projects
// // // // // // @access  Private (Creator only)
// // // // // router.get('/projects', protect, authorize('creator'), async (req, res) => {
// // // // //   try {
// // // // //     const creatorId = req.user._id;
// // // // //     const { status } = req.query;
    
// // // // //     // FIXED: Use creatorId instead of creator
// // // // //     const query = { creatorId: creatorId };
// // // // //     if (status) {
// // // // //       query.status = status;
// // // // //     }
    
// // // // //     const projects = await Project.find(query)
// // // // //       .populate('creatorId', 'name email')
// // // // //       .sort({ createdAt: -1 });
    
// // // // //     // Get investments for each project
// // // // //     const projectIds = projects.map(p => p._id);
// // // // //     const investments = await Investment.find({ project: { $in: projectIds } });
    
// // // // //     const enhancedProjects = projects.map(project => {
// // // // //       const projectInvestments = investments.filter(i => i.project.toString() === project._id.toString());
// // // // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      
// // // // //       return {
// // // // //         ...project.toObject(),
// // // // //         fundingProgress: project.fundingGoal > 0 ? 
// // // // //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// // // // //         totalInvested,
// // // // //         investorsCount: projectInvestments.length
// // // // //       };
// // // // //     });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       projects: enhancedProjects
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get creator projects error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @desc    Request milestone release
// // // // // // @route   POST /api/creator/milestones/request
// // // // // // @access  Private (Creator only)
// // // // // router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
// // // // //   try {
// // // // //     const creatorId = req.user._id;
// // // // //     const { projectId, milestoneId, amount, description, proofDocuments } = req.body;
    
// // // // //     const milestoneRequest = new MilestoneRelease({
// // // // //       project: projectId,
// // // // //       milestoneId,
// // // // //       creator: creatorId,
// // // // //       amount,
// // // // //       description,
// // // // //       proofDocuments,
// // // // //       status: 'pending'
// // // // //     });
    
// // // // //     await milestoneRequest.save();
    
// // // // //     // Find admin users to send notifications
// // // // //     const adminUsers = await User.find({ role: 'admin' });
    
// // // // //     // Create notifications for all admin users
// // // // //     if (adminUsers && adminUsers.length > 0) {
// // // // //       const notifications = adminUsers.map(admin => ({
// // // // //         userId: admin._id,
// // // // //         type: 'milestone_requested', // Using a valid type from your schema
// // // // //         title: 'Milestone Release Requested',
// // // // //         message: `Milestone release requested for project`,
// // // // //         data: { projectId, milestoneId, requestId: milestoneRequest._id },
// // // // //         priority: 'high',
// // // // //         actionRequired: true,
// // // // //         actionUrl: `/admin/milestones/${milestoneRequest._id}`
// // // // //       }));
      
// // // // //       await Notification.create(notifications);
// // // // //     }
    
// // // // //     res.status(201).json({ 
// // // // //       success: true,
// // // // //       message: 'Milestone release request submitted',
// // // // //       request: milestoneRequest 
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Milestone request error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @desc    Calculate profit distribution
// // // // // // @route   GET /api/creator/profit/calculate/:projectId
// // // // // // @access  Private (Creator only)
// // // // // router.get('/profit/calculate/:projectId', protect, authorize('creator'), async (req, res) => {
// // // // //   try {
// // // // //     const { projectId } = req.params;
// // // // //     const { totalProfit } = req.query;
    
// // // // //     const project = await Project.findById(projectId);
// // // // //     if (!project) {
// // // // //       return res.status(404).json({ 
// // // // //         success: false,
// // // // //         message: 'Project not found' 
// // // // //       });
// // // // //     }
    
// // // // //     if (project.creatorId.toString() !== req.user._id.toString()) {
// // // // //       return res.status(403).json({ 
// // // // //         success: false,
// // // // //         message: 'Access denied' 
// // // // //       });
// // // // //     }
    
// // // // //     const investments = await Investment.find({ project: projectId, status: 'completed' });
// // // // //     const profit = parseFloat(totalProfit) || 0;
// // // // //     const distribution = profitLossCalculator.calculateProfitDistribution(project, profit, investments);
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: distribution
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Profit calculation error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @desc    Get creator's milestone requests
// // // // // // @route   GET /api/creator/milestones/requests
// // // // // // @access  Private (Creator only)
// // // // // router.get('/milestones/requests', protect, authorize('creator'), async (req, res) => {
// // // // //   try {
// // // // //     const creatorId = req.user._id;
    
// // // // //     const requests = await MilestoneRelease.find({ creator: creatorId })
// // // // //       .populate('project', 'title')
// // // // //       .sort({ createdAt: -1 });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       requests
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get milestone requests error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // module.exports = router;








// // // // const express = require('express');
// // // // const router = express.Router();
// // // // const Project = require('../models/Project');
// // // // const Investment = require('../models/Investment');
// // // // const User = require('../models/user');
// // // // const Wallet = require('../models/Wallet');
// // // // const Transaction = require('../models/Transaction');
// // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // const Notification = require('../models/Notification');
// // // // const { protect, authorize } = require('../middleware/auth');
// // // // const profitLossCalculator = require('../utils/profitLossCalculator');

// // // // // @desc    Get creator dashboard
// // // // // @route   GET /api/creator/dashboard
// // // // // @access  Private (Creator only)
// // // // router.get('/dashboard', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const creatorId = req.user._id;
    
// // // //     // Get creator details
// // // //     const creator = await User.findById(creatorId).select('-password');
    
// // // //     // Get or create creator wallet
// // // //     let wallet = await Wallet.findOne({ userId: creatorId });
// // // //     if (!wallet) {
// // // //       wallet = new Wallet({
// // // //         userId: creatorId,
// // // //         balance: 0
// // // //       });
// // // //       await wallet.save();
// // // //     }
    
// // // //     // Get all creator's projects - FIXED: Use creatorId instead of creator
// // // //     const projects = await Project.find({ creatorId: creatorId })
// // // //       .populate('creatorId', 'name email')
// // // //       .sort({ createdAt: -1 });
    
// // // //     // Get all investments for creator's projects
// // // //     const projectIds = projects.map(p => p._id);
// // // //     const investments = await Investment.find({ projectId: { $in: projectIds } })
// // // //       .populate('investorId', 'name email')
// // // //       .populate('projectId', 'title');
    
// // // //     // Get transactions related to creator or their projects
// // // //     const transactions = await Transaction.find({
// // // //       $or: [
// // // //         { fromUserId: creatorId },
// // // //         { toUserId: creatorId },
// // // //         { projectId: { $in: projectIds } }
// // // //       ]
// // // //     })
// // // //     .populate('fromUserId', 'name email')
// // // //     .populate('toUserId', 'name email')
// // // //     .populate('projectId', 'title')
// // // //     .sort({ createdAt: -1 })
// // // //     .limit(10);
    
// // // //     // Calculate statistics
// // // //     const stats = {
// // // //       totalProjects: projects.length,
// // // //       activeProjects: projects.filter(p => ['funding', 'active'].includes(p.status)).length,
// // // //       completedProjects: projects.filter(p => p.status === 'completed').length,
// // // //       failedProjects: projects.filter(p => p.status === 'failed').length,
// // // //       totalFundingGoal: projects.reduce((sum, p) => sum + p.fundingGoal, 0),
// // // //       totalRaised: projects.reduce((sum, p) => sum + p.currentFunding, 0),
// // // //       totalInvestors: new Set(investments.map(i => i.investorId._id.toString())).size,
// // // //       totalProfitGenerated: projects.reduce((sum, p) => sum + (p.financials?.profitGenerated || 0), 0),
// // // //       totalLossIncurred: projects.reduce((sum, p) => sum + (p.financials?.lossIncurred || 0), 0),
// // // //       averageSuccessRate: projects.length > 0 ? (projects.filter(p => p.status === 'completed').length / projects.length) * 100 : 0,
// // // //       walletBalance: wallet.balance
// // // //     };
    
// // // //     // Get milestone release requests
// // // //     const milestoneRequests = await MilestoneRelease.find({ creatorId: creatorId })
// // // //       .populate('projectId', 'title')
// // // //       .sort({ createdAt: -1 });
    
// // // //     // Get pending milestone requests
// // // //     const pendingMilestones = milestoneRequests.filter(mr => mr.status === 'pending');
    
// // // //     // Get unread notifications - FIXED: Use userId instead of user
// // // //     const unreadNotifications = await Notification.find({
// // // //       userId: creatorId,
// // // //       isRead: false
// // // //     }).sort({ createdAt: -1 });
    
// // // //     // Prepare project details
// // // //     const projectDetails = projects.map(project => {
// // // //       const projectInvestments = investments.filter(i => i.projectId._id.toString() === project._id.toString());
// // // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
// // // //       const projectMilestones = project.milestones || [];
// // // //       const completedMilestones = projectMilestones.filter(m => m.status === 'completed');
// // // //       const pendingMilestones = projectMilestones.filter(m => m.status === 'pending');
      
// // // //       return {
// // // //         id: project._id,
// // // //         title: project.title,
// // // //         description: project.description,
// // // //         category: project.category,
// // // //         fundingGoal: project.fundingGoal,
// // // //         currentFunding: project.currentFunding,
// // // //         minFunding: project.minFunding,
// // // //         maxFunding: project.maxFunding,
// // // //         status: project.status,
// // // //         progress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // //         investorsCount: projectInvestments.length,
// // // //         totalInvested,
// // // //         profitSharing: project.profitSharing,
// // // //         milestones: {
// // // //           total: projectMilestones.length,
// // // //           completed: completedMilestones.length,
// // // //           pending: pendingMilestones.length,
// // // //           nextMilestone: pendingMilestones[0] || null
// // // //         },
// // // //         financials: project.financials,
// // // //         riskAssessment: project.riskAssessment,
// // // //         duration: project.duration,
// // // //         createdAt: project.createdAt,
// // // //         updatedAt: project.updatedAt
// // // //       };
// // // //     });
    
// // // //     // Get profit distributions
// // // //     const profitDistributions = await ProfitDistribution.find({
// // // //       projectId: { $in: projectIds }
// // // //     }).populate('projectId', 'title');
    
// // // //     // Calculate profit potential
// // // //     const profitPotential = projects
// // // //       .filter(p => p.status === 'active' || p.status === 'completed')
// // // //       .reduce((sum, p) => {
// // // //         const expectedProfit = p.currentFunding * 0.3; // Assume 30% average profit
// // // //         return sum + expectedProfit;
// // // //       }, 0);
    
// // // //     // Calculate wallet statistics
// // // //     const totalReceived = transactions
// // // //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release')
// // // //       .reduce((sum, t) => sum + t.amount, 0);
      
// // // //     const pendingRelease = transactions
// // // //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release' && t.status === 'pending')
// // // //       .reduce((sum, t) => sum + t.amount, 0);
      
// // // //     const totalFees = transactions
// // // //       .filter(t => t.fromUserId && t.fromUserId._id.toString() === creatorId.toString() && t.type === 'fee_payment')
// // // //       .reduce((sum, t) => sum + t.amount, 0);
    
// // // //     const dashboardData = {
// // // //       user: {
// // // //         id: creator._id,
// // // //         name: creator.name,
// // // //         email: creator.email,
// // // //         role: creator.role,
// // // //         profile: creator.profile,
// // // //         financial: creator.financial
// // // //       },
// // // //       wallet: {
// // // //         balance: wallet.balance,
// // // //         totalReceived,
// // // //         pendingRelease,
// // // //         totalFees
// // // //       },
// // // //       stats,
// // // //       projects: projectDetails,
// // // //       investments: investments.map(inv => ({
// // // //         id: inv._id,
// // // //         project: inv.projectId,
// // // //         investor: inv.investorId,
// // // //         amount: inv.amount,
// // // //         expectedReturn: inv.expectedReturn,
// // // //         actualReturn: inv.actualReturn,
// // // //         status: inv.status,
// // // //         profitReceived: inv.profitReceived,
// // // //         createdAt: inv.createdAt
// // // //       })),
// // // //       milestoneRequests: milestoneRequests.map(mr => ({
// // // //         id: mr._id,
// // // //         project: mr.projectId,
// // // //         milestoneId: mr.milestoneId,
// // // //         amount: mr.amount,
// // // //         description: mr.description,
// // // //         status: mr.status,
// // // //         createdAt: mr.createdAt
// // // //       })),
// // // //       pendingMilestones: pendingMilestones.length,
// // // //       recentTransactions: transactions, 
// // // //       unreadNotifications: unreadNotifications.length,
// // // //       profitDistributions,
// // // //       profitPotential,
// // // //       riskOverview: {
// // // //         lowRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'low').length,
// // // //         mediumRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'medium').length,
// // // //         highRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'high').length
// // // //       }
// // // //     };
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: dashboardData
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Creator dashboard error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @desc    Get creator wallet balance
// // // // // @route   GET /api/creator/wallet/balance
// // // // // @access  Private (Creator only)
// // // // router.get('/wallet/balance', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const creatorId = req.user._id;
    
// // // //     // Get or create creator wallet
// // // //     let wallet = await Wallet.findOne({ userId: creatorId });
// // // //     if (!wallet) {
// // // //       wallet = new Wallet({
// // // //         userId: creatorId,
// // // //         balance: 0
// // // //       });
// // // //       await wallet.save();
// // // //     }
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         balance: wallet.balance,
// // // //         currency: wallet.currency
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get wallet balance error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @desc    Get creator transactions
// // // // // @route   GET /api/creator/transactions
// // // // // @access  Private (Creator only)
// // // // router.get('/transactions', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const creatorId = req.user._id;
    
// // // //     // Get creator's projects
// // // //     const projects = await Project.find({ creatorId: creatorId });
// // // //     const projectIds = projects.map(p => p._id);
    
// // // //     // Get transactions related to creator or their projects
// // // //     const transactions = await Transaction.find({
// // // //       $or: [
// // // //         { fromUserId: creatorId },
// // // //         { toUserId: creatorId },
// // // //         { projectId: { $in: projectIds } }
// // // //       ]
// // // //     })
// // // //     .populate('fromUserId', 'name email')
// // // //     .populate('toUserId', 'name email')
// // // //     .populate('projectId', 'title')
// // // //     .sort({ createdAt: -1 });
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: transactions
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get transactions error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @desc    Create new project
// // // // // @route   POST /api/creator/projects
// // // // // @access  Private (Creator only)
// // // // router.post('/projects', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const creatorId = req.user._id;
// // // //     const {
// // // //       title,
// // // //       description,
// // // //       category,
// // // //       fundingGoal,
// // // //       minFunding,
// // // //       maxFunding,
// // // //       endDate,
// // // //       images,
// // // //       documents
// // // //     } = req.body;
    
// // // //     // Validate required fields
// // // //     if (!title || !description || !category || !fundingGoal || !endDate) {
// // // //       return res.status(400).json({ 
// // // //         success: false,
// // // //         message: 'Please provide all required fields' 
// // // //       });
// // // //     }
    
// // // //     // Validate endDate is in the future
// // // //     const endDateObj = new Date(endDate);
// // // //     if (endDateObj <= new Date()) {
// // // //       return res.status(400).json({ 
// // // //         success: false,
// // // //         message: 'End date must be in the future' 
// // // //       });
// // // //     }
    
// // // //     // Calculate dates for duration
// // // //     const startDate = new Date();
    
// // // //     // Set funding deadline to 7 days before end date
// // // //     const fundingDeadline = new Date(endDateObj);
// // // //     fundingDeadline.setDate(fundingDeadline.getDate() - 7);
    
// // // //     // Ensure funding deadline is after start date
// // // //     if (fundingDeadline <= startDate) {
// // // //       fundingDeadline.setDate(startDate.getDate() + 7);
// // // //     }
    
// // // //     // Create project with consistent field names
// // // //     const project = new Project({
// // // //       title,
// // // //       description,
// // // //       category,
// // // //       fundingGoal,
// // // //       minFunding: minFunding || fundingGoal * 0.5,
// // // //       maxFunding: maxFunding || fundingGoal * 2,
// // // //       creatorId: creatorId, // Use only creatorId consistently
// // // //       duration: {
// // // //         startDate,
// // // //         endDate: endDateObj,
// // // //         fundingDeadline
// // // //       },
// // // //       media: {
// // // //         images: images || [],
// // // //         documents: documents || []
// // // //       },
// // // //       status: 'pending' // Start with pending status
// // // //     });
    
// // // //     await project.save();
    
// // // //     // Create notifications for admin users using create() instead of insertMany()
// // // //     try {
// // // //       const adminUsers = await User.find({ role: 'admin' });
      
// // // //       if (adminUsers && adminUsers.length > 0) {
// // // //         const notificationPromises = adminUsers.map(admin => ({
// // // //           userId: admin._id,
// // // //           type: 'project_approved', // Using a valid type from your schema
// // // //           title: 'New Project Submitted',
// // // //           message: `New project "${project.title}" requires approval`,
// // // //           data: { projectId: project._id },
// // // //           priority: 'medium',
// // // //           actionRequired: true,
// // // //           actionUrl: `/admin/projects/${project._id}`
// // // //         }));
        
// // // //         await Notification.create(notificationPromises);
// // // //       }
// // // //     } catch (notificationError) {
// // // //       console.error('Error creating notifications:', notificationError);
// // // //       // Don't fail the project creation if notifications fail
// // // //     }
    
// // // //     res.status(201).json({ 
// // // //       success: true,
// // // //       message: 'Project created successfully',
// // // //       project 
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Project creation error:', error);
    
// // // //     // Handle validation errors
// // // //     if (error.name === 'ValidationError') {
// // // //       const messages = Object.values(error.errors).map(val => val.message);
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Validation Error',
// // // //         errors: messages
// // // //       });
// // // //     }
    
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error',
// // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // //     });
// // // //   }
// // // // });

// // // // // @desc    Get creator's projects
// // // // // @route   GET /api/creator/projects
// // // // // @access  Private (Creator only)
// // // // router.get('/projects', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const creatorId = req.user._id;
// // // //     const { status } = req.query;
    
// // // //     // FIXED: Use creatorId instead of creator
// // // //     const query = { creatorId: creatorId };
// // // //     if (status) {
// // // //       query.status = status;
// // // //     }
    
// // // //     const projects = await Project.find(query)
// // // //       .populate('creatorId', 'name email')
// // // //       .sort({ createdAt: -1 });
    
// // // //     // Get investments for each project
// // // //     const projectIds = projects.map(p => p._id);
// // // //     const investments = await Investment.find({ projectId: { $in: projectIds } });
    
// // // //     const enhancedProjects = projects.map(project => {
// // // //       const projectInvestments = investments.filter(i => i.projectId.toString() === project._id.toString());
// // // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      
// // // //       return {
// // // //         ...project.toObject(),
// // // //         fundingProgress: project.fundingGoal > 0 ? 
// // // //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// // // //         totalInvested,
// // // //         investorsCount: projectInvestments.length
// // // //       };
// // // //     });
    
// // // //     res.json({
// // // //       success: true,
// // // //       projects: enhancedProjects
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get creator projects error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @desc    Request milestone release
// // // // // @route   POST /api/creator/milestones/request
// // // // // @access  Private (Creator only)
// // // // router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const creatorId = req.user._id;
// // // //     const { projectId, milestoneId, amount, description, proofDocuments } = req.body;
    
// // // //     const milestoneRequest = new MilestoneRelease({
// // // //       projectId,
// // // //       milestoneId,
// // // //       creatorId,
// // // //       amount,
// // // //       description,
// // // //       proofDocuments,
// // // //       status: 'pending'
// // // //     });
    
// // // //     await milestoneRequest.save();
    
// // // //     // Find admin users to send notifications
// // // //     const adminUsers = await User.find({ role: 'admin' });
    
// // // //     // Create notifications for all admin users
// // // //     if (adminUsers && adminUsers.length > 0) {
// // // //       const notifications = adminUsers.map(admin => ({
// // // //         userId: admin._id,
// // // //         type: 'milestone_requested', // Using a valid type from your schema
// // // //         title: 'Milestone Release Requested',
// // // //         message: `Milestone release requested for project`,
// // // //         data: { projectId, milestoneId, requestId: milestoneRequest._id },
// // // //         priority: 'high',
// // // //         actionRequired: true,
// // // //         actionUrl: `/admin/milestones/${milestoneRequest._id}`
// // // //       }));
      
// // // //       await Notification.create(notifications);
// // // //     }
    
// // // //     res.status(201).json({ 
// // // //       success: true,
// // // //       message: 'Milestone release request submitted',
// // // //       request: milestoneRequest 
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Milestone request error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @desc    Calculate profit distribution
// // // // // @route   GET /api/creator/profit/calculate/:projectId
// // // // // @access  Private (Creator only)
// // // // router.get('/profit/calculate/:projectId', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const { projectId } = req.params;
// // // //     const { totalProfit } = req.query;
    
// // // //     const project = await Project.findById(projectId);
// // // //     if (!project) {
// // // //       return res.status(404).json({ 
// // // //         success: false,
// // // //         message: 'Project not found' 
// // // //       });
// // // //     }
    
// // // //     if (project.creatorId.toString() !== req.user._id.toString()) {
// // // //       return res.status(403).json({ 
// // // //         success: false,
// // // //         message: 'Access denied' 
// // // //       });
// // // //     }
    
// // // //     const investments = await Investment.find({ projectId: projectId, status: 'completed' });
// // // //     const profit = parseFloat(totalProfit) || 0;
// // // //     const distribution = profitLossCalculator.calculateProfitDistribution(project, profit, investments);
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: distribution
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Profit calculation error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @desc    Get creator's milestone requests
// // // // // @route   GET /api/creator/milestones/requests
// // // // // @access  Private (Creator only)
// // // // router.get('/milestones/requests', protect, authorize('creator'), async (req, res) => {
// // // //   try {
// // // //     const creatorId = req.user._id;
    
// // // //     const requests = await MilestoneRelease.find({ creatorId: creatorId })
// // // //       .populate('projectId', 'title')
// // // //       .sort({ createdAt: -1 });
    
// // // //     res.json({
// // // //       success: true,
// // // //       requests
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get milestone requests error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // module.exports = router;







// // // // routes/creatorRoutes.js
// // // const express = require('express');
// // // const router = express.Router();
// // // const Project = require('../models/Project');
// // // const Investment = require('../models/Investment');
// // // const User = require('../models/user');
// // // const Wallet = require('../models/Wallet');
// // // const Transaction = require('../models/Transaction');
// // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // const Notification = require('../models/Notification');
// // // const { protect, authorize } = require('../middleware/auth');
// // // const profitLossCalculator = require('../utils/profitLossCalculator');
// // // const multer = require('multer');
// // // const path = require('path');

// // // // Multer configuration for file uploads
// // // const storage = multer.diskStorage({
// // //   destination: (req, file, cb) => {
// // //     cb(null, 'uploads/'); // Ensure this folder exists
// // //   },
// // //   filename: (req, file, cb) => {
// // //     cb(null, Date.now() + path.extname(file.originalname));
// // //   }
// // // });

// // // const upload = multer({
// // //   storage,
// // //   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
// // //   fileFilter: (req, file, cb) => {
// // //     const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
// // //     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
// // //     const mimetype = filetypes.test(file.mimetype);
// // //     if (extname && mimetype) {
// // //       return cb(null, true);
// // //     } else {
// // //       cb('Error: Invalid file type!');
// // //     }
// // //   }
// // // });

// // // // @desc    Get creator dashboard
// // // // @route   GET /api/creator/dashboard
// // // // @access  Private (Creator only)
// // // router.get('/dashboard', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     // Get creator details
// // //     const creator = await User.findById(creatorId).select('-password');
    
// // //     // Get or create creator wallet
// // //     let wallet = await Wallet.findOne({ userId: creatorId });
// // //     if (!wallet) {
// // //       wallet = new Wallet({
// // //         userId: creatorId,
// // //         balance: 0
// // //       });
// // //       await wallet.save();
// // //     }
    
// // //     const projects = await Project.find({ creatorId: creatorId })
// // //       .populate('creatorId', 'name email')
// // //       .sort({ createdAt: -1 });
    
// // //     const projectIds = projects.map(p => p._id);
// // //     const investments = await Investment.find({ projectId: { $in: projectIds } })
// // //       .populate('investorId', 'name email')
// // //       .populate('projectId', 'title');
    
// // //     const transactions = await Transaction.find({
// // //       $or: [
// // //         { fromUserId: creatorId },
// // //         { toUserId: creatorId },
// // //         { projectId: { $in: projectIds } }
// // //       ]
// // //     })
// // //     .populate('fromUserId', 'name email')
// // //     .populate('toUserId', 'name email')
// // //     .populate('projectId', 'title')
// // //     .sort({ createdAt: -1 })
// // //     .limit(10);
    
// // //     const stats = {
// // //       totalProjects: projects.length,
// // //       activeProjects: projects.filter(p => ['funding', 'active'].includes(p.status)).length,
// // //       completedProjects: projects.filter(p => p.status === 'completed').length,
// // //       failedProjects: projects.filter(p => p.status === 'failed').length,
// // //       totalFundingGoal: projects.reduce((sum, p) => sum + p.fundingGoal, 0),
// // //       totalRaised: projects.reduce((sum, p) => sum + p.currentFunding, 0),
// // //       totalInvestors: new Set(investments.map(i => i.investorId._id.toString())).size,
// // //       totalProfitGenerated: projects.reduce((sum, p) => sum + (p.financials?.profitGenerated || 0), 0),
// // //       totalLossIncurred: projects.reduce((sum, p) => sum + (p.financials?.lossIncurred || 0), 0),
// // //       averageSuccessRate: projects.length > 0 ? (projects.filter(p => p.status === 'completed').length / projects.length) * 100 : 0,
// // //       walletBalance: wallet.balance
// // //     };
    
// // //     const milestoneRequests = await MilestoneRelease.find({ creatorId: creatorId })
// // //       .populate('projectId', 'title')
// // //       .sort({ createdAt: -1 });
    
// // //     const pendingMilestones = milestoneRequests.filter(mr => mr.status === 'pending');
    
// // //     const unreadNotifications = await Notification.find({
// // //       userId: creatorId,
// // //       isRead: false
// // //     }).sort({ createdAt: -1 });
    
// // //     const projectDetails = projects.map(project => {
// // //       const projectInvestments = investments.filter(i => i.projectId._id.toString() === project._id.toString());
// // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
// // //       const projectMilestones = project.milestones || [];
// // //       const completedMilestones = projectMilestones.filter(m => m.status === 'completed');
// // //       const pendingMilestones = projectMilestones.filter(m => m.status === 'pending');
      
// // //       return {
// // //         id: project._id,
// // //         title: project.title,
// // //         description: project.description,
// // //         category: project.category,
// // //         fundingGoal: project.fundingGoal,
// // //         currentFunding: project.currentFunding,
// // //         minFunding: project.minFunding,
// // //         maxFunding: project.maxFunding,
// // //         status: project.status,
// // //         progress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // //         investorsCount: projectInvestments.length,
// // //         totalInvested,
// // //         profitSharing: project.profitSharing,
// // //         milestones: {
// // //           total: projectMilestones.length,
// // //           completed: completedMilestones.length,
// // //           pending: pendingMilestones.length,
// // //           nextMilestone: pendingMilestones[0] || null
// // //         },
// // //         financials: project.financials,
// // //         riskAssessment: project.riskAssessment,
// // //         duration: project.duration,
// // //         createdAt: project.createdAt,
// // //         updatedAt: project.updatedAt
// // //       };
// // //     });
    
// // //     const profitDistributions = await ProfitDistribution.find({
// // //       projectId: { $in: projectIds }
// // //     }).populate('projectId', 'title');
    
// // //     const profitPotential = projects
// // //       .filter(p => p.status === 'active' || p.status === 'completed')
// // //       .reduce((sum, p) => {
// // //         const expectedProfit = p.currentFunding * 0.3;
// // //         return sum + expectedProfit;
// // //       }, 0);
    
// // //     const totalReceived = transactions
// // //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release')
// // //       .reduce((sum, t) => sum + t.amount, 0);
      
// // //     const pendingRelease = transactions
// // //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release' && t.status === 'pending')
// // //       .reduce((sum, t) => sum + t.amount, 0);
      
// // //     const totalFees = transactions
// // //       .filter(t => t.fromUserId && t.fromUserId._id.toString() === creatorId.toString() && t.type === 'fee_payment')
// // //       .reduce((sum, t) => sum + t.amount, 0);
    
// // //     const dashboardData = {
// // //       user: {
// // //         id: creator._id,
// // //         name: creator.name,
// // //         email: creator.email,
// // //         role: creator.role,
// // //         profile: creator.profile,
// // //         financial: creator.financial
// // //       },
// // //       wallet: {
// // //         balance: wallet.balance,
// // //         totalReceived,
// // //         pendingRelease,
// // //         totalFees
// // //       },
// // //       stats,
// // //       projects: projectDetails,
// // //       investments: investments.map(inv => ({
// // //         id: inv._id,
// // //         project: inv.projectId,
// // //         investor: inv.investorId,
// // //         amount: inv.amount,
// // //         expectedReturn: inv.expectedReturn,
// // //         actualReturn: inv.actualReturn,
// // //         status: inv.status,
// // //         profitReceived: inv.profitReceived,
// // //         createdAt: inv.createdAt
// // //       })),
// // //       milestoneRequests: milestoneRequests.map(mr => ({
// // //         id: mr._id,
// // //         project: mr.projectId,
// // //         milestoneId: mr.milestoneId,
// // //         amount: mr.amount,
// // //         description: mr.description,
// // //         status: mr.status,
// // //         createdAt: mr.createdAt
// // //       })),
// // //       pendingMilestones: pendingMilestones.length,
// // //       recentTransactions: transactions, 
// // //       unreadNotifications: unreadNotifications.length,
// // //       profitDistributions,
// // //       profitPotential,
// // //       riskOverview: {
// // //         lowRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'low').length,
// // //         mediumRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'medium').length,
// // //         highRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'high').length
// // //       }
// // //     };
    
// // //     res.json({
// // //       success: true,
// // //       data: dashboardData
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Creator dashboard error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator wallet balance
// // // // @route   GET /api/creator/wallet/balance
// // // // @access  Private (Creator only)
// // // router.get('/wallet/balance', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     let wallet = await Wallet.findOne({ userId: creatorId });
// // //     if (!wallet) {
// // //       wallet = new Wallet({
// // //         userId: creatorId,
// // //         balance: 0
// // //       });
// // //       await wallet.save();
// // //     }
    
// // //     res.json({
// // //       success: true,
// // //       data: {
// // //         balance: wallet.balance,
// // //         currency: wallet.currency
// // //       }
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get wallet balance error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator transactions
// // // // @route   GET /api/creator/transactions
// // // // @access  Private (Creator only)
// // // router.get('/transactions', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     const projects = await Project.find({ creatorId: creatorId });
// // //     const projectIds = projects.map(p => p._id);
    
// // //     const transactions = await Transaction.find({
// // //       $or: [
// // //         { fromUserId: creatorId },
// // //         { toUserId: creatorId },
// // //         { projectId: { $in: projectIds } }
// // //       ]
// // //     })
// // //     .populate('fromUserId', 'name email')
// // //     .populate('toUserId', 'name email')
// // //     .populate('projectId', 'title')
// // //     .sort({ createdAt: -1 });
    
// // //     res.json({
// // //       success: true,
// // //       data: transactions
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get transactions error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Create new project
// // // // @route   POST /api/creator/projects
// // // // @access  Private (Creator only)
// // // router.post('/projects', protect, authorize('creator'), upload.fields([
// // //   { name: 'images', maxCount: 10 },
// // //   { name: 'documents', maxCount: 5 }
// // // ]), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
// // //     const {
// // //       title,
// // //       description,
// // //       category,
// // //       fundingGoal,
// // //       minFunding,
// // //       maxFunding,
// // //       endDate
// // //     } = req.body;
    
// // //     // Validate required fields
// // //     if (!title || !description || !category || !fundingGoal || !endDate) {
// // //       return res.status(400).json({ 
// // //         success: false,
// // //         message: 'Please provide all required fields' 
// // //       });
// // //     }
    
// // //     // Validate endDate is in the future
// // //     const endDateObj = new Date(endDate);
// // //     if (endDateObj <= new Date()) {
// // //       return res.status(400).json({ 
// // //         success: false,
// // //         message: 'End date must be in the future' 
// // //       });
// // //     }
    
// // //     // Calculate dates for duration
// // //     const startDate = new Date();
    
// // //     const fundingDeadline = new Date(endDateObj);
// // //     fundingDeadline.setDate(fundingDeadline.getDate() - 7);
    
// // //     if (fundingDeadline <= startDate) {
// // //       fundingDeadline.setDate(startDate.getDate() + 7);
// // //     }
    
// // //     // Handle file uploads
// // //     const images = req.files.images ? req.files.images.map(file => file.path) : [];
// // //     const documents = req.files.documents ? req.files.documents.map(file => file.path) : [];
    
// // //     // Create project
// // //     const project = new Project({
// // //       title,
// // //       description,
// // //       category,
// // //       fundingGoal: Number(fundingGoal),
// // //       minFunding: minFunding ? Number(minFunding) : Number(fundingGoal) * 0.5,
// // //       maxFunding: maxFunding ? Number(maxFunding) : Number(fundingGoal) * 2,
// // //       creatorId,
// // //       duration: {
// // //         startDate,
// // //         endDate: endDateObj,
// // //         fundingDeadline
// // //       },
// // //       media: {
// // //         images,
// // //         documents
// // //       },
// // //       status: 'pending'
// // //     });
    
// // //     await project.save();
    
// // //     // Create notifications for admin users
// // //     try {
// // //       const adminUsers = await User.find({ role: 'admin' });
      
// // //       if (adminUsers && adminUsers.length > 0) {
// // //         const notificationPromises = adminUsers.map(admin => ({
// // //           userId: admin._id,
// // //           type: 'project_approved',
// // //           title: 'New Project Submitted',
// // //           message: `New project "${project.title}" requires approval`,
// // //           data: { projectId: project._id },
// // //           priority: 'medium',
// // //           actionRequired: true,
// // //           actionUrl: `/admin/projects/${project._id}`
// // //         }));
        
// // //         await Notification.create(notificationPromises);
// // //       }
// // //     } catch (notificationError) {
// // //       console.error('Error creating notifications:', notificationError);
// // //     }
    
// // //     res.status(201).json({ 
// // //       success: true,
// // //       message: 'Project created successfully',
// // //       project 
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Project creation error:', error);
    
// // //     if (error.name === 'ValidationError') {
// // //       const messages = Object.values(error.errors).map(val => val.message);
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: 'Validation Error',
// // //         errors: messages
// // //       });
// // //     }
    
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error',
// // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator's projects
// // // // @route   GET /api/creator/projects
// // // // @access  Private (Creator only)
// // // router.get('/projects', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
// // //     const { status } = req.query;
    
// // //     const query = { creatorId: creatorId };
// // //     if (status) {
// // //       query.status = status;
// // //     }
    
// // //     const projects = await Project.find(query)
// // //       .populate('creatorId', 'name email')
// // //       .sort({ createdAt: -1 });
    
// // //     const projectIds = projects.map(p => p._id);
// // //     const investments = await Investment.find({ projectId: { $in: projectIds } });
    
// // //     const enhancedProjects = projects.map(project => {
// // //       const projectInvestments = investments.filter(i => i.projectId.toString() === project._id.toString());
// // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      
// // //       return {
// // //         ...project.toObject(),
// // //         fundingProgress: project.fundingGoal > 0 ? 
// // //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// // //         totalInvested,
// // //         investorsCount: projectInvestments.length
// // //       };
// // //     });
    
// // //     res.json({
// // //       success: true,
// // //       projects: enhancedProjects
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get creator projects error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Request milestone release
// // // // @route   POST /api/creator/milestones/request
// // // // @access  Private (Creator only)
// // // router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
// // //     const { projectId, milestoneId, amount, description, proofDocuments } = req.body;
    
// // //     const milestoneRequest = new MilestoneRelease({
// // //       projectId,
// // //       milestoneId,
// // //       creatorId,
// // //       amount,
// // //       description,
// // //       proofDocuments,
// // //       status: 'pending'
// // //     });
    
// // //     await milestoneRequest.save();
    
// // //     const adminUsers = await User.find({ role: 'admin' });
    
// // //     if (adminUsers && adminUsers.length > 0) {
// // //       const notifications = adminUsers.map(admin => ({
// // //         userId: admin._id,
// // //         type: 'milestone_requested',
// // //         title: 'Milestone Release Requested',
// // //         message: `Milestone release requested for project`,
// // //         data: { projectId, milestoneId, requestId: milestoneRequest._id },
// // //         priority: 'high',
// // //         actionRequired: true,
// // //         actionUrl: `/admin/milestones/${milestoneRequest._id}`
// // //       }));
      
// // //       await Notification.create(notifications);
// // //     }
    
// // //     res.status(201).json({ 
// // //       success: true,
// // //       message: 'Milestone release request submitted',
// // //       request: milestoneRequest 
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Milestone request error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Calculate profit distribution
// // // // @route   GET /api/creator/profit/calculate/:projectId
// // // // @access  Private (Creator only)
// // // router.get('/profit/calculate/:projectId', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const { projectId } = req.params;
// // //     const { totalProfit } = req.query;
    
// // //     const project = await Project.findById(projectId);
// // //     if (!project) {
// // //       return res.status(404).json({ 
// // //         success: false,
// // //         message: 'Project not found' 
// // //       });
// // //     }
    
// // //     if (project.creatorId.toString() !== req.user._id.toString()) {
// // //       return res.status(403).json({ 
// // //         success: false,
// // //         message: 'Access denied' 
// // //       });
// // //     }
    
// // //     const investments = await Investment.find({ projectId: projectId, status: 'completed' });
// // //     const profit = parseFloat(totalProfit) || 0;
// // //     const distribution = profitLossCalculator.calculateProfitDistribution(project, profit, investments);
    
// // //     res.json({
// // //       success: true,
// // //       data: distribution
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Profit calculation error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator's milestone requests
// // // // @route   GET /api/creator/milestones/requests
// // // // @access  Private (Creator only)
// // // router.get('/milestones/requests', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     const requests = await MilestoneRelease.find({ creatorId: creatorId })
// // //       .populate('projectId', 'title')
// // //       .sort({ createdAt: -1 });
    
// // //     res.json({
// // //       success: true,
// // //       requests
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get milestone requests error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // module.exports = router;







// // // // routes/creator.js
// // // const express = require('express');
// // // const router = express.Router();
// // // const Project = require('../models/Project');
// // // const Investment = require('../models/Investment');
// // // const User = require('../models/user');
// // // const Wallet = require('../models/Wallet');
// // // const Transaction = require('../models/Transaction');
// // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // const Notification = require('../models/Notification');
// // // const { protect, authorize } = require('../middleware/auth');
// // // const profitLossCalculator = require('../utils/profitLossCalculator');

// // // // Multer configuration for file uploads
// // // const multer = require('multer');
// // // const path = require('path');

// // // const storage = multer.diskStorage({
// // //   destination: (req, file, cb) => {
// // //     cb(null, 'uploads/');
// // //   },
// // //   filename: (req, file, cb) => {
// // //     cb(null, Date.now() + path.extname(file.originalname));
// // //   }
// // // });

// // // const upload = multer({
// // //   storage,
// // //   limits: { fileSize: 5 * 1024 * 1024 },
// // //   fileFilter: (req, file, cb) => {
// // //     const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
// // //     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
// // //     const mimetype = filetypes.test(file.mimetype);
// // //     if (extname && mimetype) {
// // //       return cb(null, true);
// // //     } else {
// // //       cb('Error: Invalid file type!');
// // //     }
// // //   }
// // // });

// // // // @desc    Get creator dashboard
// // // // @route   GET /api/creator/dashboard
// // // // @access  Private (Creator only)
// // // router.get('/dashboard', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     const creator = await User.findById(creatorId).select('-password');
    
// // //     let wallet = await Wallet.findOne({ userId: creatorId });
// // //     if (!wallet) {
// // //       wallet = new Wallet({
// // //         userId: creatorId,
// // //         balance: 0
// // //       });
// // //       await wallet.save();
// // //     }
    
// // //     const projects = await Project.find({ creatorId: creatorId })
// // //       .populate('creatorId', 'name email')
// // //       .sort({ createdAt: -1 });
    
// // //     const projectIds = projects.map(p => p._id);
// // //     const investments = await Investment.find({ projectId: { $in: projectIds } })
// // //       .populate('investorId', 'name email')
// // //       .populate('projectId', 'title');
    
// // //     const transactions = await Transaction.find({
// // //       $or: [
// // //         { fromUserId: creatorId },
// // //         { toUserId: creatorId },
// // //         { projectId: { $in: projectIds } }
// // //       ]
// // //     })
// // //     .populate('fromUserId', 'name email')
// // //     .populate('toUserId', 'name email')
// // //     .populate('projectId', 'title')
// // //     .sort({ createdAt: -1 })
// // //     .limit(10);
    
// // //     const stats = {
// // //       totalProjects: projects.length,
// // //       activeProjects: projects.filter(p => ['funding', 'active'].includes(p.status)).length,
// // //       completedProjects: projects.filter(p => p.status === 'completed').length,
// // //       failedProjects: projects.filter(p => p.status === 'failed').length,
// // //       totalFundingGoal: projects.reduce((sum, p) => sum + p.fundingGoal, 0),
// // //       totalRaised: projects.reduce((sum, p) => sum + p.currentFunding, 0),
// // //       totalInvestors: new Set(investments.map(i => i.investorId._id.toString())).size,
// // //       totalProfitGenerated: projects.reduce((sum, p) => sum + (p.financials?.profitGenerated || 0), 0),
// // //       totalLossIncurred: projects.reduce((sum, p) => sum + (p.financials?.lossIncurred || 0), 0),
// // //       averageSuccessRate: projects.length > 0 ? (projects.filter(p => p.status === 'completed').length / projects.length) * 100 : 0,
// // //       walletBalance: wallet.balance
// // //     };
    
// // //     const milestoneRequests = await MilestoneRelease.find({ creatorId: creatorId })
// // //       .populate('projectId', 'title')
// // //       .sort({ createdAt: -1 });
    
// // //     const pendingMilestones = milestoneRequests.filter(mr => mr.status === 'pending');
    
// // //     const unreadNotifications = await Notification.find({
// // //       userId: creatorId,
// // //       isRead: false
// // //     }).sort({ createdAt: -1 });
    
// // //     const projectDetails = projects.map(project => {
// // //       const projectInvestments = investments.filter(i => i.projectId._id.toString() === project._id.toString());
// // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
// // //       const projectMilestones = project.milestones || [];
// // //       const completedMilestones = projectMilestones.filter(m => m.status === 'completed');
// // //       const pendingMilestones = projectMilestones.filter(m => m.status === 'pending');
      
// // //       return {
// // //         id: project._id,
// // //         title: project.title,
// // //         description: project.description,
// // //         category: project.category,
// // //         fundingGoal: project.fundingGoal,
// // //         currentFunding: project.currentFunding,
// // //         minFunding: project.minFunding,
// // //         maxFunding: project.maxFunding,
// // //         status: project.status,
// // //         progress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // //         investorsCount: projectInvestments.length,
// // //         totalInvested,
// // //         profitSharing: project.profitSharing,
// // //         milestones: {
// // //           total: projectMilestones.length,
// // //           completed: completedMilestones.length,
// // //           pending: pendingMilestones.length,
// // //           nextMilestone: pendingMilestones[0] || null
// // //         },
// // //         financials: project.financials,
// // //         riskAssessment: project.riskAssessment,
// // //         duration: project.duration,
// // //         createdAt: project.createdAt,
// // //         updatedAt: project.updatedAt
// // //       };
// // //     });
    
// // //     const profitDistributions = await ProfitDistribution.find({
// // //       projectId: { $in: projectIds }
// // //     }).populate('projectId', 'title');
    
// // //     const profitPotential = projects
// // //       .filter(p => p.status === 'active' || p.status === 'completed')
// // //       .reduce((sum, p) => {
// // //         const expectedProfit = p.currentFunding * 0.3; // Assume 30% average profit
// // //         return sum + expectedProfit;
// // //       }, 0);
    
// // //     const totalReceived = transactions
// // //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release')
// // //       .reduce((sum, t) => sum + t.amount, 0);
      
// // //     const pendingRelease = transactions
// // //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release' && t.status === 'pending')
// // //       .reduce((sum, t) => sum + t.amount, 0);
      
// // //     const totalFees = transactions
// // //       .filter(t => t.fromUserId && t.fromUserId._id.toString() === creatorId.toString() && t.type === 'fee_payment')
// // //       .reduce((sum, t) => sum + t.amount, 0);
    
// // //     const dashboardData = {
// // //       user: {
// // //         id: creator._id,
// // //         name: creator.name,
// // //         email: creator.email,
// // //         role: creator.role,
// // //         profile: creator.profile,
// // //         financial: creator.financial
// // //       },
// // //       wallet: {
// // //         balance: wallet.balance,
// // //         totalReceived,
// // //         pendingRelease,
// // //         totalFees
// // //       },
// // //       stats,
// // //       projects: projectDetails,
// // //       investments: investments.map(inv => ({
// // //         id: inv._id,
// // //         project: inv.projectId,
// // //         investor: inv.investorId,
// // //         amount: inv.amount,
// // //         expectedReturn: inv.expectedReturn,
// // //         actualReturn: inv.actualReturn,
// // //         status: inv.status,
// // //         profitReceived: inv.profitReceived,
// // //         createdAt: inv.createdAt
// // //       })),
// // //       milestoneRequests: milestoneRequests.map(mr => ({
// // //         id: mr._id,
// // //         project: mr.projectId,
// // //         milestoneId: mr.milestoneId,
// // //         amount: mr.amount,
// // //         description: mr.description,
// // //         status: mr.status,
// // //         createdAt: mr.createdAt
// // //       })),
// // //       pendingMilestones: pendingMilestones.length,
// // //       recentTransactions: transactions, 
// // //       unreadNotifications: unreadNotifications.length,
// // //       profitDistributions,
// // //       profitPotential,
// // //       riskOverview: {
// // //         lowRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'low').length,
// // //         mediumRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'medium').length,
// // //         highRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'high').length
// // //       }
// // //     };
    
// // //     res.json({
// // //       success: true,
// // //       data: dashboardData
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Creator dashboard error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator wallet balance
// // // // @route   GET /api/creator/wallet/balance
// // // // @access  Private (Creator only)
// // // router.get('/wallet/balance', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     let wallet = await Wallet.findOne({ userId: creatorId });
// // //     if (!wallet) {
// // //       wallet = new Wallet({
// // //         userId: creatorId,
// // //         balance: 0
// // //       });
// // //       await wallet.save();
// // //     }
    
// // //     res.json({
// // //       success: true,
// // //       data: {
// // //         balance: wallet.balance,
// // //         currency: wallet.currency
// // //       }
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get wallet balance error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator transactions
// // // // @route   GET /api/creator/transactions
// // // // @access  Private (Creator only)
// // // router.get('/transactions', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     const projects = await Project.find({ creatorId: creatorId });
// // //     const projectIds = projects.map(p => p._id);
    
// // //     const transactions = await Transaction.find({
// // //       $or: [
// // //         { fromUserId: creatorId },
// // //         { toUserId: creatorId },
// // //         { projectId: { $in: projectIds } }
// // //       ]
// // //     })
// // //     .populate('fromUserId', 'name email')
// // //     .populate('toUserId', 'name email')
// // //     .populate('projectId', 'title')
// // //     .sort({ createdAt: -1 });
    
// // //     res.json({
// // //       success: true,
// // //       data: transactions
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get transactions error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Create new project
// // // // @route   POST /api/creator/projects
// // // // @access  Private (Creator only)
// // // router.post('/projects', protect, authorize('creator'), upload.fields([
// // //   { name: 'images', maxCount: 10 },
// // //   { name: 'documents', maxCount: 5 }
// // // ]), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
// // //     const {
// // //       title,
// // //       description,
// // //       category,
// // //       fundingGoal,
// // //       minFunding,
// // //       maxFunding
// // //     } = req.body;
    
// // //     // Validate required fields
// // //     if (!title || !description || !category || !fundingGoal) {
// // //       return res.status(400).json({ 
// // //         success: false,
// // //         message: 'Please provide all required fields' 
// // //       });
// // //     }
    
// // //     // Calculate dates for duration
// // //     const startDate = new Date();
    
// // //     // Create project
// // //     const project = new Project({
// // //       title,
// // //       description,
// // //       category,
// // //       fundingGoal: Number(fundingGoal),
// // //       minFunding: minFunding ? Number(minFunding) : Number(fundingGoal) * 0.5,
// // //       maxFunding: maxFunding ? Number(maxFunding) : Number(fundingGoal) * 2,
// // //       creatorId,
// // //       duration: {
// // //         startDate
// // //       },
// // //       media: {
// // //         images: req.files.images ? req.files.images.map(file => file.path) : [],
// // //         documents: req.files.documents ? req.files.documents.map(file => file.path) : []
// // //       },
// // //       status: 'pending'
// // //     });
    
// // //     await project.save();
    
// // //     // Create notifications for admin users
// // //     try {
// // //       const adminUsers = await User.find({ role: 'admin' });
      
// // //       if (adminUsers && adminUsers.length > 0) {
// // //         const notificationPromises = adminUsers.map(admin => ({
// // //           userId: admin._id,
// // //           type: 'project_approved',
// // //           title: 'New Project Submitted',
// // //           message: `New project "${project.title}" requires approval`,
// // //           data: { projectId: project._id },
// // //           priority: 'medium',
// // //           actionRequired: true,
// // //           actionUrl: `/admin/projects/${project._id}`
// // //         }));
        
// // //         await Notification.create(notificationPromises);
// // //       }
// // //     } catch (notificationError) {
// // //       console.error('Error creating notifications:', notificationError);
// // //     }
    
// // //     res.status(201).json({ 
// // //       success: true,
// // //       message: 'Project created successfully',
// // //       project 
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Project creation error:', error);
    
// // //     if (error.name === 'ValidationError') {
// // //       const messages = Object.values(error.errors).map(val => val.message);
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: 'Validation Error',
// // //         errors: messages
// // //       });
// // //     }
    
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error',
// // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator's projects
// // // // @route   GET /api/creator/projects
// // // // @access  Private (Creator only)
// // // router.get('/projects', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
// // //     const { status } = req.query;
    
// // //     const query = { creatorId: creatorId };
// // //     if (status) {
// // //       query.status = status;
// // //     }
    
// // //     const projects = await Project.find(query)
// // //       .populate('creatorId', 'name email')
// // //       .sort({ createdAt: -1 });
    
// // //     const projectIds = projects.map(p => p._id);
// // //     const investments = await Investment.find({ projectId: { $in: projectIds } });
    
// // //     const enhancedProjects = projects.map(project => {
// // //       const projectInvestments = investments.filter(i => i.projectId.toString() === project._id.toString());
// // //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      
// // //       return {
// // //         ...project.toObject(),
// // //         fundingProgress: project.fundingGoal > 0 ? 
// // //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// // //         totalInvested,
// // //         investorsCount: projectInvestments.length
// // //       };
// // //     });
    
// // //     res.json({
// // //       success: true,
// // //       projects: enhancedProjects
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get creator projects error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Request milestone release
// // // // @route   POST /api/creator/milestones/request
// // // // @access  Private (Creator only)
// // // router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
// // //     const { projectId, milestoneId, amount, description, proofDocuments } = req.body;
    
// // //     const milestoneRequest = new MilestoneRelease({
// // //       projectId,
// // //       milestoneId,
// // //       creatorId,
// // //       amount,
// // //       description,
// // //       proofDocuments,
// // //       status: 'pending'
// // //     });
    
// // //     await milestoneRequest.save();
    
// // //     // Create notifications for admin users
// // //     try {
// // //       const adminUsers = await User.find({ role: 'admin' });
      
// // //       if (adminUsers && adminUsers.length > 0) {
// // //         const notificationPromises = adminUsers.map(admin => ({
// // //           userId: admin._id,
// // //           type: 'milestone_requested',
// // //           title: 'Milestone Release Requested',
// // //           message: `Milestone release requested for project`,
// // //           data: { projectId, milestoneId, requestId: milestoneRequest._id },
// // //           priority: 'high',
// // //           actionRequired: true,
// // //           actionUrl: `/admin/milestones/${milestoneRequest._id}`
// // //         }));
        
// // //         await Notification.create(notificationPromises);
// // //       }
// // //     } catch (notificationError) {
// // //       console.error('Error creating notifications:', notificationError);
// // //     }
    
// // //     res.status(201).json({ 
// // //       success: true,
// // //       message: 'Milestone release request submitted',
// // //       request: milestoneRequest 
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Milestone request error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Calculate profit distribution
// // // // @route   GET /api/creator/profit/calculate/:projectId
// // // // @access  Private (Creator only)
// // // router.get('/profit/calculate/:projectId', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const { projectId } = req.params;
// // //     const { totalProfit } = req.query;
    
// // //     const project = await Project.findById(projectId);
// // //     if (!project) {
// // //       return res.status(404).json({ 
// // //         success: false,
// // //         message: 'Project not found' 
// // //       });
// // //     }
    
// // //     if (project.creatorId.toString() !== req.user._id.toString()) {
// // //       return res.status(403).json({ 
// // //         success: false,
// // //         message: 'Access denied' 
// // //       });
// // //     }
    
// // //     const investments = await Investment.find({ projectId: projectId, status: 'completed' });
// // //     const profit = parseFloat(totalProfit) || 0;
// // //     const distribution = profitLossCalculator.calculateProfitDistribution(project, profit, investments);
    
// // //     res.json({
// // //       success: true,
// // //       data: distribution
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Profit calculation error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @desc    Get creator's milestone requests
// // // // @route   GET /api/creator/milestones/requests
// // // // @access  Private (Creator only)
// // // router.get('/milestones/requests', protect, authorize('creator'), async (req, res) => {
// // //   try {
// // //     const creatorId = req.user._id;
    
// // //     const requests = await MilestoneRelease.find({ creatorId: creatorId })
// // //       .populate('projectId', 'title')
// // //       .sort({ createdAt: -1 });
    
// // //     res.json({
// // //       success: true,
// // //       requests
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get milestone requests error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // module.exports = router;





// // // routes/creator.js
// // const express = require('express');
// // const router = express.Router();
// // const Project = require('../models/Project');
// // const Investment = require('../models/Investment');
// // const User = require('../models/user');
// // const Wallet = require('../models/Wallet');
// // const Transaction = require('../models/Transaction');
// // const MilestoneRelease = require('../models/MilestoneRelease');
// // const ProfitDistribution = require('../models/ProfitDistribution');
// // const Notification = require('../models/Notification');
// // const { protect, authorize } = require('../middleware/auth');
// // const profitLossCalculator = require('../utils/profitLossCalculator');
// // const multer = require('multer');
// // const path = require('path');
// // const fs = require('fs');

// // // Ensure uploads directory exists
// // const uploadDir = path.join(__dirname, '../Uploads');
// // if (!fs.existsSync(uploadDir)) {
// //   fs.mkdirSync(uploadDir, { recursive: true });
// // }

// // // Multer configuration
// // const storage = multer.diskStorage({
// //   destination: (req, file, cb) => {
// //     cb(null, uploadDir);
// //   },
// //   filename: (req, file, cb) => {
// //     cb(null, `${Date.now()}-${file.originalname}`);
// //   }
// // });

// // const upload = multer({
// //   storage,
// //   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
// //   fileFilter: (req, file, cb) => {
// //     const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
// //     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
// //     const mimetype = filetypes.test(file.mimetype);
// //     if (extname && mimetype) {
// //       cb(null, true);
// //     } else {
// //       cb(new Error('Invalid file type. Only JPEG, PNG, PDF, DOC, DOCX allowed.'));
// //     }
// //   }
// // });

// // // @desc    Get creator dashboard
// // // @route   GET /api/creator/dashboard
// // // @access  Private (Creator only)
// // router.get('/dashboard', protect, authorize('creator'), async (req, res) => {
// //   try {
// //     const creatorId = req.user._id;
    
// //     const creator = await User.findById(creatorId).select('-password');
    
// //     let wallet = await Wallet.findOne({ userId: creatorId });
// //     if (!wallet) {
// //       wallet = new Wallet({
// //         userId: creatorId,
// //         balance: 0
// //       });
// //       await wallet.save();
// //     }
    
// //     const projects = await Project.find({ creatorId })
// //       .populate('creatorId', 'name email')
// //       .sort({ createdAt: -1 });
    
// //     const projectIds = projects.map(p => p._id);
// //     const investments = await Investment.find({ projectId: { $in: projectIds } })
// //       .populate('investorId', 'name email')
// //       .populate('projectId', 'title');
    
// //     const transactions = await Transaction.find({
// //       $or: [
// //         { fromUserId: creatorId },
// //         { toUserId: creatorId },
// //         { projectId: { $in: projectIds } }
// //       ]
// //     })
// //       .populate('fromUserId', 'name email')
// //       .populate('toUserId', 'name email')
// //       .populate('projectId', 'title')
// //       .sort({ createdAt: -1 })
// //       .limit(10);
    
// //     const stats = {
// //       totalProjects: projects.length,
// //       activeProjects: projects.filter(p => ['funding', 'active'].includes(p.status)).length,
// //       completedProjects: projects.filter(p => p.status === 'completed').length,
// //       failedProjects: projects.filter(p => p.status === 'failed').length,
// //       totalFundingGoal: projects.reduce((sum, p) => sum + p.fundingGoal, 0),
// //       totalRaised: projects.reduce((sum, p) => sum + p.currentFunding, 0),
// //       totalInvestors: new Set(investments.map(i => i.investorId._id.toString())).size,
// //       totalProfitGenerated: projects.reduce((sum, p) => sum + (p.financials?.profitGenerated || 0), 0),
// //       totalLossIncurred: projects.reduce((sum, p) => sum + (p.financials?.lossIncurred || 0), 0),
// //       averageSuccessRate: projects.length > 0 ? (projects.filter(p => p.status === 'completed').length / projects.length) * 100 : 0,
// //       walletBalance: wallet.balance
// //     };
    
// //     const milestoneRequests = await MilestoneRelease.find({ creatorId })
// //       .populate('projectId', 'title')
// //       .sort({ createdAt: -1 });
    
// //     const pendingMilestones = milestoneRequests.filter(mr => mr.status === 'pending');
    
// //     const unreadNotifications = await Notification.find({
// //       userId: creatorId,
// //       isRead: false
// //     }).sort({ createdAt: -1 });
    
// //     const projectDetails = projects.map(project => {
// //       const projectInvestments = investments.filter(i => i.projectId._id.toString() === project._id.toString());
// //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
// //       const projectMilestones = project.milestones || [];
// //       const completedMilestones = projectMilestones.filter(m => m.status === 'completed');
// //       const pendingMilestones = projectMilestones.filter(m => m.status === 'pending');
      
// //       return {
// //         id: project._id,
// //         title: project.title,
// //         description: project.description,
// //         category: project.category,
// //         fundingGoal: project.fundingGoal,
// //         currentFunding: project.currentFunding,
// //         minFunding: project.minFunding,
// //         maxFunding: project.maxFunding,
// //         status: project.status,
// //         progress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// //         investorsCount: projectInvestments.length,
// //         totalInvested,
// //         profitSharing: project.profitSharing,
// //         milestones: {
// //           total: projectMilestones.length,
// //           completed: completedMilestones.length,
// //           pending: pendingMilestones.length,
// //           nextMilestone: pendingMilestones[0] || null
// //         },
// //         financials: project.financials,
// //         riskAssessment: project.riskAssessment,
// //         duration: project.duration,
// //         createdAt: project.createdAt,
// //         updatedAt: project.updatedAt
// //       };
// //     });
    
// //     const profitDistributions = await ProfitDistribution.find({
// //       projectId: { $in: projectIds }
// //     }).populate('projectId', 'title');
    
// //     const profitPotential = projects
// //       .filter(p => p.status === 'active' || p.status === 'completed')
// //       .reduce((sum, p) => {
// //         const expectedProfit = p.currentFunding * 0.3; // Assume 30% average profit
// //         return sum + expectedProfit;
// //       }, 0);
    
// //     const totalReceived = transactions
// //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release')
// //       .reduce((sum, t) => sum + t.amount, 0);
      
// //     const pendingRelease = transactions
// //       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release' && t.status === 'pending')
// //       .reduce((sum, t) => sum + t.amount, 0);
      
// //     const totalFees = transactions
// //       .filter(t => t.fromUserId && t.fromUserId._id.toString() === creatorId.toString() && t.type === 'fee_payment')
// //       .reduce((sum, t) => sum + t.amount, 0);
    
// //     const dashboardData = {
// //       user: {
// //         id: creator._id,
// //         name: creator.name,
// //         email: creator.email,
// //         role: creator.role,
// //         profile: creator.profile,
// //         financial: creator.financial
// //       },
// //       wallet: {
// //         balance: wallet.balance,
// //         totalReceived,
// //         pendingRelease,
// //         totalFees
// //       },
// //       stats,
// //       projects: projectDetails,
// //       investments: investments.map(inv => ({
// //         id: inv._id,
// //         project: inv.projectId,
// //         investor: inv.investorId,
// //         amount: inv.amount,
// //         expectedReturn: inv.expectedReturn,
// //         actualReturn: inv.actualReturn,
// //         status: inv.status,
// //         profitReceived: inv.profitReceived,
// //         createdAt: inv.createdAt
// //       })),
// //       milestoneRequests: milestoneRequests.map(mr => ({
// //         id: mr._id,
// //         project: mr.projectId,
// //         milestoneId: mr.milestoneId,
// //         amount: mr.amount,
// //         description: mr.description,
// //         status: mr.status,
// //         createdAt: mr.createdAt
// //       })),
// //       pendingMilestones: pendingMilestones.length,
// //       recentTransactions: transactions, 
// //       unreadNotifications: unreadNotifications.length,
// //       profitDistributions,
// //       profitPotential,
// //       riskOverview: {
// //         lowRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'low').length,
// //         mediumRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'medium').length,
// //         highRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'high').length
// //       }
// //     };
    
// //     res.json({
// //       success: true,
// //       data: dashboardData
// //     });
    
// //   } catch (error) {
// //     console.error('Creator dashboard error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @desc    Get creator wallet balance
// // // @route   GET /api/creator/wallet/balance
// // // @access  Private (Creator only)
// // router.get('/wallet/balance', protect, authorize('creator'), async (req, res) => {
// //   try {
// //     const creatorId = req.user._id;
    
// //     let wallet = await Wallet.findOne({ userId: creatorId });
// //     if (!wallet) {
// //       wallet = new Wallet({
// //         userId: creatorId,
// //         balance: 0
// //       });
// //       await wallet.save();
// //     }
    
// //     res.json({
// //       success: true,
// //       data: {
// //         balance: wallet.balance,
// //         currency: wallet.currency || 'USD'
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Get wallet balance error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @desc    Get creator transactions
// // // @route   GET /api/creator/transactions
// // // @access  Private (Creator only)
// // router.get('/transactions', protect, authorize('creator'), async (req, res) => {
// //   try {
// //     const creatorId = req.user._id;
    
// //     const projects = await Project.find({ creatorId });
// //     const projectIds = projects.map(p => p._id);
    
// //     const transactions = await Transaction.find({
// //       $or: [
// //         { fromUserId: creatorId },
// //         { toUserId: creatorId },
// //         { projectId: { $in: projectIds } }
// //       ]
// //     })
// //       .populate('fromUserId', 'name email')
// //       .populate('toUserId', 'name email')
// //       .populate('projectId', 'title')
// //       .sort({ createdAt: -1 });
    
// //     res.json({
// //       success: true,
// //       data: transactions
// //     });
    
// //   } catch (error) {
// //     console.error('Get transactions error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @desc    Create new project
// // // @route   POST /api/creator/projects
// // // @access  Private (Creator only)
// // router.post(
// //   '/projects',
// //   protect,
// //   authorize('creator'),
// //   upload.fields([
// //     { name: 'images', maxCount: 10 },
// //     { name: 'documents', maxCount: 5 }
// //   ]),
// //   async (req, res) => {
// //     try {
// //       // Debug logs
// //       console.log('Request Body:', req.body);
// //       console.log('Request Files:', req.files);

// //       const creatorId = req.user._id;
// //       const {
// //         title,
// //         description,
// //         category,
// //         fundingGoal,
// //         minFunding,
// //         maxFunding
// //       } = req.body;

// //       // Validate required fields
// //       if (!title || !description || !category || !fundingGoal) {
// //         return res.status(400).json({ 
// //           success: false,
// //           message: 'Please provide all required fields: title, description, category, fundingGoal' 
// //         });
// //       }

// //       // Handle file uploads (optional)
// //       const images = req.files && req.files.images ? req.files.images.map(file => file.path) : [];
// //       const documents = req.files && req.files.documents ? req.files.documents.map(file => file.path) : [];

// //       // Create project
// //       const project = new Project({
// //         title,
// //         description,
// //         category,
// //         fundingGoal: Number(fundingGoal),
// //         minFunding: minFunding ? Number(minFunding) : Number(fundingGoal) * 0.5,
// //         maxFunding: maxFunding ? Number(maxFunding) : Number(fundingGoal) * 2,
// //         creatorId,
// //         duration: {
// //           startDate: new Date()
// //         },
// //         media: {
// //           images,
// //           documents
// //         },
// //         status: 'pending'
// //       });

// //       await project.save();

// //       // Create notifications for admin users
// //       try {
// //         const adminUsers = await User.find({ role: 'admin' });
// //         if (adminUsers && adminUsers.length > 0) {
// //           const notifications = adminUsers.map(admin => ({
// //             userId: admin._id,
// //             type: 'project_approved',
// //             title: 'New Project Submitted',
// //             message: `New project "${project.title}" requires approval`,
// //             data: { projectId: project._id },
// //             priority: 'medium',
// //             actionRequired: true,
// //             actionUrl: `/admin/projects/${project._id}`
// //           }));
// //           await Notification.create(notifications);
// //         }
// //       } catch (notificationError) {
// //         console.error('Error creating notifications:', notificationError);
// //       }

// //       res.status(201).json({ 
// //         success: true,
// //         message: 'Project created successfully',
// //         project 
// //       });

// //     } catch (error) {
// //       console.error('Project creation error:', error);
// //       if (error.name === 'ValidationError') {
// //         const messages = Object.values(error.errors).map(val => val.message);
// //         return res.status(400).json({
// //           success: false,
// //           message: 'Validation Error',
// //           errors: messages
// //         });
// //       }
// //       res.status(500).json({ 
// //         success: false,
// //         message: 'Server error',
// //         error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //       });
// //     }
// //   }
// // );

// // // @desc    Get creator's projects
// // // @route   GET /api/creator/projects
// // // @access  Private (Creator only)
// // router.get('/projects', protect, authorize('creator'), async (req, res) => {
// //   try {
// //     const creatorId = req.user._id;
// //     const { status } = req.query;
    
// //     const query = { creatorId };
// //     if (status) {
// //       query.status = status;
// //     }
    
// //     const projects = await Project.find(query)
// //       .populate('creatorId', 'name email')
// //       .sort({ createdAt: -1 });
    
// //     const projectIds = projects.map(p => p._id);
// //     const investments = await Investment.find({ projectId: { $in: projectIds } });
    
// //     const enhancedProjects = projects.map(project => {
// //       const projectInvestments = investments.filter(i => i.projectId.toString() === project._id.toString());
// //       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      
// //       return {
// //         ...project.toObject(),
// //         fundingProgress: project.fundingGoal > 0 ? 
// //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// //         totalInvested,
// //         investorsCount: projectInvestments.length
// //       };
// //     });
    
// //     res.json({
// //       success: true,
// //       projects: enhancedProjects
// //     });
    
// //   } catch (error) {
// //     console.error('Get creator projects error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @desc    Request milestone release
// // // @route   POST /api/creator/milestones/request
// // // @access  Private (Creator only)
// // router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
// //   try {
// //     const creatorId = req.user._id;
// //     const { projectId, milestoneId, amount, description, proofDocuments } = req.body;
    
// //     const milestoneRequest = new MilestoneRelease({
// //       projectId,
// //       milestoneId,
// //       creatorId,
// //       amount,
// //       description,
// //       proofDocuments,
// //       status: 'pending'
// //     });
    
// //     await milestoneRequest.save();
    
// //     // Create notifications for admin users
// //     try {
// //       const adminUsers = await User.find({ role: 'admin' });
// //       if (adminUsers && adminUsers.length > 0) {
// //         const notifications = adminUsers.map(admin => ({
// //           userId: admin._id,
// //           type: 'milestone_requested',
// //           title: 'Milestone Release Requested',
// //           message: `Milestone release requested for project`,
// //           data: { projectId, milestoneId, requestId: milestoneRequest._id },
// //           priority: 'high',
// //           actionRequired: true,
// //           actionUrl: `/admin/milestones/${milestoneRequest._id}`
// //         }));
// //         await Notification.create(notifications);
// //       }
// //     } catch (notificationError) {
// //       console.error('Error creating notifications:', notificationError);
// //     }
    
// //     res.status(201).json({ 
// //       success: true,
// //       message: 'Milestone release request submitted',
// //       request: milestoneRequest 
// //     });
    
// //   } catch (error) {
// //     console.error('Milestone request error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @desc    Calculate profit distribution
// // // @route   GET /api/creator/profit/calculate/:projectId
// // // @access  Private (Creator only)
// // router.get('/profit/calculate/:projectId', protect, authorize('creator'), async (req, res) => {
// //   try {
// //     const { projectId } = req.params;
// //     const { totalProfit } = req.query;
    
// //     const project = await Project.findById(projectId);
// //     if (!project) {
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'Project not found' 
// //       });
// //     }
    
// //     if (project.creatorId.toString() !== req.user._id.toString()) {
// //       return res.status(403).json({ 
// //         success: false,
// //         message: 'Access denied' 
// //       });
// //     }
    
// //     const investments = await Investment.find({ projectId, status: 'completed' });
// //     const profit = parseFloat(totalProfit) || 0;
// //     const distribution = profitLossCalculator.calculateProfitDistribution(project, profit, investments);
    
// //     res.json({
// //       success: true,
// //       data: distribution
// //     });
    
// //   } catch (error) {
// //     console.error('Profit calculation error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @desc    Get creator's milestone requests
// // // @route   GET /api/creator/milestones/requests
// // // @access  Private (Creator only)
// // router.get('/milestones/requests', protect, authorize('creator'), async (req, res) => {
// //   try {
// //     const creatorId = req.user._id;
    
// //     const requests = await MilestoneRelease.find({ creatorId })
// //       .populate('projectId', 'title')
// //       .sort({ createdAt: -1 });
    
// //     res.json({
// //       success: true,
// //       requests
// //     });
    
// //   } catch (error) {
// //     console.error('Get milestone requests error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // module.exports = router;


// const express = require('express');
// const router = express.Router();
// const Project = require('../models/Project');
// const Investment = require('../models/Investment');
// const User = require('../models/user');
// const Wallet = require('../models/Wallet');
// const Transaction = require('../models/Transaction');
// const MilestoneRelease = require('../models/MilestoneRelease');
// const ProfitDistribution = require('../models/ProfitDistribution');
// const Notification = require('../models/Notification');
// const { protect, authorize } = require('../middleware/auth');
// const profitLossCalculator = require('../utils/profitLossCalculator');
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');

// // Ensure uploads directory exists
// const uploadDir = path.join(__dirname, '../Uploads');
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

// // Multer configuration
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, uploadDir);
//   },
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   }
// });

// const upload = multer({
//   storage,
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       cb(null, true);
//     } else {
//       cb(new Error('Invalid file type. Only JPEG, PNG, PDF, DOC, DOCX allowed.'));
//     }
//   }
// });

// // @desc    Get creator dashboard
// // @route   GET /api/creator/dashboard
// // @access  Private (Creator only)
// router.get('/dashboard', protect, authorize('creator'), async (req, res) => {
//   try {
//     const creatorId = req.user._id;
    
//     const creator = await User.findById(creatorId).select('-password');
    
//     let wallet = await Wallet.findOne({ userId: creatorId });
//     if (!wallet) {
//       wallet = new Wallet({
//         userId: creatorId,
//         balance: 0
//       });
//       await wallet.save();
//     }
    
//     const projects = await Project.find({ creatorId })
//       .populate('creatorId', 'name email')
//       .sort({ createdAt: -1 });
    
//     const projectIds = projects.map(p => p._id);
//     const investments = await Investment.find({ projectId: { $in: projectIds } })
//       .populate('investorId', 'name email')
//       .populate('projectId', 'title');
    
//     const transactions = await Transaction.find({
//       $or: [
//         { fromUserId: creatorId },
//         { toUserId: creatorId },
//         { projectId: { $in: projectIds } }
//       ]
//     })
//       .populate('fromUserId', 'name email')
//       .populate('toUserId', 'name email')
//       .populate('projectId', 'title')
//       .sort({ createdAt: -1 })
//       .limit(10);
    
//     const stats = {
//       totalProjects: projects.length,
//       activeProjects: projects.filter(p => ['funding', 'active'].includes(p.status)).length,
//       completedProjects: projects.filter(p => p.status === 'completed').length,
//       failedProjects: projects.filter(p => p.status === 'failed').length,
//       totalFundingGoal: projects.reduce((sum, p) => sum + p.fundingGoal, 0),
//       totalRaised: projects.reduce((sum, p) => sum + p.currentFunding, 0),
//       totalInvestors: new Set(investments.map(i => i.investorId._id.toString())).size,
//       totalProfitGenerated: projects.reduce((sum, p) => sum + (p.financials?.profitGenerated || 0), 0),
//       totalLossIncurred: projects.reduce((sum, p) => sum + (p.financials?.lossIncurred || 0), 0),
//       averageSuccessRate: projects.length > 0 ? (projects.filter(p => p.status === 'completed').length / projects.length) * 100 : 0,
//       walletBalance: wallet.balance
//     };
    
//     const milestoneRequests = await MilestoneRelease.find({ creatorId })
//       .populate('projectId', 'title')
//       .sort({ createdAt: -1 });
    
//     const pendingMilestones = milestoneRequests.filter(mr => mr.status === 'pending');
    
//     const unreadNotifications = await Notification.find({
//       userId: creatorId,
//       isRead: false
//     }).sort({ createdAt: -1 });
    
//     const projectDetails = projects.map(project => {
//       const projectInvestments = investments.filter(i => i.projectId._id.toString() === project._id.toString());
//       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
//       const projectMilestones = project.milestones || [];
//       const completedMilestones = projectMilestones.filter(m => m.status === 'approved' || m.status === 'released');
//       const pendingMilestones = projectMilestones.filter(m => m.status === 'pending');
      
//       return {
//         id: project._id,
//         title: project.title,
//         description: project.description,
//         category: project.category,
//         fundingGoal: project.fundingGoal,
//         currentFunding: project.currentFunding,
//         minFunding: project.minFunding,
//         maxFunding: project.maxFunding,
//         status: project.status,
//         progress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
//         investorsCount: projectInvestments.length,
//         totalInvested,
//         profitSharing: project.profitSharing,
//         milestones: {
//           total: projectMilestones.length,
//           completed: completedMilestones.length,
//           pending: pendingMilestones.length,
//           nextMilestone: pendingMilestones[0] || null
//         },
//         financials: project.financials,
//         riskAssessment: project.riskAssessment,
//         duration: project.duration,
//         createdAt: project.createdAt,
//         updatedAt: project.updatedAt
//       };
//     });
    
//     const profitDistributions = await ProfitDistribution.find({
//       projectId: { $in: projectIds }
//     }).populate('projectId', 'title');
    
//     const profitPotential = projects
//       .filter(p => p.status === 'active' || p.status === 'completed')
//       .reduce((sum, p) => {
//         const expectedProfit = p.currentFunding * 0.3; 
//         return sum + expectedProfit;
//       }, 0);
    
//     const totalReceived = transactions
//       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release')
//       .reduce((sum, t) => sum + t.amount, 0);
      
//     const pendingRelease = transactions
//       .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release' && t.status === 'pending')
//       .reduce((sum, t) => sum + t.amount, 0);
      
//     const totalFees = transactions
//       .filter(t => t.fromUserId && t.fromUserId._id.toString() === creatorId.toString() && t.type === 'fee_payment')
//       .reduce((sum, t) => sum + t.amount, 0);
    
//     const dashboardData = {
//       user: {
//         id: creator._id,
//         name: creator.name,
//         email: creator.email,
//         role: creator.role,
//         profile: creator.profile,
//         financial: creator.financial
//       },
//       wallet: {
//         balance: wallet.balance,
//         totalReceived,
//         pendingRelease,
//         totalFees
//       },
//       stats,
//       projects: projectDetails,
//       investments: investments.map(inv => ({
//         id: inv._id,
//         project: inv.projectId,
//         investor: inv.investorId,
//         amount: inv.amount,
//         expectedReturn: inv.expectedReturn,
//         actualReturn: inv.actualReturn,
//         status: inv.status,
//         profitReceived: inv.profitReceived,
//         createdAt: inv.createdAt
//       })),
//       milestoneRequests: milestoneRequests.map(mr => ({
//         id: mr._id,
//         project: mr.projectId,
//         milestoneId: mr.milestoneId,
//         amount: mr.amount,
//         description: mr.description,
//         status: mr.status,
//         createdAt: mr.createdAt
//       })),
//       pendingMilestones: pendingMilestones.length,
//       recentTransactions: transactions, 
//       unreadNotifications: unreadNotifications.length,
//       profitDistributions,
//       profitPotential,
//       riskOverview: {
//         lowRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'low').length,
//         mediumRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'medium').length,
//         highRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'high').length
//       }
//     };
    
//     res.json({
//       success: true,
//       data: dashboardData
//     });
    
//   } catch (error) {
//     console.error('Creator dashboard error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Create new project
// // @route   POST /api/creator/projects
// // @access  Private (Creator only)
// router.post(
//   '/projects',
//   protect,
//   authorize('creator'),
//   upload.fields([
//     { name: 'images', maxCount: 10 },
//     { name: 'documents', maxCount: 5 }
//   ]),
//   async (req, res) => {
//     try {
//       console.log('Request Body:', req.body);
//       console.log('Request Files:', req.files);

//       const creatorId = req.user._id;
//       const {
//         title,
//         description,
//         category,
//         fundingGoal,
//         minFunding,
//         maxFunding
//       } = req.body;

//       // Validate required fields
//       if (!title || !description || !category || !fundingGoal) {
//         return res.status(400).json({ 
//           success: false,
//           message: 'Please provide all required fields: title, description, category, fundingGoal' 
//         });
//       }

//       const numFundingGoal = Number(fundingGoal);
//       if (isNaN(numFundingGoal) || numFundingGoal < 300) {
//          return res.status(400).json({
//             success: false,
//             message: 'Funding goal must be at least $300 to support 3 milestones of $100 each.'
//          });
//       }

//       // Handle file uploads (optional)
//       const images = req.files && req.files.images ? req.files.images.map(file => file.path) : [];
//       const documents = req.files && req.files.documents ? req.files.documents.map(file => file.path) : [];

//       // LOGIC UPDATE: Automatically create 3 milestones equal to TotalFunding / 3
//       const milestoneAmount = numFundingGoal / 3;
//       const autoMilestones = [
//         {
//           title: 'Milestone 1: Initial Development',
//           description: 'Project initialization and core features setup.',
//           amount: milestoneAmount,
//           status: 'pending',
//           estimatedCompletion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
//         },
//         {
//           title: 'Milestone 2: Beta Release',
//           description: 'Core features complete and beta testing phase.',
//           amount: milestoneAmount,
//           status: 'pending',
//           estimatedCompletion: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) // 60 days
//         },
//         {
//           title: 'Milestone 3: Final Delivery',
//           description: 'Bug fixes, final polish, and full product launch.',
//           amount: milestoneAmount,
//           status: 'pending',
//           estimatedCompletion: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days
//         }
//       ];

//       // Create project
//       const project = new Project({
//         title,
//         description,
//         category,
//         fundingGoal: numFundingGoal,
//         minFunding: minFunding ? Number(minFunding) : numFundingGoal * 0.5,
//         maxFunding: maxFunding ? Number(maxFunding) : numFundingGoal * 2,
//         creatorId,
//         duration: {
//           startDate: new Date()
//         },
//         media: {
//           images,
//           documents
//         },
//         milestones: autoMilestones, // INJECTING 3 MILESTONES
//         status: 'pending'
//       });

//       await project.save();

//       // Create notifications for admin users
//       try {
//         const adminUsers = await User.find({ role: 'admin' });
//         if (adminUsers && adminUsers.length > 0) {
//           const notifications = adminUsers.map(admin => ({
//             userId: admin._id,
//             type: 'project_approved',
//             title: 'New Project Submitted',
//             message: `New project "${project.title}" requires approval`,
//             data: { projectId: project._id },
//             priority: 'medium',
//             actionRequired: true,
//             actionUrl: `/admin/projects/${project._id}`
//           }));
//           await Notification.create(notifications);
//         }
//       } catch (notificationError) {
//         console.error('Error creating notifications:', notificationError);
//       }

//       res.status(201).json({ 
//         success: true,
//         message: 'Project created successfully with 3 milestones',
//         project 
//       });

//     } catch (error) {
//       console.error('Project creation error:', error);
//       if (error.name === 'ValidationError') {
//         const messages = Object.values(error.errors).map(val => val.message);
//         return res.status(400).json({
//           success: false,
//           message: 'Validation Error',
//           errors: messages
//         });
//       }
//       res.status(500).json({ 
//         success: false,
//         message: 'Server error',
//         error: process.env.NODE_ENV === 'development' ? error.message : undefined
//       });
//     }
//   }
// );

// // @desc    Get creator's projects
// // @route   GET /api/creator/projects
// // @access  Private (Creator only)
// router.get('/projects', protect, authorize('creator'), async (req, res) => {
//   try {
//     const creatorId = req.user._id;
//     const { status } = req.query;
    
//     const query = { creatorId };
//     if (status) {
//       query.status = status;
//     }
    
//     const projects = await Project.find(query)
//       .populate('creatorId', 'name email')
//       .sort({ createdAt: -1 });
    
//     const projectIds = projects.map(p => p._id);
//     const investments = await Investment.find({ projectId: { $in: projectIds } });
    
//     const enhancedProjects = projects.map(project => {
//       const projectInvestments = investments.filter(i => i.projectId.toString() === project._id.toString());
//       const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      
//       return {
//         ...project.toObject(),
//         fundingProgress: project.fundingGoal > 0 ? 
//           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
//         totalInvested,
//         investorsCount: projectInvestments.length
//       };
//     });
    
//     res.json({
//       success: true,
//       projects: enhancedProjects
//     });
    
//   } catch (error) {
//     console.error('Get creator projects error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Request milestone release
// // @route   POST /api/creator/milestones/request
// // @access  Private (Creator only)
// router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
//   try {
//     const creatorId = req.user._id;
//     const { projectId, milestoneIndex, description, proofDocuments } = req.body; // Using index instead of ID for auto-generated
    
//     const project = await Project.findById(projectId);
//     if (!project) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Project not found' 
//       });
//     }
    
//     if (project.creatorId.toString() !== creatorId.toString()) {
//       return res.status(403).json({ 
//         success: false,
//         message: 'Access denied' 
//       });
//     }
    
//     const milestone = project.milestones[milestoneIndex];
//     if (!milestone) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Milestone not found' 
//       });
//     }
    
//     if (milestone.status !== 'pending') {
//       return res.status(400).json({ 
//         success: false,
//         message: 'Milestone is not pending' 
//       });
//     }
    
//     // Check if there's already a pending request
//     const existingRequest = await MilestoneRelease.findOne({
//       projectId,
//       milestoneId: milestone._id || `index_${milestoneIndex}`, // Handle ID or Index
//       status: 'pending'
//     });
    
//     if (existingRequest) {
//       return res.status(400).json({ 
//         success: false,
//         message: 'Milestone release request already pending' 
//       });
//     }
    
//     const milestoneRequest = new MilestoneRelease({
//       projectId,
//       milestoneId: milestone._id || `ms_${Date.now()}`,
//       creatorId,
//       amount: milestone.amount,
//       description,
//       proofDocuments,
//       status: 'pending'
//     });
    
//     await milestoneRequest.save();
    
//     // Notify Admins
//     try {
//       const adminUsers = await User.find({ role: 'admin' });
//       if (adminUsers && adminUsers.length > 0) {
//         const notifications = adminUsers.map(admin => ({
//           userId: admin._id,
//           type: 'milestone_requested',
//           title: 'Milestone Release Requested',
//           message: `Milestone release requested for project`,
//           data: { projectId, requestId: milestoneRequest._id },
//           priority: 'high',
//           actionRequired: true,
//           actionUrl: `/admin/milestones/${milestoneRequest._id}`
//         }));
//         await Notification.create(notifications);
//       }
//     } catch (err) { console.error(err); }
    
//     res.status(201).json({ 
//       success: true,
//       message: 'Milestone release request submitted',
//       request: milestoneRequest 
//     });
    
//   } catch (error) {
//     console.error('Milestone request error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Calculate profit distribution
// // @route   GET /api/creator/profit/calculate/:projectId
// // @access  Private (Creator only)
// router.get('/profit/calculate/:projectId', protect, authorize('creator'), async (req, res) => {
//   try {
//     const { projectId } = req.params;
//     const { totalProfit } = req.query;
    
//     const project = await Project.findById(projectId);
//     if (!project) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Project not found' 
//       });
//     }
    
//     if (project.creatorId.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ 
//         success: false,
//         message: 'Access denied' 
//       });
//     }
    
//     const investments = await Investment.find({ projectId, status: 'completed' });
//     const profit = parseFloat(totalProfit) || 0;
//     const distribution = profitLossCalculator.calculateProfitDistribution(project, profit, investments);
    
//     res.json({
//       success: true,
//       data: distribution
//     });
    
//   } catch (error) {
//     console.error('Profit calculation error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Get creator's milestone requests
// // @route   GET /api/creator/milestones/requests
// // @access  Private (Creator only)
// router.get('/milestones/requests', protect, authorize('creator'), async (req, res) => {
//   try {
//     const creatorId = req.user._id;
    
//     const requests = await MilestoneRelease.find({ creatorId })
//       .populate('projectId', 'title')
//       .sort({ createdAt: -1 });
    
//     res.json({
//       success: true,
//       requests
//     });
    
//   } catch (error) {
//     console.error('Get milestone requests error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// module.exports = router;



const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Investment = require('../models/Investment');
const User = require('../models/user');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const MilestoneRelease = require('../models/MilestoneRelease');
const ProfitDistribution = require('../models/ProfitDistribution');
const Notification = require('../models/Notification');
const { protect, authorize } = require('../middleware/auth');
const profitLossCalculator = require('../utils/profitLossCalculator');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../Uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize:5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, PDF, DOC, DOCX allowed.'));
    }
  }
});

// @desc    Get creator dashboard
// @route   GET /api/creator/dashboard
// @access  Private (Creator only)
router.get('/dashboard', protect, authorize('creator'), async (req, res) => {
  try {
    const creatorId = req.user._id;
    
    const creator = await User.findById(creatorId).select('-password');
    
    let wallet = await Wallet.findOne({ userId: creatorId });
    if (!wallet) {
      wallet = new Wallet({
        userId: creatorId,
        balance: 0
      });
      await wallet.save();
    }
    
    const projects = await Project.find({ creatorId })
      .populate('creatorId', 'name email')
      .sort({ createdAt: -1 });
    
    const projectIds = projects.map(p => p._id);
    const investments = await Investment.find({ projectId: { $in: projectIds } })
      .populate('investorId', 'name email')
      .populate('projectId', 'title');
    
    const transactions = await Transaction.find({
      $or: [
        { fromUserId: creatorId },
        { toUserId: creatorId },
        { projectId: { $in: projectIds } }
      ]
    })
      .populate('fromUserId', 'name email')
      .populate('toUserId', 'name email')
      .populate('projectId', 'title')
      .sort({ createdAt: -1 })
      .limit(10);
    
    const stats = {
      totalProjects: projects.length,
      activeProjects: projects.filter(p => ['funding', 'active'].includes(p.status)).length,
      completedProjects: projects.filter(p => p.status === 'completed').length,
      failedProjects: projects.filter(p => p.status === 'failed').length,
      totalFundingGoal: projects.reduce((sum, p) => sum + p.fundingGoal, 0),
      totalRaised: projects.reduce((sum, p) => sum + p.currentFunding, 0),
      totalInvestors: new Set(investments.map(i => i.investorId._id.toString())).size,
      totalProfitGenerated: projects.reduce((sum, p) => sum + (p.financials?.profitGenerated || 0), 0),
      totalLossIncurred: projects.reduce((sum, p) => sum + (p.financials?.lossIncurred || 0), 0),
      averageSuccessRate: projects.length > 0 ? (projects.filter(p => p.status === 'completed').length / projects.length) * 100 : 0,
      walletBalance: wallet.balance
    };
    
    const milestoneRequests = await MilestoneRelease.find({ creatorId })
      .populate('projectId', 'title')
      .sort({ createdAt: -1 });
    
    const pendingMilestones = milestoneRequests.filter(mr => mr.status === 'pending');
    
    const unreadNotifications = await Notification.find({
      userId: creatorId,
      isRead: false
    }).sort({ createdAt: -1 });
    
    const projectDetails = projects.map(project => {
      const projectInvestments = investments.filter(i => i.projectId._id.toString() === project._id.toString());
      const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      const projectMilestones = project.milestones || [];
      const completedMilestones = projectMilestones.filter(m => m.status === 'approved' || m.status === 'released');
      const pendingMilestones = projectMilestones.filter(m => m.status === 'pending');
      
      return {
        id: project._id,
        title: project.title,
        description: project.description,
        category: project.category,
        fundingGoal: project.fundingGoal,
        currentFunding: project.currentFunding,
        minFunding: project.minFunding,
        maxFunding: project.maxFunding,
        status: project.status,
        progress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
        investorsCount: projectInvestments.length,
        totalInvested,
        profitSharing: project.profitSharing,
        milestones: {
          total: projectMilestones.length,
          completed: completedMilestones.length,
          pending: pendingMilestones.length,
          nextMilestone: pendingMilestones[0] || null
        },
        financials: project.financials,
        riskAssessment: project.riskAssessment,
        duration: project.duration,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt
      };
    });
    
    const profitDistributions = await ProfitDistribution.find({
      projectId: { $in: projectIds }
    }).populate('projectId', 'title');
    
    const profitPotential = projects
      .filter(p => p.status === 'active' || p.status === 'completed')
      .reduce((sum, p) => {
        const expectedProfit = p.currentFunding * 0.3; 
        return sum + expectedProfit;
      }, 0);
    
    const totalReceived = transactions
      .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const pendingRelease = transactions
      .filter(t => t.toUserId && t.toUserId._id.toString() === creatorId.toString() && t.type === 'milestone_release' && t.status === 'pending')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const totalFees = transactions
      .filter(t => t.fromUserId && t.fromUserId._id.toString() === creatorId.toString() && t.type === 'fee_payment')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const dashboardData = {
      user: {
        id: creator._id,
        name: creator.name,
        email: creator.email,
        role: creator.role,
        profile: creator.profile,
        financial: creator.financial
      },
      wallet: {
        balance: wallet.balance,
        totalReceived,
        pendingRelease,
        totalFees
      },
      stats,
      projects: projectDetails,
      investments: investments.map(inv => ({
        id: inv._id,
        project: inv.projectId,
        investor: inv.investorId,
        amount: inv.amount,
        expectedReturn: inv.expectedReturn,
        actualReturn: inv.actualReturn,
        status: inv.status,
        profitReceived: inv.profitReceived,
        createdAt: inv.createdAt
      })),
      milestoneRequests: milestoneRequests.map(mr => ({
        id: mr._id,
        project: mr.projectId,
        milestoneId: mr.milestoneId,
        amount: mr.amount,
        description: mr.description,
        status: mr.status,
        createdAt: mr.createdAt
      })),
      pendingMilestones: pendingMilestones.length,
      recentTransactions: transactions, 
      unreadNotifications: unreadNotifications.length,
      profitDistributions,
      profitPotential,
      riskOverview: {
        lowRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'low').length,
        mediumRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'medium').length,
        highRiskProjects: projects.filter(p => p.riskAssessment?.riskLevel === 'high').length
      }
    };
    
    res.json({
      success: true,
      data: dashboardData
    });
    
  } catch (error) {
    console.error('Creator dashboard error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Create new project
// @route   POST /api/creator/projects
// @access  Private (Creator only)
router.post(
  '/projects',
  protect,
  authorize('creator'),
  upload.fields([
    { name: 'images', maxCount: 10 },
    { name: 'documents', maxCount: 5 }
  ]),
  async (req, res) => {
    try {
      console.log('Request Body:', req.body);
      console.log('Request Files:', req.files);

      const creatorId = req.user._id;
      const {
        title,
        description,
        category,
        fundingGoal,
        minFunding,
        maxFunding
      } = req.body;

      // Validate required fields
      if (!title || !description || !category || !fundingGoal) {
        return res.status(400).json({ 
          success: false,
          message: 'Please provide all required fields: title, description, category, fundingGoal' 
        });
      }

      const numFundingGoal = Number(fundingGoal);
      if (isNaN(numFundingGoal) || numFundingGoal < 300) {
         return res.status(400).json({
            success: false,
            message: 'Funding goal must be at least $300 to support 3 milestones of $100 each.'
         });
      }

      // Handle file uploads (optional)
      const images = req.files && req.files.images ? req.files.images.map(file => file.path) : [];
      const documents = req.files && req.files.documents ? req.files.documents.map(file => file.path) : [];

      // LOGIC UPDATE: Automatically create 3 milestones equal to TotalFunding / 3
      const milestoneAmount = numFundingGoal / 3;
      const autoMilestones = [
        {
          title: 'Milestone 1: Initial Development',
          description: 'Project initialization and core features setup.',
          amount: milestoneAmount,
          status: 'pending',
          estimatedCompletion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
        },
        {
          title: 'Milestone 2: Beta Release',
          description: 'Core features complete and beta testing phase.',
          amount: milestoneAmount,
          status: 'pending',
          estimatedCompletion: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) // 60 days
        },
        {
          title: 'Milestone 3: Final Delivery',
          description: 'Bug fixes, final polish, and full product launch.',
          amount: milestoneAmount,
          status: 'pending',
          estimatedCompletion: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days
        }
      ];

      // Create project
      const project = new Project({
        title,
        description,
        category,
        fundingGoal: numFundingGoal,
        minFunding: minFunding ? Number(minFunding) : numFundingGoal * 0.5,
        maxFunding: maxFunding ? Number(maxFunding) : numFundingGoal * 2,
        creatorId,
        duration: {
          startDate: new Date()
        },
        media: {
          images,
          documents
        },
        milestones: autoMilestones, // INJECTING 3 MILESTONES
        status: 'pending'
      });

      await project.save();

      // Create notifications for admin users
      try {
        const adminUsers = await User.find({ role: 'admin' });
        if (adminUsers && adminUsers.length > 0) {
          const notifications = adminUsers.map(admin => ({
            userId: admin._id,
            type: 'project_approved',
            title: 'New Project Submitted',
            message: `New project "${project.title}" requires approval`,
            data: { projectId: project._id },
            priority: 'medium',
            actionRequired: true,
            actionUrl: `/admin/projects/${project._id}`
          }));
          await Notification.create(notifications);
        }
      } catch (notificationError) {
        console.error('Error creating notifications:', notificationError);
      }

      res.status(201).json({ 
        success: true,
        message: 'Project created successfully with 3 milestones',
        project 
      });

    } catch (error) {
      console.error('Project creation error:', error);
      if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(val => val.message);
        return res.status(400).json({
          success: false,
          message: 'Validation Error',
          errors: messages
        });
      }
      res.status(500).json({ 
        success: false,
        message: 'Server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
);

// @desc    Get creator's projects
// @route   GET /api/creator/projects
// @access  Private (Creator only)
router.get('/projects', protect, authorize('creator'), async (req, res) => {
  try {
    const creatorId = req.user._id;
    const { status } = req.query;
    
    const query = { creatorId };
    if (status) {
      query.status = status;
    }
    
    const projects = await Project.find(query)
      .populate('creatorId', 'name email')
      .sort({ createdAt: -1 });
    
    const projectIds = projects.map(p => p._id);
    const investments = await Investment.find({ projectId: { $in: projectIds } });
    
    const enhancedProjects = projects.map(project => {
      const projectInvestments = investments.filter(i => i.projectId.toString() === project._id.toString());
      const totalInvested = projectInvestments.reduce((sum, i) => sum + i.amount, 0);
      
      return {
        ...project.toObject(),
        fundingProgress: project.fundingGoal > 0 ? 
          Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
        totalInvested,
        investorsCount: projectInvestments.length
      };
    });
    
    res.json({
      success: true,
      projects: enhancedProjects
    });
    
  } catch (error) {
    console.error('Get creator projects error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// // @desc    Request milestone release (CORRECTED)
// // @route   POST /api/creator/milestones/request
// // @access  Private (Creator only)
// router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
//   try {
//     const creatorId = req.user._id;
//     const { projectId, milestoneIndex, description, proofDocuments } = req.body; 
    
//     const project = await Project.findById(projectId);
//     if (!project) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Project not found' 
//       });
//     }
    
//     if (project.creatorId.toString() !== creatorId.toString()) {
//       return res.status(403).json({ 
//         success: false,
//         message: 'Access denied' 
//       });
//     }
    
//     // Access milestone by index (0, 1, or 2) for auto-generated milestones
//     const milestone = project.milestones[milestoneIndex];
//     if (!milestone) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Milestone not found' 
//       });
//     }
    
//     if (milestone.status !== 'pending') {
//       return res.status(400).json({ 
//         success: false,
//         message: 'Milestone is not pending' 
//       });
//     }
    
//     // Check if there's already a pending request
//     // We check using the milestone index to identify the specific milestone
//     const existingRequest = await MilestoneRelease.findOne({
//       projectId,
//       milestoneId: milestone._id || `index_${milestoneIndex}`,
//       status: 'pending'
//     });
    
//     if (existingRequest) {
//       return res.status(400).json({ 
//         success: false,
//         message: 'Milestone release request already pending' 
//       });
//     }
    
//     const milestoneRequest = new MilestoneRelease({
//       projectId,
//       milestoneId: milestone._id || `ms_${Date.now()}`,
//       creatorId,
//       amount: milestone.amount,
//       description,
//       proofDocuments,
//       status: 'pending'
//     });
    
//     await milestoneRequest.save();
    
//     // Notify Admins
//     try {
//       const adminUsers = await User.find({ role: 'admin' });
//       if (adminUsers && adminUsers.length > 0) {
//         const notifications = adminUsers.map(admin => ({
//           userId: admin._id,
//           type: 'milestone_requested',
//           title: 'Milestone Release Requested',
//           message: `Milestone release requested for project`,
//           data: { projectId, requestId: milestoneRequest._id },
//           priority: 'high',
//           actionRequired: true,
//           actionUrl: `/admin/milestones/${milestoneRequest._id}`
//         }));
//         await Notification.create(notifications);
//       }
//     } catch (err) { console.error(err); }
    
//     res.status(201).json({ 
//       success: true,
//       message: 'Milestone release request submitted',
//       request: milestoneRequest 
//     });
    
//   } catch (error) {
//     console.error('Milestone request error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });
// @desc    Request milestone release
// @route   POST /api/creator/milestones/request
// @access  Private (Creator only)
router.post('/milestones/request', protect, authorize('creator'), async (req, res) => {
  try {
    const creatorId = req.user._id;
    const { projectId, milestoneIndex, description, proofDocuments } = req.body; 
    
    // DEBUG LOG
    console.log('🟢 Backend Milestone Request');
    console.log('🟢 Received Project ID:', projectId);
    console.log('🟢 User ID:', creatorId);
    
    if (!projectId) {
        return res.status(400).json({ 
            success: false, 
            message: 'Project ID is missing from request' 
        });
    }

    const project = await Project.findById(projectId);
    if (!project) {
        console.log('🟢 ERROR: Project not found in DB for ID:', projectId);
        return res.status(404).json({ 
            success: false, 
            message: 'Project not found' 
        });
    }
    
    if (project.creatorId.toString() !== creatorId.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }
    
    // Access milestone by index
    const milestone = project.milestones[milestoneIndex];
    if (!milestone) {
      return res.status(404).json({ 
        success: false, 
        message: `Milestone at index ${milestoneIndex} not found` 
      });
    }
    
    if (milestone.status !== 'pending') {
      return res.status(400).json({ 
        success: false, 
        message: 'Milestone is not pending' 
      });
    }
    
    // Check if there's already a pending request
    const existingRequest = await MilestoneRelease.findOne({
      projectId,
      milestoneId: milestone._id || `index_${milestoneIndex}`,
      status: 'pending'
    });
    
    if (existingRequest) {
      return res.status(400).json({ 
        success: false, 
        message: 'Milestone release request already pending' 
      });
    }
    
    const milestoneRequest = new MilestoneRelease({
      projectId,
      milestoneId: milestone._id || `ms_${Date.now()}`,
      creatorId,
      amount: milestone.amount,
      description,
      proofDocuments,
      status: 'pending'
    });
    
    await milestoneRequest.save();
    
    console.log('🟢 Milestone Request Saved Successfully');
    
    // Notify Admins
    try {
      const adminUsers = await User.find({ role: 'admin' });
      if (adminUsers && adminUsers.length > 0) {
        const notifications = adminUsers.map(admin => ({
          userId: admin._id,
          type: 'milestone_requested',
          title: 'Milestone Release Requested',
          message: `Milestone release requested for project`,
          data: { projectId, requestId: milestoneRequest._id },
          priority: 'high',
          actionRequired: true,
          actionUrl: `/admin/milestones/${milestoneRequest._id}`
        }));
        await Notification.create(notifications);
      }
    } catch (err) { console.error(err); }
    
    res.status(201).json({ 
      success: true,
      message: 'Milestone release request submitted',
      request: milestoneRequest 
    });
    
  } catch (error) {
    console.error('🔴 Backend Error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Get creator's milestone requests
// @route   GET /api/creator/milestones/requests
// @access  Private (Creator only)
router.get('/milestones/requests', protect, authorize('creator'), async (req, res) => {
  try {
    const creatorId = req.user._id;
    
    const requests = await MilestoneRelease.find({ creatorId })
      .populate('projectId', 'title')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      requests
    });
    
  } catch (error) {
    console.error('Get milestone requests error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

module.exports = router;