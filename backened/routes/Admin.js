



// // // // // // // // // // // // const express = require('express');
// // // // // // // // // // // // const router = express.Router();
// // // // // // // // // // // // const { protect, authorize } = require('../middleware/auth'); // Use the correct middleware
// // // // // // // // // // // // const User = require('../models/user');
// // // // // // // // // // // // const Project = require('../models/Project');
// // // // // // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // // // // // const PlatformFee = require('../models/PlatformFee');
// // // // // // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // // // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // // // // // // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // // // // // // // // const Notification = require('../models/Notification');

// // // // // // // // // // // // // @route   GET /api/admin/dashboard
// // // // // // // // // // // // // @desc    Get admin dashboard
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // // // // //     // Basic statistics
// // // // // // // // // // // //     const totalUsers = await User.countDocuments();
// // // // // // // // // // // //     const totalProjects = await Project.countDocuments();
// // // // // // // // // // // //     const totalInvestments = await Investment.countDocuments();
// // // // // // // // // // // //     const totalTransactions = await Transaction.countDocuments();
// // // // // // // // // // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // // // // // // // // // //     // Role-based user counts
// // // // // // // // // // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // // // // // // // // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // // // // // // // // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // // // // // // // // // //     // Project status counts
// // // // // // // // // // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // // // // // // // // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // // // // // // // // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // // // // // // // // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // // // // // // // // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
    
// // // // // // // // // // // //     // Investment statistics
// // // // // // // // // // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // // // // // // // // // //     ]);
    
// // // // // // // // // // // //     const totalProfitGenerated = await Investment.aggregate([
// // // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // // // // // // // // // //     ]);
    
// // // // // // // // // // // //     const totalLossIncurred = await Investment.aggregate([
// // // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // // // // // // // // // //     ]);
    
// // // // // // // // // // // //     // Platform fees
// // // // // // // // // // // //     const platformFees = await PlatformFee.find();
// // // // // // // // // // // //     const totalPlatformFees = await Transaction.aggregate([
// // // // // // // // // // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // // // // // // // // // //     ]);
    
// // // // // // // // // // // //     // Recent activities
// // // // // // // // // // // //     const recentUsers = await User.find()
// // // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // // //       .limit(5)
// // // // // // // // // // // //       .select('name email role createdAt');
    
// // // // // // // // // // // //     const recentProjects = await Project.find()
// // // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // // //       .limit(5)
// // // // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // // // // // // // // // //     const recentInvestments = await Investment.find()
// // // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // // //       .limit(5)
// // // // // // // // // // // //       .populate('investorId', 'name email')
// // // // // // // // // // // //       .populate('projectId', 'title')
// // // // // // // // // // // //       .select('amount status createdAt');
    
// // // // // // // // // // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // // //       .limit(5)
// // // // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // // // //       .populate('projectId', 'title');
    
// // // // // // // // // // // //     // Financial overview
// // // // // // // // // // // //     const financialOverview = {
// // // // // // // // // // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // // // // // // // // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // // // // // // // // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // // // // // // // // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // // // // // // // // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // // // // // // // // // //     };
    
// // // // // // // // // // // //     // Success metrics
// // // // // // // // // // // //     const successMetrics = {
// // // // // // // // // // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // // // // // // // // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // // // // // // // // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // // // // // // // // // //       userGrowthRate: 0, // Would calculate from time series data
// // // // // // // // // // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // // // // // // // // // //     };
    
// // // // // // // // // // // //     const dashboardData = {
// // // // // // // // // // // //       stats: {
// // // // // // // // // // // //         totalUsers,
// // // // // // // // // // // //         totalProjects,
// // // // // // // // // // // //         totalInvestments,
// // // // // // // // // // // //         totalTransactions,
// // // // // // // // // // // //         totalMilestoneRequests
// // // // // // // // // // // //       },
// // // // // // // // // // // //       userStats: {
// // // // // // // // // // // //         creators: creatorsCount,
// // // // // // // // // // // //         investors: investorsCount,
// // // // // // // // // // // //         admins: adminsCount,
// // // // // // // // // // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // // // // // // // // // //       },
// // // // // // // // // // // //       projectStats: {
// // // // // // // // // // // //         pending: pendingProjects,
// // // // // // // // // // // //         approved: approvedProjects,
// // // // // // // // // // // //         active: activeProjects,
// // // // // // // // // // // //         completed: completedProjects,
// // // // // // // // // // // //         failed: failedProjects
// // // // // // // // // // // //       },
// // // // // // // // // // // //       financialOverview,
// // // // // // // // // // // //       successMetrics,
// // // // // // // // // // // //       platformFees,
// // // // // // // // // // // //       recentActivities: {
// // // // // // // // // // // //         users: recentUsers,
// // // // // // // // // // // //         projects: recentProjects,
// // // // // // // // // // // //         investments: recentInvestments,
// // // // // // // // // // // //         milestoneRequests: pendingMilestoneRequests
// // // // // // // // // // // //       },
// // // // // // // // // // // //       alerts: {
// // // // // // // // // // // //         pendingProjects: pendingProjects,
// // // // // // // // // // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // // // // // // // // // //         failedProjects: failedProjects,
// // // // // // // // // // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // // // // // // // // // //       }
// // // // // // // // // // // //     };
    
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       data: dashboardData
// // // // // // // // // // // //     });
    
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Admin dashboard error:', error);
// // // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // // @route   GET /api/admin/projects
// // // // // // // // // // // // // @desc    Get all projects with pagination and filtering
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // // // // // // // // // //     console.log('Query params:', req.query);
    
// // // // // // // // // // // //     const { 
// // // // // // // // // // // //       page = 1, 
// // // // // // // // // // // //       limit = 10, 
// // // // // // // // // // // //       status, 
// // // // // // // // // // // //       category, 
// // // // // // // // // // // //       search,
// // // // // // // // // // // //       sortBy = 'createdAt',
// // // // // // // // // // // //       sortOrder = 'desc'
// // // // // // // // // // // //     } = req.query;
    
// // // // // // // // // // // //     const query = {};
    
// // // // // // // // // // // //     // Filter by status
// // // // // // // // // // // //     if (status && status !== 'all') {
// // // // // // // // // // // //       query.status = status;
// // // // // // // // // // // //       console.log('Filtering by status:', status);
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     // Filter by category
// // // // // // // // // // // //     if (category) {
// // // // // // // // // // // //       query.category = category;
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     // Search functionality
// // // // // // // // // // // //     if (search) {
// // // // // // // // // // // //       query.$or = [
// // // // // // // // // // // //         { title: { $regex: search, $options: 'i' } },
// // // // // // // // // // // //         { description: { $regex: search, $options: 'i' } }
// // // // // // // // // // // //       ];
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     console.log('MongoDB query:', query);
    
// // // // // // // // // // // //     const sortOptions = {};
// // // // // // // // // // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // // // // // // // // // //     console.log('Sort options:', sortOptions);
    
// // // // // // // // // // // //     // First, let's check total projects in database
// // // // // // // // // // // //     const totalProjectsInDB = await Project.countDocuments();
// // // // // // // // // // // //     console.log('Total projects in database:', totalProjectsInDB);
    
// // // // // // // // // // // //     // Count projects by status
// // // // // // // // // // // //     const statusCounts = {
// // // // // // // // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // // // // //     };
// // // // // // // // // // // //     console.log('Projects by status:', statusCounts);
    
// // // // // // // // // // // //     const projects = await Project.find(query)
// // // // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // // // //       .sort(sortOptions)
// // // // // // // // // // // //       .limit(limit * 1)
// // // // // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // // // // //     const total = await Project.countDocuments(query);
    
// // // // // // // // // // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // // // // // // // // // //     if (projects.length > 0) {
// // // // // // // // // // // //       console.log('Sample project:', projects[0]);
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     // Get project statistics
// // // // // // // // // // // //     const projectStats = {
// // // // // // // // // // // //       total: total,
// // // // // // // // // // // //       byStatus: statusCounts
// // // // // // // // // // // //     };
    
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         projects,
// // // // // // // // // // // //         projectStats,
// // // // // // // // // // // //         pagination: {
// // // // // // // // // // // //           page: parseInt(page),
// // // // // // // // // // // //           limit: parseInt(limit),
// // // // // // // // // // // //           total,
// // // // // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // // // // //         }
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
    
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Get projects error:', error);
// // // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // // @route   PUT /api/admin/projects/:id/status
// // // // // // // // // // // // // @desc    Update project status
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const { status, adminNotes } = req.body;
    
// // // // // // // // // // // //     const update = { status };
// // // // // // // // // // // //     if (status === 'approved') {
// // // // // // // // // // // //       update.approvedAt = new Date();
// // // // // // // // // // // //       update.publishedAt = new Date();
// // // // // // // // // // // //     }
// // // // // // // // // // // //     if (status === 'rejected') {
// // // // // // // // // // // //       update.adminNotes = adminNotes || '';
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     const project = await Project.findByIdAndUpdate(
// // // // // // // // // // // //       req.params.id,
// // // // // // // // // // // //       update,
// // // // // // // // // // // //       { new: true }
// // // // // // // // // // // //     ).populate('creatorId', 'name email');
    
// // // // // // // // // // // //     if (!project) {
// // // // // // // // // // // //       return res.status(404).json({ 
// // // // // // // // // // // //         success: false,
// // // // // // // // // // // //         message: 'Project not found' 
// // // // // // // // // // // //       });
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     // Create notification for creator
// // // // // // // // // // // //     await Notification.create({
// // // // // // // // // // // //       userId: project.creatorId._id,
// // // // // // // // // // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // // // // // // // // // //       title: `Project ${status}`,
// // // // // // // // // // // //       message: `Your project "${project.title}" has been ${status}`,
// // // // // // // // // // // //       data: { projectId: project._id, newStatus: status }
// // // // // // // // // // // //     });
    
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       data: project
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Update project status error:', error);
// // // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // // @route   GET /api/admin/test-projects
// // // // // // // // // // // // // @desc    Test endpoint to check projects in database
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // // // // //     // Get all projects without filters
// // // // // // // // // // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // // // // // // // // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // // // // // // // // // //     // Count by status
// // // // // // // // // // // //     const statusCounts = {
// // // // // // // // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // // // // //     };
    
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       message: 'Test endpoint',
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         totalProjects: allProjects.length,
// // // // // // // // // // // //         statusCounts,
// // // // // // // // // // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // // // // // // // // // //         allProjects: allProjects.map(p => ({
// // // // // // // // // // // //           id: p._id,
// // // // // // // // // // // //           title: p.title,
// // // // // // // // // // // //           status: p.status,
// // // // // // // // // // // //           creator: p.creatorId?.name
// // // // // // // // // // // //         }))
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Test endpoint error:', error);
// // // // // // // // // // // //     res.status(500).json({
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Test endpoint failed',
// // // // // // // // // // // //       error: error.message
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // // @route   GET /api/admin/notifications
// // // // // // // // // // // // // @desc    Get admin notifications
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     // For now, return mock notifications
// // // // // // // // // // // //     // In a real implementation, you would fetch from the database
// // // // // // // // // // // //     const notifications = [
// // // // // // // // // // // //       {
// // // // // // // // // // // //         _id: '1',
// // // // // // // // // // // //         title: 'New User Registration',
// // // // // // // // // // // //         message: 'John Doe has registered as a creator',
// // // // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // // // // //         isRead: false
// // // // // // // // // // // //       },
// // // // // // // // // // // //       {
// // // // // // // // // // // //         _id: '2',
// // // // // // // // // // // //         title: 'Project Submitted',
// // // // // // // // // // // //         message: 'A new project "Tech Startup" requires approval',
// // // // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // // // // //         isRead: false
// // // // // // // // // // // //       },
// // // // // // // // // // // //       {
// // // // // // // // // // // //         _id: '3',
// // // // // // // // // // // //         title: 'Milestone Request',
// // // // // // // // // // // //         message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // // // // //         isRead: true
// // // // // // // // // // // //       }
// // // // // // // // // // // //     ];
    
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       data: notifications
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Get notifications error:', error);
// // // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // // // // // // // // // @desc    Mark notification as read
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     // In a real implementation, you would update the notification in the database
// // // // // // // // // // // //     // For now, just return success
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       message: 'Notification marked as read'
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Mark notification as read error:', error);
// // // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // // @route   PUT /api/admin/notifications/read-all
// // // // // // // // // // // // // @desc    Mark all notifications as read
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     // In a real implementation, you would update all notifications in the database
// // // // // // // // // // // //     // For now, just return success
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       message: 'All notifications marked as read'
// // // // // // // // // // // //     });
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Mark all notifications as read error:', error);
// // // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });


// // // // // // // // // // // // // routes/Admin.js

// // // // // // // // // // // // // @desc    Get all users
// // // // // // // // // // // // // @route   GET /api/admin/users
// // // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // // // // // // // // // //     const query = {};
    
// // // // // // // // // // // //     // Filter by role
// // // // // // // // // // // //     if (role && role !== 'all') {
// // // // // // // // // // // //       query.role = role;
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     // Search functionality
// // // // // // // // // // // //     if (search) {
// // // // // // // // // // // //       query.$or = [
// // // // // // // // // // // //         { name: { $regex: search, $options: 'i' } },
// // // // // // // // // // // //         { email: { $regex: search, $options: 'i' } }
// // // // // // // // // // // //       ];
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     const users = await User.find(query)
// // // // // // // // // // // //       .select('-password')
// // // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // // //       .limit(limit * 1)
// // // // // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // // // // //     const total = await User.countDocuments(query);
    
// // // // // // // // // // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // // // // // // // // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // // // // // // // // // //       const userObj = user.toObject();
      
// // // // // // // // // // // //       // Get projects count if user is a creator
// // // // // // // // // // // //       if (user.role === 'creator') {
// // // // // // // // // // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // // // // // // // // // //         userObj.projectsCount = projectsCount;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         userObj.projectsCount = 0;
// // // // // // // // // // // //       }
      
// // // // // // // // // // // //       // Get investments count if user is an investor
// // // // // // // // // // // //       if (user.role === 'investor') {
// // // // // // // // // // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // // // // // // // // // //         userObj.investmentsCount = investmentsCount;
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         userObj.investmentsCount = 0;
// // // // // // // // // // // //       }
      
// // // // // // // // // // // //       return userObj;
// // // // // // // // // // // //     }));
    
// // // // // // // // // // // //     res.json({
// // // // // // // // // // // //       success: true,
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         users: enhancedUsers,
// // // // // // // // // // // //         pagination: {
// // // // // // // // // // // //           page: parseInt(page),
// // // // // // // // // // // //           limit: parseInt(limit),
// // // // // // // // // // // //           total,
// // // // // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // // // // //         }
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
    
// // // // // // // // // // // //   } catch (error) {
// // // // // // // // // // // //     console.error('Get users error:', error);
// // // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // // //       success: false,
// // // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // module.exports = router;















// // // // // // // // // // // const express = require('express');
// // // // // // // // // // // const router = express.Router();
// // // // // // // // // // // const { protect, authorize } = require('../middleware/auth');
// // // // // // // // // // // const User = require('../models/user');
// // // // // // // // // // // const Project = require('../models/Project');
// // // // // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // // // // const PlatformFee = require('../models/PlatformFee');
// // // // // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // // // // // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // // // // // // // const Notification = require('../models/Notification');

// // // // // // // // // // // // @route   GET /api/admin/dashboard
// // // // // // // // // // // // @desc    Get admin dashboard
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // // // //     // Basic statistics
// // // // // // // // // // //     const totalUsers = await User.countDocuments();
// // // // // // // // // // //     const totalProjects = await Project.countDocuments();
// // // // // // // // // // //     const totalInvestments = await Investment.countDocuments();
// // // // // // // // // // //     const totalTransactions = await Transaction.countDocuments();
// // // // // // // // // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // // // // // // // // //     // Role-based user counts
// // // // // // // // // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // // // // // // // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // // // // // // // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // // // // // // // // //     // Project status counts
// // // // // // // // // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // // // // // // // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // // // // // // // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // // // // // // // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // // // // // // // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
    
// // // // // // // // // // //     // Investment statistics
// // // // // // // // // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // // // // // // // // //     ]);
    
// // // // // // // // // // //     const totalProfitGenerated = await Investment.aggregate([
// // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // // // // // // // // //     ]);
    
// // // // // // // // // // //     const totalLossIncurred = await Investment.aggregate([
// // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // // // // // // // // //     ]);
    
// // // // // // // // // // //     // Platform fees
// // // // // // // // // // //     const platformFees = await PlatformFee.find();
// // // // // // // // // // //     const totalPlatformFees = await Transaction.aggregate([
// // // // // // // // // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // // // // // // // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // // // // // // // // //     ]);
    
// // // // // // // // // // //     // Recent activities
// // // // // // // // // // //     const recentUsers = await User.find()
// // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // //       .limit(5)
// // // // // // // // // // //       .select('name email role createdAt');
    
// // // // // // // // // // //     const recentProjects = await Project.find()
// // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // // // // // // // // //     const recentInvestments = await Investment.find()
// // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // //       .populate('investorId', 'name email')
// // // // // // // // // // //       .populate('projectId', 'title')
// // // // // // // // // // //       .select('amount status createdAt');
    
// // // // // // // // // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // // //       .populate('projectId', 'title');
    
// // // // // // // // // // //     // Financial overview
// // // // // // // // // // //     const financialOverview = {
// // // // // // // // // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // // // // // // // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // // // // // // // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // // // // // // // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // // // // // // // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // // // // // // // // //     };
    
// // // // // // // // // // //     // Success metrics
// // // // // // // // // // //     const successMetrics = {
// // // // // // // // // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // // // // // // // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // // // // // // // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // // // // // // // // //       userGrowthRate: 0, // Would calculate from time series data
// // // // // // // // // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // // // // // // // // //     };
    
// // // // // // // // // // //     const dashboardData = {
// // // // // // // // // // //       stats: {
// // // // // // // // // // //         totalUsers,
// // // // // // // // // // //         totalProjects,
// // // // // // // // // // //         totalInvestments,
// // // // // // // // // // //         totalTransactions,
// // // // // // // // // // //         totalMilestoneRequests
// // // // // // // // // // //       },
// // // // // // // // // // //       userStats: {
// // // // // // // // // // //         creators: creatorsCount,
// // // // // // // // // // //         investors: investorsCount,
// // // // // // // // // // //         admins: adminsCount,
// // // // // // // // // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // // // // // // // // //       },
// // // // // // // // // // //       projectStats: {
// // // // // // // // // // //         pending: pendingProjects,
// // // // // // // // // // //         approved: approvedProjects,
// // // // // // // // // // //         active: activeProjects,
// // // // // // // // // // //         completed: completedProjects,
// // // // // // // // // // //         failed: failedProjects
// // // // // // // // // // //       },
// // // // // // // // // // //       financialOverview,
// // // // // // // // // // //       successMetrics,
// // // // // // // // // // //       platformFees,
// // // // // // // // // // //       recentActivities: {
// // // // // // // // // // //         users: recentUsers,
// // // // // // // // // // //         projects: recentProjects,
// // // // // // // // // // //         investments: recentInvestments,
// // // // // // // // // // //         milestoneRequests: pendingMilestoneRequests
// // // // // // // // // // //       },
// // // // // // // // // // //       alerts: {
// // // // // // // // // // //         pendingProjects: pendingProjects,
// // // // // // // // // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // // // // // // // // //         failedProjects: failedProjects,
// // // // // // // // // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // // // // // // // // //       }
// // // // // // // // // // //     };
    
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       data: dashboardData
// // // // // // // // // // //     });
    
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Admin dashboard error:', error);
// // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // @route   GET /api/admin/users
// // // // // // // // // // // // @desc    Get all users
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // // // // // // // // //     const query = {};
    
// // // // // // // // // // //     // Filter by role
// // // // // // // // // // //     if (role && role !== 'all') {
// // // // // // // // // // //       query.role = role;
// // // // // // // // // // //     }
    
// // // // // // // // // // //     // Search functionality
// // // // // // // // // // //     if (search) {
// // // // // // // // // // //       query.$or = [
// // // // // // // // // // //         { name: { $regex: search, $options: 'i' } },
// // // // // // // // // // //         { email: { $regex: search, $options: 'i' } }
// // // // // // // // // // //       ];
// // // // // // // // // // //     }
    
// // // // // // // // // // //     const users = await User.find(query)
// // // // // // // // // // //       .select('-password')
// // // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // // //       .limit(limit * 1)
// // // // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // // // //     const total = await User.countDocuments(query);
    
// // // // // // // // // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // // // // // // // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // // // // // // // // //       const userObj = user.toObject();
      
// // // // // // // // // // //       // Get projects count if user is a creator
// // // // // // // // // // //       if (user.role === 'creator') {
// // // // // // // // // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // // // // // // // // //         userObj.projectsCount = projectsCount;
// // // // // // // // // // //       } else {
// // // // // // // // // // //         userObj.projectsCount = 0;
// // // // // // // // // // //       }
      
// // // // // // // // // // //       // Get investments count if user is an investor
// // // // // // // // // // //       if (user.role === 'investor') {
// // // // // // // // // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // // // // // // // // //         userObj.investmentsCount = investmentsCount;
// // // // // // // // // // //       } else {
// // // // // // // // // // //         userObj.investmentsCount = 0;
// // // // // // // // // // //       }
      
// // // // // // // // // // //       return userObj;
// // // // // // // // // // //     }));
    
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       data: {
// // // // // // // // // // //         users: enhancedUsers,
// // // // // // // // // // //         pagination: {
// // // // // // // // // // //           page: parseInt(page),
// // // // // // // // // // //           limit: parseInt(limit),
// // // // // // // // // // //           total,
// // // // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // // // //         }
// // // // // // // // // // //       }
// // // // // // // // // // //     });
    
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Get users error:', error);
// // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // @route   GET /api/admin/projects
// // // // // // // // // // // // @desc    Get all projects with pagination and filtering
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // // // // // // // // //     console.log('Query params:', req.query);
    
// // // // // // // // // // //     const { 
// // // // // // // // // // //       page = 1, 
// // // // // // // // // // //       limit = 10, 
// // // // // // // // // // //       status, 
// // // // // // // // // // //       category, 
// // // // // // // // // // //       search,
// // // // // // // // // // //       sortBy = 'createdAt',
// // // // // // // // // // //       sortOrder = 'desc'
// // // // // // // // // // //     } = req.query;
    
// // // // // // // // // // //     const query = {};
    
// // // // // // // // // // //     // Filter by status
// // // // // // // // // // //     if (status && status !== 'all') {
// // // // // // // // // // //       query.status = status;
// // // // // // // // // // //       console.log('Filtering by status:', status);
// // // // // // // // // // //     }
    
// // // // // // // // // // //     // Filter by category
// // // // // // // // // // //     if (category) {
// // // // // // // // // // //       query.category = category;
// // // // // // // // // // //     }
    
// // // // // // // // // // //     // Search functionality
// // // // // // // // // // //     if (search) {
// // // // // // // // // // //       query.$or = [
// // // // // // // // // // //         { title: { $regex: search, $options: 'i' } },
// // // // // // // // // // //         { description: { $regex: search, $options: 'i' } }
// // // // // // // // // // //       ];
// // // // // // // // // // //     }
    
// // // // // // // // // // //     console.log('MongoDB query:', query);
    
// // // // // // // // // // //     const sortOptions = {};
// // // // // // // // // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // // // // // // // // //     console.log('Sort options:', sortOptions);
    
// // // // // // // // // // //     // First, let's check total projects in database
// // // // // // // // // // //     const totalProjectsInDB = await Project.countDocuments();
// // // // // // // // // // //     console.log('Total projects in database:', totalProjectsInDB);
    
// // // // // // // // // // //     // Count projects by status
// // // // // // // // // // //     const statusCounts = {
// // // // // // // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // // // //     };
// // // // // // // // // // //     console.log('Projects by status:', statusCounts);
    
// // // // // // // // // // //     const projects = await Project.find(query)
// // // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // // //       .sort(sortOptions)
// // // // // // // // // // //       .limit(limit * 1)
// // // // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // // // //     const total = await Project.countDocuments(query);
    
// // // // // // // // // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // // // // // // // // //     if (projects.length > 0) {
// // // // // // // // // // //       console.log('Sample project:', projects[0]);
// // // // // // // // // // //     }
    
// // // // // // // // // // //     // Get project statistics
// // // // // // // // // // //     const projectStats = {
// // // // // // // // // // //       total: total,
// // // // // // // // // // //       byStatus: statusCounts
// // // // // // // // // // //     };
    
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       data: {
// // // // // // // // // // //         projects,
// // // // // // // // // // //         projectStats,
// // // // // // // // // // //         pagination: {
// // // // // // // // // // //           page: parseInt(page),
// // // // // // // // // // //           limit: parseInt(limit),
// // // // // // // // // // //           total,
// // // // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // // // //         }
// // // // // // // // // // //       }
// // // // // // // // // // //     });
    
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Get projects error:', error);
// // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // @route   PUT /api/admin/projects/:id/status
// // // // // // // // // // // // @desc    Update project status
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     const { status, adminNotes } = req.body;
    
// // // // // // // // // // //     const update = { status };
// // // // // // // // // // //     if (status === 'approved') {
// // // // // // // // // // //       update.approvedAt = new Date();
// // // // // // // // // // //       update.publishedAt = new Date();
// // // // // // // // // // //     }
// // // // // // // // // // //     if (status === 'rejected') {
// // // // // // // // // // //       update.adminNotes = adminNotes || '';
// // // // // // // // // // //     }
    
// // // // // // // // // // //     const project = await Project.findByIdAndUpdate(
// // // // // // // // // // //       req.params.id,
// // // // // // // // // // //       update,
// // // // // // // // // // //       { new: true }
// // // // // // // // // // //     ).populate('creatorId', 'name email');
    
// // // // // // // // // // //     if (!project) {
// // // // // // // // // // //       return res.status(404).json({ 
// // // // // // // // // // //         success: false,
// // // // // // // // // // //         message: 'Project not found' 
// // // // // // // // // // //       });
// // // // // // // // // // //     }
    
// // // // // // // // // // //     // Create notification for creator
// // // // // // // // // // //     await Notification.create({
// // // // // // // // // // //       userId: project.creatorId._id,
// // // // // // // // // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // // // // // // // // //       title: `Project ${status}`,
// // // // // // // // // // //       message: `Your project "${project.title}" has been ${status}`,
// // // // // // // // // // //       data: { projectId: project._id, newStatus: status }
// // // // // // // // // // //     });
    
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       data: project
// // // // // // // // // // //     });
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Update project status error:', error);
// // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // @route   GET /api/admin/test-projects
// // // // // // // // // // // // @desc    Test endpoint to check projects in database
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // // // //     // Get all projects without filters
// // // // // // // // // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // // // // // // // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // // // // // // // // //     // Count by status
// // // // // // // // // // //     const statusCounts = {
// // // // // // // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // // // //     };
    
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       message: 'Test endpoint',
// // // // // // // // // // //       data: {
// // // // // // // // // // //         totalProjects: allProjects.length,
// // // // // // // // // // //         statusCounts,
// // // // // // // // // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // // // // // // // // //         allProjects: allProjects.map(p => ({
// // // // // // // // // // //           id: p._id,
// // // // // // // // // // //           title: p.title,
// // // // // // // // // // //           status: p.status,
// // // // // // // // // // //           creator: p.creatorId?.name
// // // // // // // // // // //         }))
// // // // // // // // // // //       }
// // // // // // // // // // //     });
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Test endpoint error:', error);
// // // // // // // // // // //     res.status(500).json({
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Test endpoint failed',
// // // // // // // // // // //       error: error.message
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // @route   GET /api/admin/notifications
// // // // // // // // // // // // @desc    Get admin notifications
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     // For now, return mock notifications
// // // // // // // // // // //     // In a real implementation, you would fetch from the database
// // // // // // // // // // //     const notifications = [
// // // // // // // // // // //       {
// // // // // // // // // // //         _id: '1',
// // // // // // // // // // //         title: 'New User Registration',
// // // // // // // // // // //         message: 'John Doe has registered as a creator',
// // // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // // // //         isRead: false
// // // // // // // // // // //       },
// // // // // // // // // // //       {
// // // // // // // // // // //         _id: '2',
// // // // // // // // // // //         title: 'Project Submitted',
// // // // // // // // // // //         message: 'A new project "Tech Startup" requires approval',
// // // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // // // //         isRead: false
// // // // // // // // // // //       },
// // // // // // // // // // //       {
// // // // // // // // // // //         _id: '3',
// // // // // // // // // // //         title: 'Milestone Request',
// // // // // // // // // // //         message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // // // //         isRead: true
// // // // // // // // // // //       }
// // // // // // // // // // //     ];
    
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       data: notifications
// // // // // // // // // // //     });
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Get notifications error:', error);
// // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // // // // // // // // @desc    Mark notification as read
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     // In a real implementation, you would update the notification in the database
// // // // // // // // // // //     // For now, just return success
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       message: 'Notification marked as read'
// // // // // // // // // // //     });
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Mark notification as read error:', error);
// // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // @route   PUT /api/admin/notifications/read-all
// // // // // // // // // // // // @desc    Mark all notifications as read
// // // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     // In a real implementation, you would update all notifications in the database
// // // // // // // // // // //     // For now, just return success
// // // // // // // // // // //     res.json({
// // // // // // // // // // //       success: true,
// // // // // // // // // // //       message: 'All notifications marked as read'
// // // // // // // // // // //     });
// // // // // // // // // // //   } catch (error) {
// // // // // // // // // // //     console.error('Mark all notifications as read error:', error);
// // // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // // //       success: false,
// // // // // // // // // // //       message: 'Server error' 
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // module.exports = router;








// // // // // // // // // // const express = require('express');
// // // // // // // // // // const router = express.Router();
// // // // // // // // // // const { protect, authorize } = require('../middleware/auth');
// // // // // // // // // // const User = require('../models/user');
// // // // // // // // // // const Project = require('../models/Project');
// // // // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // // // const PlatformFee = require('../models/PlatformFee');
// // // // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // // // // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // // // // // // const Notification = require('../models/Notification');

// // // // // // // // // // // @route   GET /api/admin/dashboard
// // // // // // // // // // // @desc    Get admin dashboard
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // // //     // Basic statistics
// // // // // // // // // //     const totalUsers = await User.countDocuments();
// // // // // // // // // //     const totalProjects = await Project.countDocuments();
// // // // // // // // // //     const totalInvestments = await Investment.countDocuments();
// // // // // // // // // //     const totalTransactions = await Transaction.countDocuments();
// // // // // // // // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // // // // // // // //     // Role-based user counts
// // // // // // // // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // // // // // // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // // // // // // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // // // // // // // //     // Project status counts
// // // // // // // // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // // // // // // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // // // // // // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // // // // // // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // // // // // // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
    
// // // // // // // // // //     // Investment statistics
// // // // // // // // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // // // // // // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // // // // // // // //     ]);
    
// // // // // // // // // //     const totalProfitGenerated = await Investment.aggregate([
// // // // // // // // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // // // // // // // //     ]);
    
// // // // // // // // // //     const totalLossIncurred = await Investment.aggregate([
// // // // // // // // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // // // // // // // //     ]);
    
// // // // // // // // // //     // Platform fees
// // // // // // // // // //     const platformFees = await PlatformFee.find();
// // // // // // // // // //     const totalPlatformFees = await Transaction.aggregate([
// // // // // // // // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // // // // // // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // // // // // // // //     ]);
    
// // // // // // // // // //     // Recent activities
// // // // // // // // // //     const recentUsers = await User.find()
// // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // //       .limit(5)
// // // // // // // // // //       .select('name email role createdAt');
    
// // // // // // // // // //     const recentProjects = await Project.find()
// // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // // // // // // // //     const recentInvestments = await Investment.find()
// // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // //       .populate('investorId', 'name email')
// // // // // // // // // //       .populate('projectId', 'title')
// // // // // // // // // //       .select('amount status createdAt');
    
// // // // // // // // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // //       .populate('projectId', 'title');
    
// // // // // // // // // //     // Financial overview
// // // // // // // // // //     const financialOverview = {
// // // // // // // // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // // // // // // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // // // // // // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // // // // // // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // // // // // // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // // // // // // // //     };
    
// // // // // // // // // //     // Success metrics
// // // // // // // // // //     const successMetrics = {
// // // // // // // // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // // // // // // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // // // // // // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // // // // // // // //       userGrowthRate: 0, // Would calculate from time series data
// // // // // // // // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // // // // // // // //     };
    
// // // // // // // // // //     const dashboardData = {
// // // // // // // // // //       stats: {
// // // // // // // // // //         totalUsers,
// // // // // // // // // //         totalProjects,
// // // // // // // // // //         totalInvestments,
// // // // // // // // // //         totalTransactions,
// // // // // // // // // //         totalMilestoneRequests
// // // // // // // // // //       },
// // // // // // // // // //       userStats: {
// // // // // // // // // //         creators: creatorsCount,
// // // // // // // // // //         investors: investorsCount,
// // // // // // // // // //         admins: adminsCount,
// // // // // // // // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // // // // // // // //       },
// // // // // // // // // //       projectStats: {
// // // // // // // // // //         pending: pendingProjects,
// // // // // // // // // //         approved: approvedProjects,
// // // // // // // // // //         active: activeProjects,
// // // // // // // // // //         completed: completedProjects,
// // // // // // // // // //         failed: failedProjects
// // // // // // // // // //       },
// // // // // // // // // //       financialOverview,
// // // // // // // // // //       successMetrics,
// // // // // // // // // //       platformFees,
// // // // // // // // // //       recentActivities: {
// // // // // // // // // //         users: recentUsers,
// // // // // // // // // //         projects: recentProjects,
// // // // // // // // // //         investments: recentInvestments,
// // // // // // // // // //         milestoneRequests: pendingMilestoneRequests
// // // // // // // // // //       },
// // // // // // // // // //       alerts: {
// // // // // // // // // //         pendingProjects: pendingProjects,
// // // // // // // // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // // // // // // // //         failedProjects: failedProjects,
// // // // // // // // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // // // // // // // //       }
// // // // // // // // // //     };
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: dashboardData
// // // // // // // // // //     });
    
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Admin dashboard error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   GET /api/admin/users
// // // // // // // // // // // @desc    Get all users with their project details
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // // // // // // // //     const query = {};
    
// // // // // // // // // //     // Filter by role
// // // // // // // // // //     if (role && role !== 'all') {
// // // // // // // // // //       query.role = role;
// // // // // // // // // //     }
    
// // // // // // // // // //     // Search functionality
// // // // // // // // // //     if (search) {
// // // // // // // // // //       query.$or = [
// // // // // // // // // //         { name: { $regex: search, $options: 'i' } },
// // // // // // // // // //         { email: { $regex: search, $options: 'i' } }
// // // // // // // // // //       ];
// // // // // // // // // //     }
    
// // // // // // // // // //     const users = await User.find(query)
// // // // // // // // // //       .select('-password')
// // // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // // //       .limit(limit * 1)
// // // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // // //     const total = await User.countDocuments(query);
    
// // // // // // // // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // // // // // // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // // // // // // // //       const userObj = user.toObject();
      
// // // // // // // // // //       // Get projects count if user is a creator
// // // // // // // // // //       if (user.role === 'creator') {
// // // // // // // // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // // // // // // // //         userObj.projectsCount = projectsCount;
        
// // // // // // // // // //         // Get actual projects for the user
// // // // // // // // // //         const projects = await Project.find({ creatorId: user._id })
// // // // // // // // // //           .select('title status currentFunding fundingGoal createdAt')
// // // // // // // // // //           .sort({ createdAt: -1 })
// // // // // // // // // //           .limit(3);
// // // // // // // // // //         userObj.projects = projects;
// // // // // // // // // //       } else {
// // // // // // // // // //         userObj.projectsCount = 0;
// // // // // // // // // //         userObj.projects = [];
// // // // // // // // // //       }
      
// // // // // // // // // //       // Get investments count if user is an investor
// // // // // // // // // //       if (user.role === 'investor') {
// // // // // // // // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // // // // // // // //         userObj.investmentsCount = investmentsCount;
        
// // // // // // // // // //         // Get actual investments for the user
// // // // // // // // // //         const investments = await Investment.find({ investorId: user._id })
// // // // // // // // // //           .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // // // // // //           .sort({ createdAt: -1 })
// // // // // // // // // //           .limit(3);
// // // // // // // // // //         userObj.investments = investments;
// // // // // // // // // //       } else {
// // // // // // // // // //         userObj.investmentsCount = 0;
// // // // // // // // // //         userObj.investments = [];
// // // // // // // // // //       }
      
// // // // // // // // // //       return userObj;
// // // // // // // // // //     }));
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: {
// // // // // // // // // //         users: enhancedUsers,
// // // // // // // // // //         pagination: {
// // // // // // // // // //           page: parseInt(page),
// // // // // // // // // //           limit: parseInt(limit),
// // // // // // // // // //           total,
// // // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // // //         }
// // // // // // // // // //       }
// // // // // // // // // //     });
    
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Get users error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   GET /api/admin/users/:id
// // // // // // // // // // // @desc    Get single user details
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const user = await User.findById(req.params.id).select('-password');
    
// // // // // // // // // //     if (!user) {
// // // // // // // // // //       return res.status(404).json({ 
// // // // // // // // // //         success: false,
// // // // // // // // // //         message: 'User not found' 
// // // // // // // // // //       });
// // // // // // // // // //     }
    
// // // // // // // // // //     const userObj = user.toObject();
    
// // // // // // // // // //     // Get projects if user is a creator
// // // // // // // // // //     if (user.role === 'creator') {
// // // // // // // // // //       const projects = await Project.find({ creatorId: user._id })
// // // // // // // // // //         .select('title status currentFunding fundingGoal createdAt')
// // // // // // // // // //         .sort({ createdAt: -1 });
// // // // // // // // // //       userObj.projects = projects;
// // // // // // // // // //     } else {
// // // // // // // // // //       userObj.projects = [];
// // // // // // // // // //     }
    
// // // // // // // // // //     // Get investments if user is an investor
// // // // // // // // // //     if (user.role === 'investor') {
// // // // // // // // // //       const investments = await Investment.find({ investorId: user._id })
// // // // // // // // // //         .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // // // // // //         .sort({ createdAt: -1 });
// // // // // // // // // //       userObj.investments = investments;
// // // // // // // // // //     } else {
// // // // // // // // // //       userObj.investments = [];
// // // // // // // // // //     }
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: userObj
// // // // // // // // // //     });
    
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Get user error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   PUT /api/admin/users/:id/status
// // // // // // // // // // // @desc    Update user status (active/inactive)
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { isActive } = req.body;
    
// // // // // // // // // //     const user = await User.findByIdAndUpdate(
// // // // // // // // // //       req.params.id,
// // // // // // // // // //       { isActive },
// // // // // // // // // //       { new: true }
// // // // // // // // // //     );
    
// // // // // // // // // //     if (!user) {
// // // // // // // // // //       return res.status(404).json({ 
// // // // // // // // // //         success: false,
// // // // // // // // // //         message: 'User not found' 
// // // // // // // // // //       });
// // // // // // // // // //     }
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: user
// // // // // // // // // //     });
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Update user status error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   PUT /api/admin/users/:id/role
// // // // // // // // // // // @desc    Update user role
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { role } = req.body;
    
// // // // // // // // // //     const user = await User.findByIdAndUpdate(
// // // // // // // // // //       req.params.id,
// // // // // // // // // //       { role },
// // // // // // // // // //       { new: true }
// // // // // // // // // //     );
    
// // // // // // // // // //     if (!user) {
// // // // // // // // // //       return res.status(404).json({ 
// // // // // // // // // //         success: false,
// // // // // // // // // //         message: 'User not found' 
// // // // // // // // // //       });
// // // // // // // // // //     }
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: user
// // // // // // // // // //     });
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Update user role error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   GET /api/admin/projects
// // // // // // // // // // // @desc    Get all projects with pagination and filtering
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // // // // // // // //     console.log('Query params:', req.query);
    
// // // // // // // // // //     const { 
// // // // // // // // // //       page = 1, 
// // // // // // // // // //       limit = 10, 
// // // // // // // // // //       status, 
// // // // // // // // // //       category, 
// // // // // // // // // //       search,
// // // // // // // // // //       sortBy = 'createdAt',
// // // // // // // // // //       sortOrder = 'desc'
// // // // // // // // // //     } = req.query;
    
// // // // // // // // // //     const query = {};
    
// // // // // // // // // //     // Filter by status
// // // // // // // // // //     if (status && status !== 'all') {
// // // // // // // // // //       query.status = status;
// // // // // // // // // //       console.log('Filtering by status:', status);
// // // // // // // // // //     }
    
// // // // // // // // // //     // Filter by category
// // // // // // // // // //     if (category) {
// // // // // // // // // //       query.category = category;
// // // // // // // // // //     }
    
// // // // // // // // // //     // Search functionality
// // // // // // // // // //     if (search) {
// // // // // // // // // //       query.$or = [
// // // // // // // // // //         { title: { $regex: search, $options: 'i' } },
// // // // // // // // // //         { description: { $regex: search, $options: 'i' } }
// // // // // // // // // //       ];
// // // // // // // // // //     }
    
// // // // // // // // // //     console.log('MongoDB query:', query);
    
// // // // // // // // // //     const sortOptions = {};
// // // // // // // // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // // // // // // // //     console.log('Sort options:', sortOptions);
    
// // // // // // // // // //     const projects = await Project.find(query)
// // // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // // //       .sort(sortOptions)
// // // // // // // // // //       .limit(limit * 1)
// // // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // // //     const total = await Project.countDocuments(query);
    
// // // // // // // // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // // // // // // // //     // Get project statistics
// // // // // // // // // //     const projectStats = {
// // // // // // // // // //       total: total,
// // // // // // // // // //       byStatus: {
// // // // // // // // // //         pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // // //         approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // // //         active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // // //         completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // // //         failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // // //       }
// // // // // // // // // //     };
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: {
// // // // // // // // // //         projects,
// // // // // // // // // //         projectStats,
// // // // // // // // // //         pagination: {
// // // // // // // // // //           page: parseInt(page),
// // // // // // // // // //           limit: parseInt(limit),
// // // // // // // // // //           total,
// // // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // // //         }
// // // // // // // // // //       }
// // // // // // // // // //     });
    
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Get projects error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   PUT /api/admin/projects/:id/status
// // // // // // // // // // // @desc    Update project status
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { status, adminNotes } = req.body;
    
// // // // // // // // // //     const update = { status };
// // // // // // // // // //     if (status === 'approved') {
// // // // // // // // // //       update.approvedAt = new Date();
// // // // // // // // // //       update.publishedAt = new Date();
// // // // // // // // // //     }
// // // // // // // // // //     if (status === 'rejected') {
// // // // // // // // // //       update.adminNotes = adminNotes || '';
// // // // // // // // // //     }
    
// // // // // // // // // //     const project = await Project.findByIdAndUpdate(
// // // // // // // // // //       req.params.id,
// // // // // // // // // //       update,
// // // // // // // // // //       { new: true }
// // // // // // // // // //     ).populate('creatorId', 'name email');
    
// // // // // // // // // //     if (!project) {
// // // // // // // // // //       return res.status(404).json({ 
// // // // // // // // // //         success: false,
// // // // // // // // // //         message: 'Project not found' 
// // // // // // // // // //       });
// // // // // // // // // //     }
    
// // // // // // // // // //     // Create notification for creator
// // // // // // // // // //     await Notification.create({
// // // // // // // // // //       userId: project.creatorId._id,
// // // // // // // // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // // // // // // // //       title: `Project ${status}`,
// // // // // // // // // //       message: `Your project "${project.title}" has been ${status}`,
// // // // // // // // // //       data: { projectId: project._id, newStatus: status }
// // // // // // // // // //     });
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: project
// // // // // // // // // //     });
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Update project status error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   GET /api/admin/test-projects
// // // // // // // // // // // @desc    Test endpoint to check projects in database
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // // //     // Get all projects without filters
// // // // // // // // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // // // // // // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // // // // // // // //     // Count by status
// // // // // // // // // //     const statusCounts = {
// // // // // // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // // //     };
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       message: 'Test endpoint',
// // // // // // // // // //       data: {
// // // // // // // // // //         totalProjects: allProjects.length,
// // // // // // // // // //         statusCounts,
// // // // // // // // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // // // // // // // //         allProjects: allProjects.map(p => ({
// // // // // // // // // //           id: p._id,
// // // // // // // // // //           title: p.title,
// // // // // // // // // //           status: p.status,
// // // // // // // // // //           creator: p.creatorId?.name
// // // // // // // // // //         }))
// // // // // // // // // //       }
// // // // // // // // // //     });
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Test endpoint error:', error);
// // // // // // // // // //     res.status(500).json({
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Test endpoint failed',
// // // // // // // // // //       error: error.message
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   GET /api/admin/notifications
// // // // // // // // // // // @desc    Get admin notifications
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     // For now, return mock notifications
// // // // // // // // // //     // In a real implementation, you would fetch from the database
// // // // // // // // // //     const notifications = [
// // // // // // // // // //       {
// // // // // // // // // //         _id: '1',
// // // // // // // // // //         title: 'New User Registration',
// // // // // // // // // //         message: 'John Doe has registered as a creator',
// // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // // //         isRead: false
// // // // // // // // // //       },
// // // // // // // // // //       {
// // // // // // // // // //         _id: '2',
// // // // // // // // // //         title: 'Project Submitted',
// // // // // // // // // //         message: 'A new project "Tech Startup" requires approval',
// // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // // //         isRead: false
// // // // // // // // // //       },
// // // // // // // // // //       {
// // // // // // // // // //         _id: '3',
// // // // // // // // // //         title: 'Milestone Request',
// // // // // // // // // //         message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // // //         isRead: true
// // // // // // // // // //       }
// // // // // // // // // //     ];
    
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       data: notifications
// // // // // // // // // //     });
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Get notifications error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // // // // // // // @desc    Mark notification as read
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     // In a real implementation, you would update the notification in the database
// // // // // // // // // //     // For now, just return success
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       message: 'Notification marked as read'
// // // // // // // // // //     });
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Mark notification as read error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // @route   PUT /api/admin/notifications/read-all
// // // // // // // // // // // @desc    Mark all notifications as read
// // // // // // // // // // // @access  Private/Admin
// // // // // // // // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     // In a real implementation, you would update all notifications in the database
// // // // // // // // // //     // For now, just return success
// // // // // // // // // //     res.json({
// // // // // // // // // //       success: true,
// // // // // // // // // //       message: 'All notifications marked as read'
// // // // // // // // // //     });
// // // // // // // // // //   } catch (error) {
// // // // // // // // // //     console.error('Mark all notifications as read error:', error);
// // // // // // // // // //     res.status(500).json({ 
// // // // // // // // // //       success: false,
// // // // // // // // // //       message: 'Server error' 
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // module.exports = router;














// // // // // // // // // const express = require('express');
// // // // // // // // // const router = express.Router();
// // // // // // // // // const { protect, authorize } = require('../middleware/auth');
// // // // // // // // // const User = require('../models/user');
// // // // // // // // // const Project = require('../models/Project');
// // // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // // const PlatformFee = require('../models/PlatformFee');
// // // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // // // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // // // // // const Notification = require('../models/Notification');
// // // // // // // // // const Wallet = require('../models/Wallet');

// // // // // // // // // // @route   GET /api/admin/dashboard
// // // // // // // // // // @desc    Get admin dashboard
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // //     // Basic statistics
// // // // // // // // //     const totalUsers = await User.countDocuments();
// // // // // // // // //     const totalProjects = await Project.countDocuments();
// // // // // // // // //     const totalInvestments = await Investment.countDocuments();
// // // // // // // // //     const totalTransactions = await Transaction.countDocuments();
// // // // // // // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // // // // // // //     // Wallet statistics
// // // // // // // // //     const totalWallets = await Wallet.countDocuments();
// // // // // // // // //     const totalWalletBalance = await Wallet.aggregate([
// // // // // // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // // // // // //     ]);
    
// // // // // // // // //     // Role-based user counts
// // // // // // // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // // // // // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // // // // // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // // // // // // //     // Project status counts
// // // // // // // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // // // // // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // // // // // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // // // // // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // // // // // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
    
// // // // // // // // //     // Investment statistics
// // // // // // // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // // // // // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // // // // // // //     ]);
    
// // // // // // // // //     const totalProfitGenerated = await Investment.aggregate([
// // // // // // // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // // // // // // //     ]);
    
// // // // // // // // //     const totalLossIncurred = await Investment.aggregate([
// // // // // // // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // // // // // // //     ]);
    
// // // // // // // // //     // Platform fees
// // // // // // // // //     const platformFees = await PlatformFee.find();
// // // // // // // // //     const totalPlatformFees = await Transaction.aggregate([
// // // // // // // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // // // // // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // // // // // // //     ]);
    
// // // // // // // // //     // Recent activities
// // // // // // // // //     const recentUsers = await User.find()
// // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // //       .limit(5)
// // // // // // // // //       .select('name email role createdAt');
    
// // // // // // // // //     const recentProjects = await Project.find()
// // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // // // // // // //     const recentInvestments = await Investment.find()
// // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // //       .populate('investorId', 'name email')
// // // // // // // // //       .populate('projectId', 'title')
// // // // // // // // //       .select('amount status createdAt');
    
// // // // // // // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // //       .populate('projectId', 'title');
    
// // // // // // // // //     // Financial overview
// // // // // // // // //     const financialOverview = {
// // // // // // // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // // // // // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // // // // // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // // // // // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // // // // // // //       totalWalletBalance: totalWalletBalance[0]?.total || 0,
// // // // // // // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // // // // // // //     };
    
// // // // // // // // //     // Success metrics
// // // // // // // // //     const successMetrics = {
// // // // // // // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // // // // // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // // // // // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // // // // // // //       userGrowthRate: 0, // Would calculate from time series data
// // // // // // // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // // // // // // //     };
    
// // // // // // // // //     const dashboardData = {
// // // // // // // // //       stats: {
// // // // // // // // //         totalUsers,
// // // // // // // // //         totalProjects,
// // // // // // // // //         totalInvestments,
// // // // // // // // //         totalTransactions,
// // // // // // // // //         totalMilestoneRequests,
// // // // // // // // //         totalWallets
// // // // // // // // //       },
// // // // // // // // //       userStats: {
// // // // // // // // //         creators: creatorsCount,
// // // // // // // // //         investors: investorsCount,
// // // // // // // // //         admins: adminsCount,
// // // // // // // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // // // // // // //       },
// // // // // // // // //       projectStats: {
// // // // // // // // //         pending: pendingProjects,
// // // // // // // // //         approved: approvedProjects,
// // // // // // // // //         active: activeProjects,
// // // // // // // // //         completed: completedProjects,
// // // // // // // // //         failed: failedProjects
// // // // // // // // //       },
// // // // // // // // //       financialOverview,
// // // // // // // // //       successMetrics,
// // // // // // // // //       platformFees,
// // // // // // // // //       recentActivities: {
// // // // // // // // //         users: recentUsers,
// // // // // // // // //         projects: recentProjects,
// // // // // // // // //         investments: recentInvestments,
// // // // // // // // //         milestoneRequests: pendingMilestoneRequests
// // // // // // // // //       },
// // // // // // // // //       alerts: {
// // // // // // // // //         pendingProjects: pendingProjects,
// // // // // // // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // // // // // // //         failedProjects: failedProjects,
// // // // // // // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // // // // // // //       }
// // // // // // // // //     };
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: dashboardData
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Admin dashboard error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/users
// // // // // // // // // // @desc    Get all users with their project details
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // // // // // // //     const query = {};
    
// // // // // // // // //     // Filter by role
// // // // // // // // //     if (role && role !== 'all') {
// // // // // // // // //       query.role = role;
// // // // // // // // //     }
    
// // // // // // // // //     // Search functionality
// // // // // // // // //     if (search) {
// // // // // // // // //       query.$or = [
// // // // // // // // //         { name: { $regex: search, $options: 'i' } },
// // // // // // // // //         { email: { $regex: search, $options: 'i' } }
// // // // // // // // //       ];
// // // // // // // // //     }
    
// // // // // // // // //     const users = await User.find(query)
// // // // // // // // //       .select('-password')
// // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // //       .limit(limit * 1)
// // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // //     const total = await User.countDocuments(query);
    
// // // // // // // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // // // // // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // // // // // // //       const userObj = user.toObject();
      
// // // // // // // // //       // Get user wallet if exists
// // // // // // // // //       const wallet = await Wallet.findOne({ userId: user._id });
// // // // // // // // //       userObj.walletBalance = wallet ? wallet.balance : 0;
      
// // // // // // // // //       // Get projects count if user is a creator
// // // // // // // // //       if (user.role === 'creator') {
// // // // // // // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // // // // // // //         userObj.projectsCount = projectsCount;
        
// // // // // // // // //         // Get actual projects for the user
// // // // // // // // //         const projects = await Project.find({ creatorId: user._id })
// // // // // // // // //           .select('title status currentFunding fundingGoal createdAt')
// // // // // // // // //           .sort({ createdAt: -1 })
// // // // // // // // //           .limit(3);
// // // // // // // // //         userObj.projects = projects;
// // // // // // // // //       } else {
// // // // // // // // //         userObj.projectsCount = 0;
// // // // // // // // //         userObj.projects = [];
// // // // // // // // //       }
      
// // // // // // // // //       // Get investments count if user is an investor
// // // // // // // // //       if (user.role === 'investor') {
// // // // // // // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // // // // // // //         userObj.investmentsCount = investmentsCount;
        
// // // // // // // // //         // Get actual investments for the user
// // // // // // // // //         const investments = await Investment.find({ investorId: user._id })
// // // // // // // // //           .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // // // // //           .sort({ createdAt: -1 })
// // // // // // // // //           .limit(3);
// // // // // // // // //         userObj.investments = investments;
// // // // // // // // //       } else {
// // // // // // // // //         userObj.investmentsCount = 0;
// // // // // // // // //         userObj.investments = [];
// // // // // // // // //       }
      
// // // // // // // // //       return userObj;
// // // // // // // // //     }));
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: {
// // // // // // // // //         users: enhancedUsers,
// // // // // // // // //         pagination: {
// // // // // // // // //           page: parseInt(page),
// // // // // // // // //           limit: parseInt(limit),
// // // // // // // // //           total,
// // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Get users error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/users/:id
// // // // // // // // // // @desc    Get single user details
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const user = await User.findById(req.params.id).select('-password');
    
// // // // // // // // //     if (!user) {
// // // // // // // // //       return res.status(404).json({ 
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'User not found' 
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     const userObj = user.toObject();
    
// // // // // // // // //     // Get user wallet if exists
// // // // // // // // //     const wallet = await Wallet.findOne({ userId: user._id });
// // // // // // // // //     userObj.walletBalance = wallet ? wallet.balance : 0;
    
// // // // // // // // //     // Get user transactions
// // // // // // // // //     const transactions = await Transaction.find({
// // // // // // // // //       $or: [
// // // // // // // // //         { fromUserId: user._id },
// // // // // // // // //         { toUserId: user._id }
// // // // // // // // //       ]
// // // // // // // // //     })
// // // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // // //     .limit(10);
    
// // // // // // // // //     userObj.transactions = transactions;
    
// // // // // // // // //     // Get projects if user is a creator
// // // // // // // // //     if (user.role === 'creator') {
// // // // // // // // //       const projects = await Project.find({ creatorId: user._id })
// // // // // // // // //         .select('title status currentFunding fundingGoal createdAt')
// // // // // // // // //         .sort({ createdAt: -1 });
// // // // // // // // //       userObj.projects = projects;
// // // // // // // // //     } else {
// // // // // // // // //       userObj.projects = [];
// // // // // // // // //     }
    
// // // // // // // // //     // Get investments if user is an investor
// // // // // // // // //     if (user.role === 'investor') {
// // // // // // // // //       const investments = await Investment.find({ investorId: user._id })
// // // // // // // // //         .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // // // // //         .sort({ createdAt: -1 });
// // // // // // // // //       userObj.investments = investments;
// // // // // // // // //     } else {
// // // // // // // // //       userObj.investments = [];
// // // // // // // // //     }
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: userObj
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Get user error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   PUT /api/admin/users/:id/status
// // // // // // // // // // @desc    Update user status (active/inactive)
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { isActive } = req.body;
    
// // // // // // // // //     const user = await User.findByIdAndUpdate(
// // // // // // // // //       req.params.id,
// // // // // // // // //       { isActive },
// // // // // // // // //       { new: true }
// // // // // // // // //     );
    
// // // // // // // // //     if (!user) {
// // // // // // // // //       return res.status(404).json({ 
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'User not found' 
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: user
// // // // // // // // //     });
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Update user status error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   PUT /api/admin/users/:id/role
// // // // // // // // // // @desc    Update user role
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { role } = req.body;
    
// // // // // // // // //     const user = await User.findByIdAndUpdate(
// // // // // // // // //       req.params.id,
// // // // // // // // //       { role },
// // // // // // // // //       { new: true }
// // // // // // // // //     );
    
// // // // // // // // //     if (!user) {
// // // // // // // // //       return res.status(404).json({ 
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'User not found' 
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: user
// // // // // // // // //     });
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Update user role error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   POST /api/admin/users/:id/fund-wallet
// // // // // // // // // // @desc    Fund user wallet (admin only)
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.post('/users/:id/fund-wallet', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { amount } = req.body;
    
// // // // // // // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // // // // // //       return res.status(400).json({
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'Please provide a valid amount'
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     // Find or create wallet
// // // // // // // // //     let wallet = await Wallet.findOne({ userId: req.params.id });
    
// // // // // // // // //     if (!wallet) {
// // // // // // // // //       wallet = new Wallet({
// // // // // // // // //         userId: req.params.id,
// // // // // // // // //         balance: 0
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     // Update wallet balance
// // // // // // // // //     wallet.balance += parseFloat(amount);
// // // // // // // // //     wallet.updatedAt = Date.now();
// // // // // // // // //     await wallet.save();
    
// // // // // // // // //     // Create transaction record
// // // // // // // // //     const transaction = new Transaction({
// // // // // // // // //       type: 'deposit',
// // // // // // // // //       amount: parseFloat(amount),
// // // // // // // // //       fromUserId: null, // System deposit
// // // // // // // // //       toUserId: req.params.id,
// // // // // // // // //       status: 'completed',
// // // // // // // // //       description: `Wallet funded by admin: ${req.user.name}`,
// // // // // // // // //       paymentMethod: 'wallet',
// // // // // // // // //       processedAt: Date.now()
// // // // // // // // //     });
    
// // // // // // // // //     await transaction.save();
    
// // // // // // // // //     // Get user details for notification
// // // // // // // // //     const user = await User.findById(req.params.id);
    
// // // // // // // // //     // Create notification for user
// // // // // // // // //     await Notification.create({
// // // // // // // // //       userId: req.params.id,
// // // // // // // // //       type: 'wallet_funded',
// // // // // // // // //       title: 'Wallet Funded',
// // // // // // // // //       message: `Your wallet has been funded with ${formatCurrency(parseFloat(amount))} by admin`,
// // // // // // // // //       data: { 
// // // // // // // // //         amount: parseFloat(amount),
// // // // // // // // //         transactionId: transaction._id
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       message: 'Wallet funded successfully',
// // // // // // // // //       data: {
// // // // // // // // //         balance: wallet.balance,
// // // // // // // // //         transactionId: transaction._id
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Fund wallet error:', error);
// // // // // // // // //     res.status(500).json({
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error'
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/projects
// // // // // // // // // // @desc    Get all projects with pagination and filtering
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // // // // // // //     console.log('Query params:', req.query);
    
// // // // // // // // //     const { 
// // // // // // // // //       page = 1, 
// // // // // // // // //       limit = 10, 
// // // // // // // // //       status, 
// // // // // // // // //       category, 
// // // // // // // // //       search,
// // // // // // // // //       sortBy = 'createdAt',
// // // // // // // // //       sortOrder = 'desc'
// // // // // // // // //     } = req.query;
    
// // // // // // // // //     const query = {};
    
// // // // // // // // //     // Filter by status
// // // // // // // // //     if (status && status !== 'all') {
// // // // // // // // //       query.status = status;
// // // // // // // // //       console.log('Filtering by status:', status);
// // // // // // // // //     }
    
// // // // // // // // //     // Filter by category
// // // // // // // // //     if (category) {
// // // // // // // // //       query.category = category;
// // // // // // // // //     }
    
// // // // // // // // //     // Search functionality
// // // // // // // // //     if (search) {
// // // // // // // // //       query.$or = [
// // // // // // // // //         { title: { $regex: search, $options: 'i' } },
// // // // // // // // //         { description: { $regex: search, $options: 'i' } }
// // // // // // // // //       ];
// // // // // // // // //     }
    
// // // // // // // // //     console.log('MongoDB query:', query);
    
// // // // // // // // //     const sortOptions = {};
// // // // // // // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // // // // // // //     console.log('Sort options:', sortOptions);
    
// // // // // // // // //     const projects = await Project.find(query)
// // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // //       .sort(sortOptions)
// // // // // // // // //       .limit(limit * 1)
// // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // //     const total = await Project.countDocuments(query);
    
// // // // // // // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // // // // // // //     // Get project statistics
// // // // // // // // //     const projectStats = {
// // // // // // // // //       total: total,
// // // // // // // // //       byStatus: {
// // // // // // // // //         pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // //         approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // //         active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // //         completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // //         failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // //       }
// // // // // // // // //     };
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: {
// // // // // // // // //         projects,
// // // // // // // // //         projectStats,
// // // // // // // // //         pagination: {
// // // // // // // // //           page: parseInt(page),
// // // // // // // // //           limit: parseInt(limit),
// // // // // // // // //           total,
// // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Get projects error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   PUT /api/admin/projects/:id/status
// // // // // // // // // // @desc    Update project status
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { status, adminNotes } = req.body;
    
// // // // // // // // //     const update = { status };
// // // // // // // // //     if (status === 'approved') {
// // // // // // // // //       update.approvedAt = new Date();
// // // // // // // // //       update.publishedAt = new Date();
// // // // // // // // //     }
// // // // // // // // //     if (status === 'rejected') {
// // // // // // // // //       update.adminNotes = adminNotes || '';
// // // // // // // // //     }
    
// // // // // // // // //     const project = await Project.findByIdAndUpdate(
// // // // // // // // //       req.params.id,
// // // // // // // // //       update,
// // // // // // // // //       { new: true }
// // // // // // // // //     ).populate('creatorId', 'name email');
    
// // // // // // // // //     if (!project) {
// // // // // // // // //       return res.status(404).json({ 
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'Project not found' 
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     // Create notification for creator
// // // // // // // // //     await Notification.create({
// // // // // // // // //       userId: project.creatorId._id,
// // // // // // // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // // // // // // //       title: `Project ${status}`,
// // // // // // // // //       message: `Your project "${project.title}" has been ${status}`,
// // // // // // // // //       data: { projectId: project._id, newStatus: status }
// // // // // // // // //     });
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: project
// // // // // // // // //     });
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Update project status error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/milestones
// // // // // // // // // // @desc    Get all milestone requests
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/milestones', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { page = 1, limit = 10, status } = req.query;
    
// // // // // // // // //     const query = {};
    
// // // // // // // // //     // Filter by status
// // // // // // // // //     if (status && status !== 'all') {
// // // // // // // // //       query.status = status;
// // // // // // // // //     }
    
// // // // // // // // //     const milestones = await MilestoneRelease.find(query)
// // // // // // // // //       .populate('creatorId', 'name email')
// // // // // // // // //       .populate('projectId', 'title')
// // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // //       .limit(limit * 1)
// // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // //     const total = await MilestoneRelease.countDocuments(query);
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: {
// // // // // // // // //         milestones,
// // // // // // // // //         pagination: {
// // // // // // // // //           page: parseInt(page),
// // // // // // // // //           limit: parseInt(limit),
// // // // // // // // //           total,
// // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Get milestones error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   POST /api/admin/milestones/:id/release
// // // // // // // // // // @desc    Release milestone payment to creator
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // // // // // //     if (!milestone) {
// // // // // // // // //       return res.status(404).json({
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'Milestone not found'
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     if (milestone.status !== 'pending') {
// // // // // // // // //       return res.status(400).json({
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'Milestone is not pending'
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     const project = await Project.findById(milestone.projectId);
// // // // // // // // //     if (!project) {
// // // // // // // // //       return res.status(404).json({
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'Project not found'
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     // Get creator's wallet
// // // // // // // // //     let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
// // // // // // // // //     if (!creatorWallet) {
// // // // // // // // //       creatorWallet = new Wallet({
// // // // // // // // //         userId: project.creatorId,
// // // // // // // // //         balance: 0
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     // Add milestone amount to creator's wallet
// // // // // // // // //     creatorWallet.balance += milestone.amount;
// // // // // // // // //     creatorWallet.updatedAt = Date.now();
// // // // // // // // //     await creatorWallet.save();
    
// // // // // // // // //     // Update milestone status
// // // // // // // // //     milestone.status = 'approved';
// // // // // // // // //     milestone.reviewedBy = req.user.id;
// // // // // // // // //     milestone.reviewedAt = Date.now();
// // // // // // // // //     await milestone.save();
    
// // // // // // // // //     // Create transaction record
// // // // // // // // //     const transaction = new Transaction({
// // // // // // // // //       type: 'milestone_release',
// // // // // // // // //       amount: milestone.amount,
// // // // // // // // //       fromUserId: null, // System release
// // // // // // // // //       toUserId: project.creatorId,
// // // // // // // // //       projectId: project._id,
// // // // // // // // //       status: 'completed',
// // // // // // // // //       description: `Milestone release for project: ${project.title}`,
// // // // // // // // //       paymentMethod: 'wallet',
// // // // // // // // //       processedAt: Date.now()
// // // // // // // // //     });
    
// // // // // // // // //     await transaction.save();
    
// // // // // // // // //     // Create notification for creator
// // // // // // // // //     await Notification.create({
// // // // // // // // //       userId: project.creatorId,
// // // // // // // // //       type: 'milestone_approved',
// // // // // // // // //       title: 'Milestone Approved',
// // // // // // // // //       message: `Your milestone for project "${project.title}" has been approved and funds released`,
// // // // // // // // //       data: { 
// // // // // // // // //         projectId: project._id, 
// // // // // // // // //         milestoneId: milestone._id, 
// // // // // // // // //         amount: milestone.amount 
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       message: 'Milestone released successfully',
// // // // // // // // //       data: {
// // // // // // // // //         milestoneId: milestone._id,
// // // // // // // // //         amount: milestone.amount,
// // // // // // // // //         creatorWalletBalance: creatorWallet.balance
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Release milestone error:', error);
// // // // // // // // //     res.status(500).json({
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error'
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   PUT /api/admin/milestones/:id/reject
// // // // // // // // // // @desc    Reject milestone request
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { feedback, rejectionReason } = req.body;
    
// // // // // // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // // // // // //     if (!milestone) {
// // // // // // // // //       return res.status(404).json({
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'Milestone not found'
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     if (milestone.status !== 'pending') {
// // // // // // // // //       return res.status(400).json({
// // // // // // // // //         success: false,
// // // // // // // // //         message: 'Milestone is not pending'
// // // // // // // // //       });
// // // // // // // // //     }
    
// // // // // // // // //     // Update milestone status
// // // // // // // // //     milestone.status = 'rejected';
// // // // // // // // //     milestone.reviewedBy = req.user.id;
// // // // // // // // //     milestone.reviewedAt = Date.now();
// // // // // // // // //     milestone.feedback = feedback || '';
// // // // // // // // //     milestone.rejectionReason = rejectionReason || 'other';
// // // // // // // // //     await milestone.save();
    
// // // // // // // // //     const project = await Project.findById(milestone.projectId);
    
// // // // // // // // //     // Create notification for creator
// // // // // // // // //     await Notification.create({
// // // // // // // // //       userId: project.creatorId,
// // // // // // // // //       type: 'milestone_rejected',
// // // // // // // // //       title: 'Milestone Rejected',
// // // // // // // // //       message: `Your milestone for project "${project.title}" has been rejected`,
// // // // // // // // //       data: { 
// // // // // // // // //         projectId: project._id, 
// // // // // // // // //         milestoneId: milestone._id,
// // // // // // // // //         feedback: feedback || ''
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       message: 'Milestone rejected successfully',
// // // // // // // // //       data: milestone
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Reject milestone error:', error);
// // // // // // // // //     res.status(500).json({
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error'
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/transactions
// // // // // // // // // // @desc    Get all transactions with pagination and filtering
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/transactions', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { page = 1, limit = 10, type, userId, status } = req.query;
    
// // // // // // // // //     const query = {};
    
// // // // // // // // //     // Filter by type
// // // // // // // // //     if (type && type !== 'all') {
// // // // // // // // //       query.type = type;
// // // // // // // // //     }
    
// // // // // // // // //     // Filter by user
// // // // // // // // //     if (userId) {
// // // // // // // // //       query.$or = [
// // // // // // // // //         { fromUserId: userId },
// // // // // // // // //         { toUserId: userId }
// // // // // // // // //       ];
// // // // // // // // //     }
    
// // // // // // // // //     // Filter by status
// // // // // // // // //     if (status && status !== 'all') {
// // // // // // // // //       query.status = status;
// // // // // // // // //     }
    
// // // // // // // // //     const transactions = await Transaction.find(query)
// // // // // // // // //       .populate('fromUserId', 'name email')
// // // // // // // // //       .populate('toUserId', 'name email')
// // // // // // // // //       .populate('projectId', 'title')
// // // // // // // // //       .sort({ createdAt: -1 })
// // // // // // // // //       .limit(limit * 1)
// // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // //     const total = await Transaction.countDocuments(query);
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: {
// // // // // // // // //         transactions,
// // // // // // // // //         pagination: {
// // // // // // // // //           page: parseInt(page),
// // // // // // // // //           limit: parseInt(limit),
// // // // // // // // //           total,
// // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Get transactions error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/wallets
// // // // // // // // // // @desc    Get all wallets with pagination and filtering
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/wallets', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
// // // // // // // // //     const query = {};
    
// // // // // // // // //     // Filter by balance range
// // // // // // // // //     if (minBalance !== undefined || maxBalance !== undefined) {
// // // // // // // // //       query.balance = {};
// // // // // // // // //       if (minBalance !== undefined) {
// // // // // // // // //         query.balance.$gte = parseFloat(minBalance);
// // // // // // // // //       }
// // // // // // // // //       if (maxBalance !== undefined) {
// // // // // // // // //         query.balance.$lte = parseFloat(maxBalance);
// // // // // // // // //       }
// // // // // // // // //     }
    
// // // // // // // // //     const wallets = await Wallet.find(query)
// // // // // // // // //       .populate('userId', 'name email role')
// // // // // // // // //       .sort({ balance: -1 })
// // // // // // // // //       .limit(limit * 1)
// // // // // // // // //       .skip((page - 1) * limit);
    
// // // // // // // // //     const total = await Wallet.countDocuments(query);
    
// // // // // // // // //     // Calculate total balance across all wallets
// // // // // // // // //     const totalBalance = await Wallet.aggregate([
// // // // // // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // // // // // //     ]);
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: {
// // // // // // // // //         wallets,
// // // // // // // // //         totalBalance: totalBalance[0]?.total || 0,
// // // // // // // // //         pagination: {
// // // // // // // // //           page: parseInt(page),
// // // // // // // // //           limit: parseInt(limit),
// // // // // // // // //           total,
// // // // // // // // //           pages: Math.ceil(total / limit)
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     });
    
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Get wallets error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/test-projects
// // // // // // // // // // @desc    Test endpoint to check projects in database
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // // // //     // Get all projects without filters
// // // // // // // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // // // // // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // // // // // // //     // Count by status
// // // // // // // // //     const statusCounts = {
// // // // // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // // // // //     };
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       message: 'Test endpoint',
// // // // // // // // //       data: {
// // // // // // // // //         totalProjects: allProjects.length,
// // // // // // // // //         statusCounts,
// // // // // // // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // // // // // // //         allProjects: allProjects.map(p => ({
// // // // // // // // //           id: p._id,
// // // // // // // // //           title: p.title,
// // // // // // // // //           status: p.status,
// // // // // // // // //           creator: p.creatorId?.name
// // // // // // // // //         }))
// // // // // // // // //       }
// // // // // // // // //     });
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Test endpoint error:', error);
// // // // // // // // //     res.status(500).json({
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Test endpoint failed',
// // // // // // // // //       error: error.message
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   GET /api/admin/notifications
// // // // // // // // // // @desc    Get admin notifications
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     // For now, return mock notifications
// // // // // // // // //     // In a real implementation, you would fetch from the database
// // // // // // // // //     const notifications = [
// // // // // // // // //       {
// // // // // // // // //         _id: '1',
// // // // // // // // //         title: 'New User Registration',
// // // // // // // // //         message: 'John Doe has registered as a creator',
// // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // //         isRead: false
// // // // // // // // //       },
// // // // // // // // //       {
// // // // // // // // //         _id: '2',
// // // // // // // // //         title: 'Project Submitted',
// // // // // // // // //         message: 'A new project "Tech Startup" requires approval',
// // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // //         isRead: false
// // // // // // // // //       },
// // // // // // // // //       {
// // // // // // // // //         _id: '3',
// // // // // // // // //         title: 'Milestone Request',
// // // // // // // // //         message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // //         createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // //         isRead: true
// // // // // // // // //       }
// // // // // // // // //     ];
    
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       data: notifications
// // // // // // // // //     });
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Get notifications error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // // // // // // @desc    Mark notification as read
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     // In a real implementation, you would update the notification in the database
// // // // // // // // //     // For now, just return success
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       message: 'Notification marked as read'
// // // // // // // // //     });
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Mark notification as read error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // @route   PUT /api/admin/notifications/read-all
// // // // // // // // // // @desc    Mark all notifications as read
// // // // // // // // // // @access  Private/Admin
// // // // // // // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     // In a real implementation, you would update all notifications in the database
// // // // // // // // //     // For now, just return success
// // // // // // // // //     res.json({
// // // // // // // // //       success: true,
// // // // // // // // //       message: 'All notifications marked as read'
// // // // // // // // //     });
// // // // // // // // //   } catch (error) {
// // // // // // // // //     console.error('Mark all notifications as read error:', error);
// // // // // // // // //     res.status(500).json({ 
// // // // // // // // //       success: false,
// // // // // // // // //       message: 'Server error' 
// // // // // // // // //     });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // Helper function to format currency
// // // // // // // // // function formatCurrency(amount) {
// // // // // // // // //   return new Intl.NumberFormat('en-US', {
// // // // // // // // //     style: 'currency',
// // // // // // // // //     currency: 'USD',
// // // // // // // // //     minimumFractionDigits: 0,
// // // // // // // // //     maximumFractionDigits: 0,
// // // // // // // // //   }).format(amount);
// // // // // // // // // }

// // // // // // // // // module.exports = router;



















// // // // // // // const express = require('express');
// // // // // // // const router = express.Router();
// // // // // // // const User = require('../models/User');
// // // // // // // const Project = require('../../models/Project');
// // // // // // // const Investment = require('../../models/Investment');
// // // // // // // const PlatformFee = require('../../models/PlatformFee');
// // // // // // // const Transaction = require('../../models/Transaction');
// // // // // // // const MilestoneRelease = require('../../models/MilestoneRelease');
// // // // // // // const ProfitDistribution = require('../../models/ProfitDistribution');
// // // // // // // const Notification = require('../../models/Notification');
// // // // // // // const Wallet = require('../../models/Wallet');
// // // // // // // const { protect, authorize } = require('../../middleware/auth');

// // // // // // // // Helper function to format currency
// // // // // // // function formatCurrency(amount) {
// // // // // // //   return new Intl.NumberFormat('en-US', {
// // // // // // //     style: 'currency',
// // // // // // //     currency: 'USD',
// // // // // // //     minimumFractionDigits: 0,
// // // // // // //     maximumFractionDigits: 0,
// // // // // // //   }).format(amount);
// // // // // // // }

// // // // // // // // @route   GET /api/admin/dashboard
// // // // // // // // @desc    Get admin dashboard
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // //     // Basic statistics
// // // // // // //     const totalUsers = await User.countDocuments();
// // // // // // //     const totalProjects = await Project.countDocuments();
// // // // // // //     const totalInvestments = await Investment.countDocuments();
// // // // // // //     const totalTransactions = await Transaction.countDocuments();
// // // // // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // // // // //     // Wallet statistics
// // // // // // //     const totalWallets = await Wallet.countDocuments();
// // // // // // //     const totalWalletBalance = await Wallet.aggregate([
// // // // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // // // //     ]);
    
// // // // // // //     // Role-based user counts
// // // // // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // // // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // // // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // // // // //     // Project status counts
// // // // // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // // // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // // // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // // // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // // // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
    
// // // // // // //     // Investment statistics
// // // // // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // // // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // // // // //     ]);
    
// // // // // // //     const totalProfitGenerated = await Investment.aggregate([
// // // // // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // // // // //     ]);
    
// // // // // // //     const totalLossIncurred = await Investment.aggregate([
// // // // // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // // // // //     ]);
    
// // // // // // //     // Platform fees
// // // // // // //     const platformFees = await PlatformFee.find();
// // // // // // //     const totalPlatformFees = await Transaction.aggregate([
// // // // // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // // // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // // // // //     ]);
    
// // // // // // //     // Recent activities
// // // // // // //     const recentUsers = await User.find()
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .limit(5)
// // // // // // //       .select('name email role createdAt');
    
// // // // // // //     const recentProjects = await Project.find()
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .populate('creatorId', 'name email')
// // // // // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // // // // //     const recentInvestments = await Investment.find()
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .populate('investorId', 'name email')
// // // // // // //       .populate('projectId', 'title')
// // // // // // //       .select('amount status createdAt');
    
// // // // // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .populate('creatorId', 'name email')
// // // // // // //       .populate('projectId', 'title');
    
// // // // // // //     // Financial overview
// // // // // // //     const financialOverview = {
// // // // // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // // // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // // // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // // // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // // // // //       totalWalletBalance: totalWalletBalance[0]?.total || 0,
// // // // // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // // // // //     };
    
// // // // // // //     // Success metrics
// // // // // // //     const successMetrics = {
// // // // // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // // // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // // // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // // // // //       userGrowthRate: 0, // Would calculate from time series data
// // // // // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // // // // //     };
    
// // // // // // //     const dashboardData = {
// // // // // // //       stats: {
// // // // // // //         totalUsers,
// // // // // // //         totalProjects,
// // // // // // //         totalInvestments,
// // // // // // //         totalTransactions,
// // // // // // //         totalMilestoneRequests,
// // // // // // //         totalWallets
// // // // // // //       },
// // // // // // //       userStats: {
// // // // // // //         creators: creatorsCount,
// // // // // // //         investors: investorsCount,
// // // // // // //         admins: adminsCount,
// // // // // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // // // // //       },
// // // // // // //       projectStats: {
// // // // // // //         pending: pendingProjects,
// // // // // // //         approved: approvedProjects,
// // // // // // //         active: activeProjects,
// // // // // // //         completed: completedProjects,
// // // // // // //         failed: failedProjects
// // // // // // //       },
// // // // // // //       financialOverview,
// // // // // // //       successMetrics,
// // // // // // //       platformFees,
// // // // // // //       recentActivities: {
// // // // // // //         users: recentUsers,
// // // // // // //         projects: recentProjects,
// // // // // // //         investments: recentInvestments,
// // // // // // //         milestoneRequests: pendingMilestoneRequests
// // // // // // //       },
// // // // // // //       alerts: {
// // // // // // //         pendingProjects: pendingProjects,
// // // // // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // // // // //         failedProjects: failedProjects,
// // // // // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // // // // //       }
// // // // // // //     };
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: dashboardData
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Admin dashboard error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/users
// // // // // // // // @desc    Get all users with their project details
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // // // // //     const query = {};
    
// // // // // // //     // Filter by role
// // // // // // //     if (role && role !== 'all') {
// // // // // // //       query.role = role;
// // // // // // //     }
    
// // // // // // //     // Search functionality
// // // // // // //     if (search) {
// // // // // // //       query.$or = [
// // // // // // //         { name: { $regex: search, $options: 'i' } },
// // // // // // //         { email: { $regex: search, $options: 'i' } }
// // // // // // //       ];
// // // // // // //     }
    
// // // // // // //     const users = await User.find(query)
// // // // // // //       .select('-password')
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .limit(limit * 1)
// // // // // // //       .skip((page - 1) * limit);
    
// // // // // // //     const total = await User.countDocuments(query);
    
// // // // // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // // // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // // // // //       const userObj = user.toObject();
      
// // // // // // //       // Get user wallet if exists
// // // // // // //       const wallet = await Wallet.findOne({ userId: user._id });
// // // // // // //       userObj.walletBalance = wallet ? wallet.balance : 0;
      
// // // // // // //       // Get projects count if user is a creator
// // // // // // //       if (user.role === 'creator') {
// // // // // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // // // // //         userObj.projectsCount = projectsCount;
        
// // // // // // //         // Get actual projects for the user
// // // // // // //         const projects = await Project.find({ creatorId: user._id })
// // // // // // //           .select('title status currentFunding fundingGoal createdAt')
// // // // // // //           .sort({ createdAt: -1 })
// // // // // // //           .limit(3);
// // // // // // //         userObj.projects = projects;
// // // // // // //       } else {
// // // // // // //         userObj.projectsCount = 0;
// // // // // // //         userObj.projects = [];
// // // // // // //       }
      
// // // // // // //       // Get investments count if user is an investor
// // // // // // //       if (user.role === 'investor') {
// // // // // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // // // // //         userObj.investmentsCount = investmentsCount;
        
// // // // // // //         // Get actual investments for the user
// // // // // // //         const investments = await Investment.find({ investorId: user._id })
// // // // // // //           .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // // //           .sort({ createdAt: -1 })
// // // // // // //           .limit(3);
// // // // // // //         userObj.investments = investments;
// // // // // // //       } else {
// // // // // // //         userObj.investmentsCount = 0;
// // // // // // //         userObj.investments = [];
// // // // // // //       }
      
// // // // // // //       return userObj;
// // // // // // //     }));
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: {
// // // // // // //         users: enhancedUsers,
// // // // // // //         pagination: {
// // // // // // //           page: parseInt(page),
// // // // // // //           limit: parseInt(limit),
// // // // // // //           total,
// // // // // // //           pages: Math.ceil(total / limit)
// // // // // // //         }
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get users error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/users/:id
// // // // // // // // @desc    Get single user details
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const user = await User.findById(req.params.id).select('-password');
    
// // // // // // //     if (!user) {
// // // // // // //       return res.status(404).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'User not found' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     const userObj = user.toObject();
    
// // // // // // //     // Get user wallet if exists
// // // // // // //     const wallet = await Wallet.findOne({ userId: user._id });
// // // // // // //     userObj.walletBalance = wallet ? wallet.balance : 0;
    
// // // // // // //     // Get user transactions
// // // // // // //     const transactions = await Transaction.find({
// // // // // // //       $or: [
// // // // // // //         { fromUserId: user._id },
// // // // // // //         { toUserId: user._id }
// // // // // // //       ]
// // // // // // //     })
// // // // // // //     .sort({ createdAt: -1 })
// // // // // // //     .limit(10);
    
// // // // // // //     userObj.transactions = transactions;
    
// // // // // // //     // Get projects if user is a creator
// // // // // // //     if (user.role === 'creator') {
// // // // // // //       const projects = await Project.find({ creatorId: user._id })
// // // // // // //         .select('title status currentFunding fundingGoal createdAt')
// // // // // // //         .sort({ createdAt: -1 });
// // // // // // //       userObj.projects = projects;
// // // // // // //     } else {
// // // // // // //       userObj.projects = [];
// // // // // // //     }
    
// // // // // // //     // Get investments if user is an investor
// // // // // // //     if (user.role === 'investor') {
// // // // // // //       const investments = await Investment.find({ investorId: user._id })
// // // // // // //         .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // // //         .sort({ createdAt: -1 });
// // // // // // //       userObj.investments = investments;
// // // // // // //     } else {
// // // // // // //       userObj.investments = [];
// // // // // // //     }
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: userObj
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get user error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   PUT /api/admin/users/:id/status
// // // // // // // // @desc    Update user status (active/inactive)
// // // // // // // // @access  Private/Admin
// // // // // // // router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { isActive } = req.body;
    
// // // // // // //     const user = await User.findByIdAndUpdate(
// // // // // // //       req.params.id,
// // // // // // //       { isActive },
// // // // // // //       { new: true }
// // // // // // //     );
    
// // // // // // //     if (!user) {
// // // // // // //       return res.status(404).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'User not found' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: user
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Update user status error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   PUT /api/admin/users/:id/role
// // // // // // // // @desc    Update user role
// // // // // // // // @access  Private/Admin
// // // // // // // router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { role } = req.body;
    
// // // // // // //     const user = await User.findByIdAndUpdate(
// // // // // // //       req.params.id,
// // // // // // //       { role },
// // // // // // //       { new: true }
// // // // // // //     );
    
// // // // // // //     if (!user) {
// // // // // // //       return res.status(404).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'User not found' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: user
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Update user role error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   POST /api/admin/users/:id/fund-wallet
// // // // // // // // @desc    Fund user wallet (admin only)
// // // // // // // // @access  Private/Admin
// // // // // // // router.post('/users/:id/fund-wallet', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { amount } = req.body;
    
// // // // // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // // // //       return res.status(400).json({
// // // // // // //         success: false,
// // // // // // //         message: 'Please provide a valid amount'
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Find or create wallet
// // // // // // //     let wallet = await Wallet.findOne({ userId: req.params.id });
    
// // // // // // //     if (!wallet) {
// // // // // // //       wallet = new Wallet({
// // // // // // //         userId: req.params.id,
// // // // // // //         balance: 0
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Update wallet balance
// // // // // // //     wallet.balance += parseFloat(amount);
// // // // // // //     wallet.updatedAt = Date.now();
// // // // // // //     await wallet.save();
    
// // // // // // //     // Create transaction record
// // // // // // //     const transaction = new Transaction({
// // // // // // //       type: 'deposit',
// // // // // // //       amount: parseFloat(amount),
// // // // // // //       fromUserId: null, // System deposit
// // // // // // //       toUserId: req.params.id,
// // // // // // //       status: 'completed',
// // // // // // //       description: `Wallet funded by admin: ${req.user.name}`,
// // // // // // //       paymentMethod: 'wallet',
// // // // // // //       processedAt: Date.now()
// // // // // // //     });
    
// // // // // // //     await transaction.save();
    
// // // // // // //     // Get user details for notification
// // // // // // //     const user = await User.findById(req.params.id);
    
// // // // // // //     // Create notification for user
// // // // // // //     await Notification.create({
// // // // // // //       userId: req.params.id,
// // // // // // //       type: 'wallet_funded',
// // // // // // //       title: 'Wallet Funded',
// // // // // // //       message: `Your wallet has been funded with ${formatCurrency(parseFloat(amount))} by admin`,
// // // // // // //       data: { 
// // // // // // //         amount: parseFloat(amount),
// // // // // // //         transactionId: transaction._id
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       message: 'Wallet funded successfully',
// // // // // // //       data: {
// // // // // // //         balance: wallet.balance,
// // // // // // //         transactionId: transaction._id
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Fund wallet error:', error);
// // // // // // //     res.status(500).json({
// // // // // // //       success: false,
// // // // // // //       message: 'Server error'
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/projects
// // // // // // // // @desc    Get all projects with pagination and filtering
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // // // // //     console.log('Query params:', req.query);
    
// // // // // // //     const { 
// // // // // // //       page = 1, 
// // // // // // //       limit = 10, 
// // // // // // //       status, 
// // // // // // //       category, 
// // // // // // //       search,
// // // // // // //       sortBy = 'createdAt',
// // // // // // //       sortOrder = 'desc'
// // // // // // //     } = req.query;
    
// // // // // // //     const query = {};
    
// // // // // // //     // Filter by status
// // // // // // //     if (status && status !== 'all') {
// // // // // // //       query.status = status;
// // // // // // //       console.log('Filtering by status:', status);
// // // // // // //     }
    
// // // // // // //     // Filter by category
// // // // // // //     if (category) {
// // // // // // //       query.category = category;
// // // // // // //     }
    
// // // // // // //     // Search functionality
// // // // // // //     if (search) {
// // // // // // //       query.$or = [
// // // // // // //         { title: { $regex: search, $options: 'i' } },
// // // // // // //         { description: { $regex: search, $options: 'i' } }
// // // // // // //       ];
// // // // // // //     }
    
// // // // // // //     console.log('MongoDB query:', query);
    
// // // // // // //     const sortOptions = {};
// // // // // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // // // // //     console.log('Sort options:', sortOptions);
    
// // // // // // //     const projects = await Project.find(query)
// // // // // // //       .populate('creatorId', 'name email')
// // // // // // //       .sort(sortOptions)
// // // // // // //       .limit(limit * 1)
// // // // // // //       .skip((page - 1) * limit);
    
// // // // // // //     const total = await Project.countDocuments(query);
    
// // // // // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // // // // //     // Get project statistics
// // // // // // //     const projectStats = {
// // // // // // //       total: total,
// // // // // // //       byStatus: {
// // // // // // //         pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // //         approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // //         active: await Project.countDocuments({ status: 'active' }),
// // // // // // //         completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // //         failed: await Project.countDocuments({ status: 'failed' })
// // // // // // //       }
// // // // // // //     };
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: {
// // // // // // //         projects,
// // // // // // //         projectStats,
// // // // // // //         pagination: {
// // // // // // //           page: parseInt(page),
// // // // // // //           limit: parseInt(limit),
// // // // // // //           total,
// // // // // // //           pages: Math.ceil(total / limit)
// // // // // // //         }
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get projects error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   PUT /api/admin/projects/:id/status
// // // // // // // // @desc    Update project status and set 2-month funding period on approval
// // // // // // // // @access  Private/Admin
// // // // // // // router.put('/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { status, adminNotes } = req.body;

// // // // // // //     // Validate status
// // // // // // //     const validStatuses = ['draft', 'pending', 'approved', 'active', 'completed', 'failed', 'cancelled'];
// // // // // // //     if (!validStatuses.includes(status)) {
// // // // // // //       console.log('Project status update failed: Invalid status', status);
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Invalid status provided' 
// // // // // // //       });
// // // // // // //     }

// // // // // // //     const project = await Project.findById(req.params.id).populate('creatorId', 'name email');
// // // // // // //     if (!project) {
// // // // // // //       console.log('Project status update failed: Project not found', req.params.id);
// // // // // // //       return res.status(404).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Project not found' 
// // // // // // //       });
// // // // // // //     }

// // // // // // //     // Check if project can be updated to the requested status
// // // // // // //     if (project.status === 'completed' || project.status === 'failed' || project.status === 'cancelled') {
// // // // // // //       console.log('Project status update failed: Project is in final state', project.status);
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Cannot update status of completed, failed, or cancelled projects' 
// // // // // // //       });
// // // // // // //     }

// // // // // // //     const update = { status };
// // // // // // //     if (status === 'approved') {
// // // // // // //       const today = new Date();
// // // // // // //       update.approvedAt = today;
// // // // // // //       update.publishedAt = today;
// // // // // // //       // Set endDate to 2 months from approval date
// // // // // // //       const endDate = new Date(today);
// // // // // // //       endDate.setMonth(today.getMonth() + 2);
// // // // // // //       update['duration.endDate'] = endDate;
// // // // // // //       update.status = 'active'; // Move directly to active for funding
// // // // // // //     }
// // // // // // //     if (status === 'rejected') {
// // // // // // //       update.adminNotes = adminNotes || '';
// // // // // // //     }

// // // // // // //     const updatedProject = await Project.findByIdAndUpdate(
// // // // // // //       req.params.id,
// // // // // // //       { $set: update },
// // // // // // //       { new: true }
// // // // // // //     ).populate('creatorId', 'name email');

// // // // // // //     // Create notification for creator
// // // // // // //     await Notification.create({
// // // // // // //       userId: updatedProject.creatorId._id,
// // // // // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // // // // //       title: `Project ${status}`,
// // // // // // //       message: `Your project "${updatedProject.title}" has been ${status}${status === 'approved' ? ' and is now open for funding for 2 months' : ''}${status === 'rejected' && adminNotes ? `: ${adminNotes}` : ''}`,
// // // // // // //       data: { projectId: updatedProject._id, newStatus: status }
// // // // // // //     });

// // // // // // //     console.log(`Project ${updatedProject._id} status updated to ${status}`);
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: updatedProject
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Update project status error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/milestones
// // // // // // // // @desc    Get all milestone requests
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/milestones', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { page = 1, limit = 10, status } = req.query;
    
// // // // // // //     const query = {};
    
// // // // // // //     // Filter by status
// // // // // // //     if (status && status !== 'all') {
// // // // // // //       query.status = status;
// // // // // // //     }
    
// // // // // // //     const milestones = await MilestoneRelease.find(query)
// // // // // // //       .populate('creatorId', 'name email')
// // // // // // //       .populate('projectId', 'title')
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .limit(limit * 1)
// // // // // // //       .skip((page - 1) * limit);
    
// // // // // // //     const total = await MilestoneRelease.countDocuments(query);
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: {
// // // // // // //         milestones,
// // // // // // //         pagination: {
// // // // // // //           page: parseInt(page),
// // // // // // //           limit: parseInt(limit),
// // // // // // //           total,
// // // // // // //           pages: Math.ceil(total / limit)
// // // // // // //         }
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get milestones error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   POST /api/admin/milestones/:id/release
// // // // // // // // @desc    Release milestone payment to creator
// // // // // // // // @access  Private/Admin
// // // // // // // router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // // // //     if (!milestone) {
// // // // // // //       return res.status(404).json({
// // // // // // //         success: false,
// // // // // // //         message: 'Milestone not found'
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     if (milestone.status !== 'pending') {
// // // // // // //       return res.status(400).json({
// // // // // // //         success: false,
// // // // // // //         message: 'Milestone is not pending'
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     const project = await Project.findById(milestone.projectId);
// // // // // // //     if (!project) {
// // // // // // //       return res.status(404).json({
// // // // // // //         success: false,
// // // // // // //         message: 'Project not found'
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Get creator's wallet
// // // // // // //     let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
// // // // // // //     if (!creatorWallet) {
// // // // // // //       creatorWallet = new Wallet({
// // // // // // //         userId: project.creatorId,
// // // // // // //         balance: 0
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Add milestone amount to creator's wallet
// // // // // // //     creatorWallet.balance += milestone.amount;
// // // // // // //     creatorWallet.updatedAt = Date.now();
// // // // // // //     await creatorWallet.save();
    
// // // // // // //     // Update milestone status
// // // // // // //     milestone.status = 'approved';
// // // // // // //     milestone.reviewedBy = req.user.id;
// // // // // // //     milestone.reviewedAt = Date.now();
// // // // // // //     await milestone.save();
    
// // // // // // //     // Create transaction record
// // // // // // //     const transaction = new Transaction({
// // // // // // //       type: 'milestone_release',
// // // // // // //       amount: milestone.amount,
// // // // // // //       fromUserId: null, // System release
// // // // // // //       toUserId: project.creatorId,
// // // // // // //       projectId: project._id,
// // // // // // //       status: 'completed',
// // // // // // //       description: `Milestone release for project: ${project.title}`,
// // // // // // //       paymentMethod: 'wallet',
// // // // // // //       processedAt: Date.now()
// // // // // // //     });
    
// // // // // // //     await transaction.save();
    
// // // // // // //     // Create notification for creator
// // // // // // //     await Notification.create({
// // // // // // //       userId: project.creatorId,
// // // // // // //       type: 'milestone_approved',
// // // // // // //       title: 'Milestone Approved',
// // // // // // //       message: `Your milestone for project "${project.title}" has been approved and funds released`,
// // // // // // //       data: { 
// // // // // // //         projectId: project._id, 
// // // // // // //         milestoneId: milestone._id, 
// // // // // // //         amount: milestone.amount 
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       message: 'Milestone released successfully',
// // // // // // //       data: {
// // // // // // //         milestoneId: milestone._id,
// // // // // // //         amount: milestone.amount,
// // // // // // //         creatorWalletBalance: creatorWallet.balance
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Release milestone error:', error);
// // // // // // //     res.status(500).json({
// // // // // // //       success: false,
// // // // // // //       message: 'Server error'
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   PUT /api/admin/milestones/:id/reject
// // // // // // // // @desc    Reject milestone request
// // // // // // // // @access  Private/Admin
// // // // // // // router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { feedback, rejectionReason } = req.body;
    
// // // // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // // // //     if (!milestone) {
// // // // // // //       return res.status(404).json({
// // // // // // //         success: false,
// // // // // // //         message: 'Milestone not found'
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     if (milestone.status !== 'pending') {
// // // // // // //       return res.status(400).json({
// // // // // // //         success: false,
// // // // // // //         message: 'Milestone is not pending'
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Update milestone status
// // // // // // //     milestone.status = 'rejected';
// // // // // // //     milestone.reviewedBy = req.user.id;
// // // // // // //     milestone.reviewedAt = Date.now();
// // // // // // //     milestone.feedback = feedback || '';
// // // // // // //     milestone.rejectionReason = rejectionReason || 'other';
// // // // // // //     await milestone.save();
    
// // // // // // //     const project = await Project.findById(milestone.projectId);
    
// // // // // // //     // Create notification for creator
// // // // // // //     await Notification.create({
// // // // // // //       userId: project.creatorId,
// // // // // // //       type: 'milestone_rejected',
// // // // // // //       title: 'Milestone Rejected',
// // // // // // //       message: `Your milestone for project "${project.title}" has been rejected`,
// // // // // // //       data: { 
// // // // // // //         projectId: project._id, 
// // // // // // //         milestoneId: milestone._id,
// // // // // // //         feedback: feedback || ''
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       message: 'Milestone rejected successfully',
// // // // // // //       data: milestone
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Reject milestone error:', error);
// // // // // // //     res.status(500).json({
// // // // // // //       success: false,
// // // // // // //       message: 'Server error'
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/transactions
// // // // // // // // @desc    Get all transactions with pagination and filtering
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/transactions', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { page = 1, limit = 10, type, userId, status } = req.query;
    
// // // // // // //     const query = {};
    
// // // // // // //     // Filter by type
// // // // // // //     if (type && type !== 'all') {
// // // // // // //       query.type = type;
// // // // // // //     }
    
// // // // // // //     // Filter by user
// // // // // // //     if (userId) {
// // // // // // //       query.$or = [
// // // // // // //         { fromUserId: userId },
// // // // // // //         { toUserId: userId }
// // // // // // //       ];
// // // // // // //     }
    
// // // // // // //     // Filter by status
// // // // // // //     if (status && status !== 'all') {
// // // // // // //       query.status = status;
// // // // // // //     }
    
// // // // // // //     const transactions = await Transaction.find(query)
// // // // // // //       .populate('fromUserId', 'name email')
// // // // // // //       .populate('toUserId', 'name email')
// // // // // // //       .populate('projectId', 'title')
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .limit(limit * 1)
// // // // // // //       .skip((page - 1) * limit);
    
// // // // // // //     const total = await Transaction.countDocuments(query);
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: {
// // // // // // //         transactions,
// // // // // // //         pagination: {
// // // // // // //           page: parseInt(page),
// // // // // // //           limit: parseInt(limit),
// // // // // // //           total,
// // // // // // //           pages: Math.ceil(total / limit)
// // // // // // //         }
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get transactions error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/wallets
// // // // // // // // @desc    Get all wallets with pagination and filtering
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/wallets', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
// // // // // // //     const query = {};
    
// // // // // // //     // Filter by balance range
// // // // // // //     if (minBalance !== undefined || maxBalance !== undefined) {
// // // // // // //       query.balance = {};
// // // // // // //       if (minBalance !== undefined) {
// // // // // // //         query.balance.$gte = parseFloat(minBalance);
// // // // // // //       }
// // // // // // //       if (maxBalance !== undefined) {
// // // // // // //         query.balance.$lte = parseFloat(maxBalance);
// // // // // // //       }
// // // // // // //     }
    
// // // // // // //     const wallets = await Wallet.find(query)
// // // // // // //       .populate('userId', 'name email role')
// // // // // // //       .sort({ balance: -1 })
// // // // // // //       .limit(limit * 1)
// // // // // // //       .skip((page - 1) * limit);
    
// // // // // // //     const total = await Wallet.countDocuments(query);
    
// // // // // // //     // Calculate total balance across all wallets
// // // // // // //     const totalBalance = await Wallet.aggregate([
// // // // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // // // //     ]);
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: {
// // // // // // //         wallets,
// // // // // // //         totalBalance: totalBalance[0]?.total || 0,
// // // // // // //         pagination: {
// // // // // // //           page: parseInt(page),
// // // // // // //           limit: parseInt(limit),
// // // // // // //           total,
// // // // // // //           pages: Math.ceil(total / limit)
// // // // // // //         }
// // // // // // //       }
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get wallets error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/test-projects
// // // // // // // // @desc    Test endpoint to check projects in database
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // // //     // Get all projects without filters
// // // // // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // // // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // // // // //     // Count by status
// // // // // // //     const statusCounts = {
// // // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // // //     };
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       message: 'Test endpoint',
// // // // // // //       data: {
// // // // // // //         totalProjects: allProjects.length,
// // // // // // //         statusCounts,
// // // // // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // // // // //         allProjects: allProjects.map(p => ({
// // // // // // //           id: p._id,
// // // // // // //           title: p.title,
// // // // // // //           status: p.status,
// // // // // // //           creator: p.creatorId?.name
// // // // // // //         }))
// // // // // // //       }
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Test endpoint error:', error);
// // // // // // //     res.status(500).json({
// // // // // // //       success: false,
// // // // // // //       message: 'Test endpoint failed',
// // // // // // //       error: error.message
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   GET /api/admin/notifications
// // // // // // // // @desc    Get admin notifications
// // // // // // // // @access  Private/Admin
// // // // // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const notifications = await Notification.find({ userId: req.user._id })
// // // // // // //       .sort({ createdAt: -1 })
// // // // // // //       .limit(50);
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: notifications
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get notifications error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // // // // @desc    Mark notification as read
// // // // // // // // @access  Private/Admin
// // // // // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const notification = await Notification.findByIdAndUpdate(
// // // // // // //       req.params.id,
// // // // // // //       { isRead: true },
// // // // // // //       { new: true }
// // // // // // //     );
    
// // // // // // //     if (!notification) {
// // // // // // //       return res.status(404).json({
// // // // // // //         success: false,
// // // // // // //         message: 'Notification not found'
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       message: 'Notification marked as read',
// // // // // // //       data: notification
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Mark notification as read error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @route   PUT /api/admin/notifications/read-all
// // // // // // // // @desc    Mark all notifications as read
// // // // // // // // @access  Private/Admin
// // // // // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // // // // //   try {
// // // // // // //     await Notification.updateMany(
// // // // // // //       { userId: req.user._id, isRead: false },
// // // // // // //       { isRead: true }
// // // // // // //     );
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       message: 'All notifications marked as read'
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Mark all notifications as read error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error' 
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // module.exports = router;




// // // // // // const express = require('express');
// // // // // // const router = express.Router();
// // // // // // const User = require('../models/user'); // Corrected path
// // // // // // const Project = require('../models/Project');
// // // // // // const Investment = require('../models/Investment');
// // // // // // const PlatformFee = require('../models/PlatformFee');
// // // // // // const Transaction = require('../models/Transaction');
// // // // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // // const Notification = require('../models/Notification');
// // // // // // const Wallet = require('../models/Wallet');
// // // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // // Helper function to format currency
// // // // // // function formatCurrency(amount) {
// // // // // //   return new Intl.NumberFormat('en-US', {
// // // // // //     style: 'currency',
// // // // // //     currency: 'USD',
// // // // // //     minimumFractionDigits: 0,
// // // // // //     maximumFractionDigits: 0,
// // // // // //   }).format(amount);
// // // // // // }

// // // // // // // @route   GET /api/admin/dashboard
// // // // // // // @desc    Get admin dashboard
// // // // // // // @access  Private/Admin
// // // // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // //     // Basic statistics
// // // // // //     const totalUsers = await User.countDocuments();
// // // // // //     const totalProjects = await Project.countDocuments();
// // // // // //     const totalInvestments = await Investment.countDocuments();
// // // // // //     const totalTransactions = await Transaction.countDocuments();
// // // // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // // // //     // Wallet statistics
// // // // // //     const totalWallets = await Wallet.countDocuments();
// // // // // //     const totalWalletBalance = await Wallet.aggregate([
// // // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // // //     ]);
    
// // // // // //     // Role-based user counts
// // // // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // // // //     // Project status counts
// // // // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
    
// // // // // //     // Investment statistics
// // // // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // // // //     ]);
    
// // // // // //     const totalProfitGenerated = await Investment.aggregate([
// // // // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // // // //     ]);
    
// // // // // //     const totalLossIncurred = await Investment.aggregate([
// // // // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // // // //     ]);
    
// // // // // //     // Platform fees
// // // // // //     const platformFees = await PlatformFee.find();
// // // // // //     const totalPlatformFees = await Transaction.aggregate([
// // // // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // // // //     ]);
    
// // // // // //     // Recent activities
// // // // // //     const recentUsers = await User.find()
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .limit(5)
// // // // // //       .select('name email role createdAt');
    
// // // // // //     const recentProjects = await Project.find()
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .populate('creatorId', 'name email')
// // // // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // // // //     const recentInvestments = await Investment.find()
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .populate('investorId', 'name email')
// // // // // //       .populate('projectId', 'title')
// // // // // //       .select('amount status createdAt');
    
// // // // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .populate('creatorId', 'name email')
// // // // // //       .populate('projectId', 'title');
    
// // // // // //     // Financial overview
// // // // // //     const financialOverview = {
// // // // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // // // //       totalWalletBalance: totalWalletBalance[0]?.total || 0,
// // // // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // // // //     };
    
// // // // // //     // Success metrics
// // // // // //     const successMetrics = {
// // // // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // // // //       userGrowthRate: 0, // Would calculate from time series data
// // // // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // // // //     };
    
// // // // // //     const dashboardData = {
// // // // // //       stats: {
// // // // // //         totalUsers,
// // // // // //         totalProjects,
// // // // // //         totalInvestments,
// // // // // //         totalTransactions,
// // // // // //         totalMilestoneRequests,
// // // // // //         totalWallets
// // // // // //       },
// // // // // //       userStats: {
// // // // // //         creators: creatorsCount,
// // // // // //         investors: investorsCount,
// // // // // //         admins: adminsCount,
// // // // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // // // //       },
// // // // // //       projectStats: {
// // // // // //         pending: pendingProjects,
// // // // // //         approved: approvedProjects,
// // // // // //         active: activeProjects,
// // // // // //         completed: completedProjects,
// // // // // //         failed: failedProjects
// // // // // //       },
// // // // // //       financialOverview,
// // // // // //       successMetrics,
// // // // // //       platformFees,
// // // // // //       recentActivities: {
// // // // // //         users: recentUsers,
// // // // // //         projects: recentProjects,
// // // // // //         investments: recentInvestments,
// // // // // //         milestoneRequests: pendingMilestoneRequests
// // // // // //       },
// // // // // //       alerts: {
// // // // // //         pendingProjects: pendingProjects,
// // // // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // // // //         failedProjects: failedProjects,
// // // // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // // // //       }
// // // // // //     };
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: dashboardData
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Admin dashboard error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/users
// // // // // // // @desc    Get all users with their project details
// // // // // // // @access  Private/Admin
// // // // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // // // //     const query = {};
    
// // // // // //     // Filter by role
// // // // // //     if (role && role !== 'all') {
// // // // // //       query.role = role;
// // // // // //     }
    
// // // // // //     // Search functionality
// // // // // //     if (search) {
// // // // // //       query.$or = [
// // // // // //         { name: { $regex: search, $options: 'i' } },
// // // // // //         { email: { $regex: search, $options: 'i' } }
// // // // // //       ];
// // // // // //     }
    
// // // // // //     const users = await User.find(query)
// // // // // //       .select('-password')
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .limit(limit * 1)
// // // // // //       .skip((page - 1) * limit);
    
// // // // // //     const total = await User.countDocuments(query);
    
// // // // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // // // //       const userObj = user.toObject();
      
// // // // // //       // Get user wallet if exists
// // // // // //       const wallet = await Wallet.findOne({ userId: user._id });
// // // // // //       userObj.walletBalance = wallet ? wallet.balance : 0;
      
// // // // // //       // Get projects count if user is a creator
// // // // // //       if (user.role === 'creator') {
// // // // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // // // //         userObj.projectsCount = projectsCount;
        
// // // // // //         // Get actual projects for the user
// // // // // //         const projects = await Project.find({ creatorId: user._id })
// // // // // //           .select('title status currentFunding fundingGoal createdAt')
// // // // // //           .sort({ createdAt: -1 })
// // // // // //           .limit(3);
// // // // // //         userObj.projects = projects;
// // // // // //       } else {
// // // // // //         userObj.projectsCount = 0;
// // // // // //         userObj.projects = [];
// // // // // //       }
      
// // // // // //       // Get investments count if user is an investor
// // // // // //       if (user.role === 'investor') {
// // // // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // // // //         userObj.investmentsCount = investmentsCount;
        
// // // // // //         // Get actual investments for the user
// // // // // //         const investments = await Investment.find({ investorId: user._id })
// // // // // //           .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // //           .sort({ createdAt: -1 })
// // // // // //           .limit(3);
// // // // // //         userObj.investments = investments;
// // // // // //       } else {
// // // // // //         userObj.investmentsCount = 0;
// // // // // //         userObj.investments = [];
// // // // // //       }
      
// // // // // //       return userObj;
// // // // // //     }));
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: {
// // // // // //         users: enhancedUsers,
// // // // // //         pagination: {
// // // // // //           page: parseInt(page),
// // // // // //           limit: parseInt(limit),
// // // // // //           total,
// // // // // //           pages: Math.ceil(total / limit)
// // // // // //         }
// // // // // //       }
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Get users error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/users/:id
// // // // // // // @desc    Get single user details
// // // // // // // @access  Private/Admin
// // // // // // router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const user = await User.findById(req.params.id).select('-password');
    
// // // // // //     if (!user) {
// // // // // //       return res.status(404).json({ 
// // // // // //         success: false,
// // // // // //         message: 'User not found' 
// // // // // //       });
// // // // // //     }
    
// // // // // //     const userObj = user.toObject();
    
// // // // // //     // Get user wallet if exists
// // // // // //     const wallet = await Wallet.findOne({ userId: user._id });
// // // // // //     userObj.walletBalance = wallet ? wallet.balance : 0;
    
// // // // // //     // Get user transactions
// // // // // //     const transactions = await Transaction.find({
// // // // // //       $or: [
// // // // // //         { fromUserId: user._id },
// // // // // //         { toUserId: user._id }
// // // // // //       ]
// // // // // //     })
// // // // // //     .sort({ createdAt: -1 })
// // // // // //     .limit(10);
    
// // // // // //     userObj.transactions = transactions;
    
// // // // // //     // Get projects if user is a creator
// // // // // //     if (user.role === 'creator') {
// // // // // //       const projects = await Project.find({ creatorId: user._id })
// // // // // //         .select('title status currentFunding fundingGoal createdAt')
// // // // // //         .sort({ createdAt: -1 });
// // // // // //       userObj.projects = projects;
// // // // // //     } else {
// // // // // //       userObj.projects = [];
// // // // // //     }
    
// // // // // //     // Get investments if user is an investor
// // // // // //     if (user.role === 'investor') {
// // // // // //       const investments = await Investment.find({ investorId: user._id })
// // // // // //         .populate('projectId', 'title status fundingGoal currentFunding')
// // // // // //         .sort({ createdAt: -1 });
// // // // // //       userObj.investments = investments;
// // // // // //     } else {
// // // // // //       userObj.investments = [];
// // // // // //     }
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: userObj
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Get user error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   PUT /api/admin/users/:id/status
// // // // // // // @desc    Update user status (active/inactive)
// // // // // // // @access  Private/Admin
// // // // // // router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { isActive } = req.body;
    
// // // // // //     const user = await User.findByIdAndUpdate(
// // // // // //       req.params.id,
// // // // // //       { isActive },
// // // // // //       { new: true }
// // // // // //     );
    
// // // // // //     if (!user) {
// // // // // //       return res.status(404).json({ 
// // // // // //         success: false,
// // // // // //         message: 'User not found' 
// // // // // //       });
// // // // // //     }
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: user
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error('Update user status error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   PUT /api/admin/users/:id/role
// // // // // // // @desc    Update user role
// // // // // // // @access  Private/Admin
// // // // // // router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { role } = req.body;
    
// // // // // //     const user = await User.findByIdAndUpdate(
// // // // // //       req.params.id,
// // // // // //       { role },
// // // // // //       { new: true }
// // // // // //     );
    
// // // // // //     if (!user) {
// // // // // //       return res.status(404).json({ 
// // // // // //         success: false,
// // // // // //         message: 'User not found' 
// // // // // //       });
// // // // // //     }
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: user
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error('Update user role error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   POST /api/admin/users/:id/fund-wallet
// // // // // // // @desc    Fund user wallet (admin only)
// // // // // // // @access  Private/Admin
// // // // // // router.post('/users/:id/fund-wallet', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { amount } = req.body;
    
// // // // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // // //       return res.status(400).json({
// // // // // //         success: false,
// // // // // //         message: 'Please provide a valid amount'
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Find or create wallet
// // // // // //     let wallet = await Wallet.findOne({ userId: req.params.id });
    
// // // // // //     if (!wallet) {
// // // // // //       wallet = new Wallet({
// // // // // //         userId: req.params.id,
// // // // // //         balance: 0
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Update wallet balance
// // // // // //     wallet.balance += parseFloat(amount);
// // // // // //     wallet.updatedAt = Date.now();
// // // // // //     await wallet.save();
    
// // // // // //     // Create transaction record
// // // // // //     const transaction = new Transaction({
// // // // // //       type: 'deposit',
// // // // // //       amount: parseFloat(amount),
// // // // // //       fromUserId: null, // System deposit
// // // // // //       toUserId: req.params.id,
// // // // // //       status: 'completed',
// // // // // //       description: `Wallet funded by admin: ${req.user.name}`,
// // // // // //       paymentMethod: 'wallet',
// // // // // //       processedAt: Date.now()
// // // // // //     });
    
// // // // // //     await transaction.save();
    
// // // // // //     // Get user details for notification
// // // // // //     const user = await User.findById(req.params.id);
    
// // // // // //     // Create notification for user
// // // // // //     await Notification.create({
// // // // // //       userId: req.params.id,
// // // // // //       type: 'wallet_funded',
// // // // // //       title: 'Wallet Funded',
// // // // // //       message: `Your wallet has been funded with ${formatCurrency(parseFloat(amount))} by admin`,
// // // // // //       data: { 
// // // // // //         amount: parseFloat(amount),
// // // // // //         transactionId: transaction._id
// // // // // //       }
// // // // // //     });
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       message: 'Wallet funded successfully',
// // // // // //       data: {
// // // // // //         balance: wallet.balance,
// // // // // //         transactionId: transaction._id
// // // // // //       }
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Fund wallet error:', error);
// // // // // //     res.status(500).json({
// // // // // //       success: false,
// // // // // //       message: 'Server error'
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/projects
// // // // // // // @desc    Get all projects with pagination and filtering
// // // // // // // @access  Private/Admin
// // // // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // // // //     console.log('Query params:', req.query);
    
// // // // // //     const { 
// // // // // //       page = 1, 
// // // // // //       limit = 10, 
// // // // // //       status, 
// // // // // //       category, 
// // // // // //       search,
// // // // // //       sortBy = 'createdAt',
// // // // // //       sortOrder = 'desc'
// // // // // //     } = req.query;
    
// // // // // //     const query = {};
    
// // // // // //     // Filter by status
// // // // // //     if (status && status !== 'all') {
// // // // // //       query.status = status;
// // // // // //       console.log('Filtering by status:', status);
// // // // // //     }
    
// // // // // //     // Filter by category
// // // // // //     if (category) {
// // // // // //       query.category = category;
// // // // // //     }
    
// // // // // //     // Search functionality
// // // // // //     if (search) {
// // // // // //       query.$or = [
// // // // // //         { title: { $regex: search, $options: 'i' } },
// // // // // //         { description: { $regex: search, $options: 'i' } }
// // // // // //       ];
// // // // // //     }
    
// // // // // //     console.log('MongoDB query:', query);
    
// // // // // //     const sortOptions = {};
// // // // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // // // //     console.log('Sort options:', sortOptions);
    
// // // // // //     const projects = await Project.find(query)
// // // // // //       .populate('creatorId', 'name email')
// // // // // //       .sort(sortOptions)
// // // // // //       .limit(limit * 1)
// // // // // //       .skip((page - 1) * limit);
    
// // // // // //     const total = await Project.countDocuments(query);
    
// // // // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // // // //     // Get project statistics
// // // // // //     const projectStats = {
// // // // // //       total: total,
// // // // // //       byStatus: {
// // // // // //         pending: await Project.countDocuments({ status: 'pending' }),
// // // // // //         approved: await Project.countDocuments({ status: 'approved' }),
// // // // // //         active: await Project.countDocuments({ status: 'active' }),
// // // // // //         completed: await Project.countDocuments({ status: 'completed' }),
// // // // // //         failed: await Project.countDocuments({ status: 'failed' })
// // // // // //       }
// // // // // //     };
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: {
// // // // // //         projects,
// // // // // //         projectStats,
// // // // // //         pagination: {
// // // // // //           page: parseInt(page),
// // // // // //           limit: parseInt(limit),
// // // // // //           total,
// // // // // //           pages: Math.ceil(total / limit)
// // // // // //         }
// // // // // //       }
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Get projects error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   PUT /api/admin/projects/:id/status
// // // // // // // @desc    Update project status and set 2-month funding period on approval
// // // // // // // @access  Private/Admin
// // // // // // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { status, adminNotes } = req.body;

// // // // // //     // Validate status
// // // // // //     const validStatuses = ['draft', 'pending', 'approved', 'active', 'completed', 'failed', 'cancelled'];
// // // // // //     if (!validStatuses.includes(status)) {
// // // // // //       console.log('Project status update failed: Invalid status', status);
// // // // // //       return res.status(400).json({ 
// // // // // //         success: false,
// // // // // //         message: 'Invalid status provided' 
// // // // // //       });
// // // // // //     }

// // // // // //     const project = await Project.findById(req.params.id).populate('creatorId', 'name email');
// // // // // //     if (!project) {
// // // // // //       console.log('Project status update failed: Project not found', req.params.id);
// // // // // //       return res.status(404).json({ 
// // // // // //         success: false,
// // // // // //         message: 'Project not found' 
// // // // // //       });
// // // // // //     }

// // // // // //     // Check if project can be updated to the requested status
// // // // // //     if (project.status === 'completed' || project.status === 'failed' || project.status === 'cancelled') {
// // // // // //       console.log('Project status update failed: Project is in final state', project.status);
// // // // // //       return res.status(400).json({ 
// // // // // //         success: false,
// // // // // //         message: 'Cannot update status of completed, failed, or cancelled projects' 
// // // // // //       });
// // // // // //     }

// // // // // //     const update = { status };
// // // // // //     if (status === 'approved') {
// // // // // //       const today = new Date();
// // // // // //       update.approvedAt = today;
// // // // // //       update.publishedAt = today;
// // // // // //       // Set endDate to 2 months from approval date
// // // // // //       const endDate = new Date(today);
// // // // // //       endDate.setMonth(today.getMonth() + 2);
// // // // // //       update['duration.endDate'] = endDate;
// // // // // //       update.status = 'active'; // Move directly to active for funding
// // // // // //     }
// // // // // //     if (status === 'rejected') {
// // // // // //       update.adminNotes = adminNotes || '';
// // // // // //     }

// // // // // //     const updatedProject = await Project.findByIdAndUpdate(
// // // // // //       req.params.id,
// // // // // //       { $set: update },
// // // // // //       { new: true }
// // // // // //     ).populate('creatorId', 'name email');

// // // // // //     // Create notification for creator
// // // // // //     await Notification.create({
// // // // // //       userId: updatedProject.creatorId._id,
// // // // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // // // //       title: `Project ${status}`,
// // // // // //       message: `Your project "${updatedProject.title}" has been ${status}${status === 'approved' ? ' and is now open for funding for 2 months' : ''}${status === 'rejected' && adminNotes ? `: ${adminNotes}` : ''}`,
// // // // // //       data: { projectId: updatedProject._id, newStatus: status }
// // // // // //     });

// // // // // //     console.log(`Project ${updatedProject._id} status updated to ${status}`);
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: updatedProject
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error('Update project status error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error',
// // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/milestones
// // // // // // // @desc    Get all milestone requests
// // // // // // // @access  Private/Admin
// // // // // // router.get('/milestones', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { page = 1, limit = 10, status } = req.query;
    
// // // // // //     const query = {};
    
// // // // // //     // Filter by status
// // // // // //     if (status && status !== 'all') {
// // // // // //       query.status = status;
// // // // // //     }
    
// // // // // //     const milestones = await MilestoneRelease.find(query)
// // // // // //       .populate('creatorId', 'name email')
// // // // // //       .populate('projectId', 'title')
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .limit(limit * 1)
// // // // // //       .skip((page - 1) * limit);
    
// // // // // //     const total = await MilestoneRelease.countDocuments(query);
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: {
// // // // // //         milestones,
// // // // // //         pagination: {
// // // // // //           page: parseInt(page),
// // // // // //           limit: parseInt(limit),
// // // // // //           total,
// // // // // //           pages: Math.ceil(total / limit)
// // // // // //         }
// // // // // //       }
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Get milestones error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   POST /api/admin/milestones/:id/release
// // // // // // // @desc    Release milestone payment to creator
// // // // // // // @access  Private/Admin
// // // // // // router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // // //     if (!milestone) {
// // // // // //       return res.status(404).json({
// // // // // //         success: false,
// // // // // //         message: 'Milestone not found'
// // // // // //       });
// // // // // //     }
    
// // // // // //     if (milestone.status !== 'pending') {
// // // // // //       return res.status(400).json({
// // // // // //         success: false,
// // // // // //         message: 'Milestone is not pending'
// // // // // //       });
// // // // // //     }
    
// // // // // //     const project = await Project.findById(milestone.projectId);
// // // // // //     if (!project) {
// // // // // //       return res.status(404).json({
// // // // // //         success: false,
// // // // // //         message: 'Project not found'
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Get creator's wallet
// // // // // //     let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
// // // // // //     if (!creatorWallet) {
// // // // // //       creatorWallet = new Wallet({
// // // // // //         userId: project.creatorId,
// // // // // //         balance: 0
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Add milestone amount to creator's wallet
// // // // // //     creatorWallet.balance += milestone.amount;
// // // // // //     creatorWallet.updatedAt = Date.now();
// // // // // //     await creatorWallet.save();
    
// // // // // //     // Update milestone status
// // // // // //     milestone.status = 'approved';
// // // // // //     milestone.reviewedBy = req.user.id;
// // // // // //     milestone.reviewedAt = Date.now();
// // // // // //     await milestone.save();
    
// // // // // //     // Create transaction record
// // // // // //     const transaction = new Transaction({
// // // // // //       type: 'milestone_release',
// // // // // //       amount: milestone.amount,
// // // // // //       fromUserId: null, // System release
// // // // // //       toUserId: project.creatorId,
// // // // // //       projectId: project._id,
// // // // // //       status: 'completed',
// // // // // //       description: `Milestone release for project: ${project.title}`,
// // // // // //       paymentMethod: 'wallet',
// // // // // //       processedAt: Date.now()
// // // // // //     });
    
// // // // // //     await transaction.save();
    
// // // // // //     // Create notification for creator
// // // // // //     await Notification.create({
// // // // // //       userId: project.creatorId,
// // // // // //       type: 'milestone_approved',
// // // // // //       title: 'Milestone Approved',
// // // // // //       message: `Your milestone for project "${project.title}" has been approved and funds released`,
// // // // // //       data: { 
// // // // // //         projectId: project._id, 
// // // // // //         milestoneId: milestone._id, 
// // // // // //         amount: milestone.amount 
// // // // // //       }
// // // // // //     });
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       message: 'Milestone released successfully',
// // // // // //       data: {
// // // // // //         milestoneId: milestone._id,
// // // // // //         amount: milestone.amount,
// // // // // //         creatorWalletBalance: creatorWallet.balance
// // // // // //       }
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Release milestone error:', error);
// // // // // //     res.status(500).json({
// // // // // //       success: false,
// // // // // //       message: 'Server error'
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   PUT /api/admin/milestones/:id/reject
// // // // // // // @desc    Reject milestone request
// // // // // // // @access  Private/Admin
// // // // // // router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { feedback, rejectionReason } = req.body;
    
// // // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // // //     if (!milestone) {
// // // // // //       return res.status(404).json({
// // // // // //         success: false,
// // // // // //         message: 'Milestone not found'
// // // // // //       });
// // // // // //     }
    
// // // // // //     if (milestone.status !== 'pending') {
// // // // // //       return res.status(400).json({
// // // // // //         success: false,
// // // // // //         message: 'Milestone is not pending'
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Update milestone status
// // // // // //     milestone.status = 'rejected';
// // // // // //     milestone.reviewedBy = req.user.id;
// // // // // //     milestone.reviewedAt = Date.now();
// // // // // //     milestone.feedback = feedback || '';
// // // // // //     milestone.rejectionReason = rejectionReason || 'other';
// // // // // //     await milestone.save();
    
// // // // // //     const project = await Project.findById(milestone.projectId);
    
// // // // // //     // Create notification for creator
// // // // // //     await Notification.create({
// // // // // //       userId: project.creatorId,
// // // // // //       type: 'milestone_rejected',
// // // // // //       title: 'Milestone Rejected',
// // // // // //       message: `Your milestone for project "${project.title}" has been rejected`,
// // // // // //       data: { 
// // // // // //         projectId: project._id, 
// // // // // //         milestoneId: milestone._id,
// // // // // //         feedback: feedback || ''
// // // // // //       }
// // // // // //     });
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       message: 'Milestone rejected successfully',
// // // // // //       data: milestone
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Reject milestone error:', error);
// // // // // //     res.status(500).json({
// // // // // //       success: false,
// // // // // //       message: 'Server error'
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/transactions
// // // // // // // @desc    Get all transactions with pagination and filtering
// // // // // // // @access  Private/Admin
// // // // // // router.get('/transactions', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { page = 1, limit = 10, type, userId, status } = req.query;
    
// // // // // //     const query = {};
    
// // // // // //     // Filter by type
// // // // // //     if (type && type !== 'all') {
// // // // // //       query.type = type;
// // // // // //     }
    
// // // // // //     // Filter by user
// // // // // //     if (userId) {
// // // // // //       query.$or = [
// // // // // //         { fromUserId: userId },
// // // // // //         { toUserId: userId }
// // // // // //       ];
// // // // // //     }
    
// // // // // //     // Filter by status
// // // // // //     if (status && status !== 'all') {
// // // // // //       query.status = status;
// // // // // //     }
    
// // // // // //     const transactions = await Transaction.find(query)
// // // // // //       .populate('fromUserId', 'name email')
// // // // // //       .populate('toUserId', 'name email')
// // // // // //       .populate('projectId', 'title')
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .limit(limit * 1)
// // // // // //       .skip((page - 1) * limit);
    
// // // // // //     const total = await Transaction.countDocuments(query);
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: {
// // // // // //         transactions,
// // // // // //         pagination: {
// // // // // //           page: parseInt(page),
// // // // // //           limit: parseInt(limit),
// // // // // //           total,
// // // // // //           pages: Math.ceil(total / limit)
// // // // // //         }
// // // // // //       }
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Get transactions error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/wallets
// // // // // // // @desc    Get all wallets with pagination and filtering
// // // // // // // @access  Private/Admin
// // // // // // router.get('/wallets', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
// // // // // //     const query = {};
    
// // // // // //     // Filter by balance range
// // // // // //     if (minBalance !== undefined || maxBalance !== undefined) {
// // // // // //       query.balance = {};
// // // // // //       if (minBalance !== undefined) {
// // // // // //         query.balance.$gte = parseFloat(minBalance);
// // // // // //       }
// // // // // //       if (maxBalance !== undefined) {
// // // // // //         query.balance.$lte = parseFloat(maxBalance);
// // // // // //       }
// // // // // //     }
    
// // // // // //     const wallets = await Wallet.find(query)
// // // // // //       .populate('userId', 'name email role')
// // // // // //       .sort({ balance: -1 })
// // // // // //       .limit(limit * 1)
// // // // // //       .skip((page - 1) * limit);
    
// // // // // //     const total = await Wallet.countDocuments(query);
    
// // // // // //     // Calculate total balance across all wallets
// // // // // //     const totalBalance = await Wallet.aggregate([
// // // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // // //     ]);
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: {
// // // // // //         wallets,
// // // // // //         totalBalance: totalBalance[0]?.total || 0,
// // // // // //         pagination: {
// // // // // //           page: parseInt(page),
// // // // // //           limit: parseInt(limit),
// // // // // //           total,
// // // // // //           pages: Math.ceil(total / limit)
// // // // // //         }
// // // // // //       }
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Get wallets error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/test-projects
// // // // // // // @desc    Test endpoint to check projects in database
// // // // // // // @access  Private/Admin
// // // // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // // //     // Get all projects without filters
// // // // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // // // //     // Count by status
// // // // // //     const statusCounts = {
// // // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // // //     };
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       message: 'Test endpoint',
// // // // // //       data: {
// // // // // //         totalProjects: allProjects.length,
// // // // // //         statusCounts,
// // // // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // // // //         allProjects: allProjects.map(p => ({
// // // // // //           id: p._id,
// // // // // //           title: p.title,
// // // // // //           status: p.status,
// // // // // //           creator: p.creatorId?.name
// // // // // //         }))
// // // // // //       }
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error('Test endpoint error:', error);
// // // // // //     res.status(500).json({
// // // // // //       success: false,
// // // // // //       message: 'Test endpoint failed',
// // // // // //       error: error.message
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   GET /api/admin/notifications
// // // // // // // @desc    Get admin notifications
// // // // // // // @access  Private/Admin
// // // // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const notifications = await Notification.find({ userId: req.user._id })
// // // // // //       .sort({ createdAt: -1 })
// // // // // //       .limit(50);
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: notifications
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error('Get notifications error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // // // @desc    Mark notification as read
// // // // // // // @access  Private/Admin
// // // // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     const notification = await Notification.findByIdAndUpdate(
// // // // // //       req.params.id,
// // // // // //       { isRead: true },
// // // // // //       { new: true }
// // // // // //     );
    
// // // // // //     if (!notification) {
// // // // // //       return res.status(404).json({
// // // // // //         success: false,
// // // // // //         message: 'Notification not found'
// // // // // //       });
// // // // // //     }
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       message: 'Notification marked as read',
// // // // // //       data: notification
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error('Mark notification as read error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @route   PUT /api/admin/notifications/read-all
// // // // // // // @desc    Mark all notifications as read
// // // // // // // @access  Private/Admin
// // // // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // // // //   try {
// // // // // //     await Notification.updateMany(
// // // // // //       { userId: req.user._id, isRead: false },
// // // // // //       { isRead: true }
// // // // // //     );
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       message: 'All notifications marked as read'
// // // // // //     });
// // // // // //   } catch (error) {
// // // // // //     console.error('Mark all notifications as read error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error' 
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // module.exports = router;
















// // // // // const express = require('express');
// // // // // const router = express.Router();
// // // // // const User = require('../models/user'); // Corrected path
// // // // // const Project = require('../models/Project');
// // // // // const Investment = require('../models/Investment');
// // // // // const PlatformFee = require('../models/PlatformFee');
// // // // // const Transaction = require('../models/Transaction');
// // // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // const Notification = require('../models/Notification');
// // // // // const Wallet = require('../models/Wallet');
// // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // Helper function to format currency
// // // // // function formatCurrency(amount) {
// // // // //   return new Intl.NumberFormat('en-US', {
// // // // //     style: 'currency',
// // // // //     currency: 'USD',
// // // // //     minimumFractionDigits: 0,
// // // // //     maximumFractionDigits: 0,
// // // // //   }).format(amount);
// // // // // }

// // // // // // @route   GET /api/admin/dashboard
// // // // // // @desc    Get admin dashboard
// // // // // // @access  Private/Admin
// // // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // //     // Basic statistics
// // // // //     const totalUsers = await User.countDocuments();
// // // // //     const totalProjects = await Project.countDocuments();
// // // // //     const totalInvestments = await Investment.countDocuments();
// // // // //     const totalTransactions = await Transaction.countDocuments();
// // // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // // //     // Wallet statistics
// // // // //     const totalWallets = await Wallet.countDocuments();
// // // // //     const totalWalletBalance = await Wallet.aggregate([
// // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // //     ]);
    
// // // // //     // Role-based user counts
// // // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // // //     // Project status counts
// // // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
    
// // // // //     // Investment statistics
// // // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // // //     ]);
    
// // // // //     const totalProfitGenerated = await Investment.aggregate([
// // // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // // //     ]);
    
// // // // //     const totalLossIncurred = await Investment.aggregate([
// // // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // // //     ]);
    
// // // // //     // Platform fees
// // // // //     const platformFees = await PlatformFee.find();
// // // // //     const totalPlatformFees = await Transaction.aggregate([
// // // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // // //     ]);
    
// // // // //     // Recent activities
// // // // //     const recentUsers = await User.find()
// // // // //       .sort({ createdAt: -1 })
// // // // //       .limit(5)
// // // // //       .select('name email role createdAt');
    
// // // // //     const recentProjects = await Project.find()
// // // // //       .sort({ createdAt: -1 })
// // // // //       .populate('creatorId', 'name email')
// // // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // // //     const recentInvestments = await Investment.find()
// // // // //       .sort({ createdAt: -1 })
// // // // //       .populate('investorId', 'name email')
// // // // //       .populate('projectId', 'title')
// // // // //       .select('amount status createdAt');
    
// // // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // // //       .sort({ createdAt: -1 })
// // // // //       .populate('creatorId', 'name email')
// // // // //       .populate('projectId', 'title');
    
// // // // //     // Financial overview
// // // // //     const financialOverview = {
// // // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // // //       totalWalletBalance: totalWalletBalance[0]?.total || 0,
// // // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // // //     };
    
// // // // //     // Success metrics
// // // // //     const successMetrics = {
// // // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // // //       userGrowthRate: 0, // Would calculate from time series data
// // // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // // //     };
    
// // // // //     const dashboardData = {
// // // // //       stats: {
// // // // //         totalUsers,
// // // // //         totalProjects,
// // // // //         totalInvestments,
// // // // //         totalTransactions,
// // // // //         totalMilestoneRequests,
// // // // //         totalWallets
// // // // //       },
// // // // //       userStats: {
// // // // //         creators: creatorsCount,
// // // // //         investors: investorsCount,
// // // // //         admins: adminsCount,
// // // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // // //       },
// // // // //       projectStats: {
// // // // //         pending: pendingProjects,
// // // // //         approved: approvedProjects,
// // // // //         active: activeProjects,
// // // // //         completed: completedProjects,
// // // // //         failed: failedProjects
// // // // //       },
// // // // //       financialOverview,
// // // // //       successMetrics,
// // // // //       platformFees,
// // // // //       recentActivities: {
// // // // //         users: recentUsers,
// // // // //         projects: recentProjects,
// // // // //         investments: recentInvestments,
// // // // //         milestoneRequests: pendingMilestoneRequests
// // // // //       },
// // // // //       alerts: {
// // // // //         pendingProjects: pendingProjects,
// // // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // // //         failedProjects: failedProjects,
// // // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // // //       }
// // // // //     };
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: dashboardData
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Admin dashboard error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/users
// // // // // // @desc    Get all users with their project details
// // // // // // @access  Private/Admin
// // // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // // //     const query = {};
    
// // // // //     // Filter by role
// // // // //     if (role && role !== 'all') {
// // // // //       query.role = role;
// // // // //     }
    
// // // // //     // Search functionality
// // // // //     if (search) {
// // // // //       query.$or = [
// // // // //         { name: { $regex: search, $options: 'i' } },
// // // // //         { email: { $regex: search, $options: 'i' } }
// // // // //       ];
// // // // //     }
    
// // // // //     const users = await User.find(query)
// // // // //       .select('-password')
// // // // //       .sort({ createdAt: -1 })
// // // // //       .limit(limit * 1)
// // // // //       .skip((page - 1) * limit);
    
// // // // //     const total = await User.countDocuments(query);
    
// // // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // // //       const userObj = user.toObject();
      
// // // // //       // Get user wallet if exists
// // // // //       const wallet = await Wallet.findOne({ userId: user._id });
// // // // //       userObj.walletBalance = wallet ? wallet.balance : 0;
      
// // // // //       // Get projects count if user is a creator
// // // // //       if (user.role === 'creator') {
// // // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // // //         userObj.projectsCount = projectsCount;
        
// // // // //         // Get actual projects for the user
// // // // //         const projects = await Project.find({ creatorId: user._id })
// // // // //           .select('title status currentFunding fundingGoal createdAt')
// // // // //           .sort({ createdAt: -1 })
// // // // //           .limit(3);
// // // // //         userObj.projects = projects;
// // // // //       } else {
// // // // //         userObj.projectsCount = 0;
// // // // //         userObj.projects = [];
// // // // //       }
      
// // // // //       // Get investments count if user is an investor
// // // // //       if (user.role === 'investor') {
// // // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // // //         userObj.investmentsCount = investmentsCount;
        
// // // // //         // Get actual investments for the user
// // // // //         const investments = await Investment.find({ investorId: user._id })
// // // // //           .populate('projectId', 'title status fundingGoal currentFunding')
// // // // //           .sort({ createdAt: -1 })
// // // // //           .limit(3);
// // // // //         userObj.investments = investments;
// // // // //       } else {
// // // // //         userObj.investmentsCount = 0;
// // // // //         userObj.investments = [];
// // // // //       }
      
// // // // //       return userObj;
// // // // //     }));
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         users: enhancedUsers,
// // // // //         pagination: {
// // // // //           page: parseInt(page),
// // // // //           limit: parseInt(limit),
// // // // //           total,
// // // // //           pages: Math.ceil(total / limit)
// // // // //         }
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get users error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/users/:id
// // // // // // @desc    Get single user details
// // // // // // @access  Private/Admin
// // // // // router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const user = await User.findById(req.params.id).select('-password');
    
// // // // //     if (!user) {
// // // // //       return res.status(404).json({ 
// // // // //         success: false,
// // // // //         message: 'User not found' 
// // // // //       });
// // // // //     }
    
// // // // //     const userObj = user.toObject();
    
// // // // //     // Get user wallet if exists
// // // // //     const wallet = await Wallet.findOne({ userId: user._id });
// // // // //     userObj.walletBalance = wallet ? wallet.balance : 0;
    
// // // // //     // Get user transactions
// // // // //     const transactions = await Transaction.find({
// // // // //       $or: [
// // // // //         { fromUserId: user._id },
// // // // //         { toUserId: user._id }
// // // // //       ]
// // // // //     })
// // // // //     .sort({ createdAt: -1 })
// // // // //     .limit(10);
    
// // // // //     userObj.transactions = transactions;
    
// // // // //     // Get projects if user is a creator
// // // // //     if (user.role === 'creator') {
// // // // //       const projects = await Project.find({ creatorId: user._id })
// // // // //         .select('title status currentFunding fundingGoal createdAt')
// // // // //         .sort({ createdAt: -1 });
// // // // //       userObj.projects = projects;
// // // // //     } else {
// // // // //       userObj.projects = [];
// // // // //     }
    
// // // // //     // Get investments if user is an investor
// // // // //     if (user.role === 'investor') {
// // // // //       const investments = await Investment.find({ investorId: user._id })
// // // // //         .populate('projectId', 'title status fundingGoal currentFunding')
// // // // //         .sort({ createdAt: -1 });
// // // // //       userObj.investments = investments;
// // // // //     } else {
// // // // //       userObj.investments = [];
// // // // //     }
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: userObj
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get user error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   PUT /api/admin/users/:id/status
// // // // // // @desc    Update user status (active/inactive)
// // // // // // @access  Private/Admin
// // // // // router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { isActive } = req.body;
    
// // // // //     const user = await User.findByIdAndUpdate(
// // // // //       req.params.id,
// // // // //       { isActive },
// // // // //       { new: true }
// // // // //     );
    
// // // // //     if (!user) {
// // // // //       return res.status(404).json({ 
// // // // //         success: false,
// // // // //         message: 'User not found' 
// // // // //       });
// // // // //     }
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: user
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Update user status error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   PUT /api/admin/users/:id/role
// // // // // // @desc    Update user role
// // // // // // @access  Private/Admin
// // // // // router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { role } = req.body;
    
// // // // //     const user = await User.findByIdAndUpdate(
// // // // //       req.params.id,
// // // // //       { role },
// // // // //       { new: true }
// // // // //     );
    
// // // // //     if (!user) {
// // // // //       return res.status(404).json({ 
// // // // //         success: false,
// // // // //         message: 'User not found' 
// // // // //       });
// // // // //     }
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: user
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Update user role error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   POST /api/admin/users/:id/fund-wallet
// // // // // // @desc    Fund user wallet (admin only)
// // // // // // @access  Private/Admin
// // // // // router.post('/users/:id/fund-wallet', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { amount } = req.body;
    
// // // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Please provide a valid amount'
// // // // //       });
// // // // //     }
    
// // // // //     // Find or create wallet
// // // // //     let wallet = await Wallet.findOne({ userId: req.params.id });
    
// // // // //     if (!wallet) {
// // // // //       wallet = new Wallet({
// // // // //         userId: req.params.id,
// // // // //         balance: 0
// // // // //       });
// // // // //     }
    
// // // // //     // Update wallet balance
// // // // //     wallet.balance += parseFloat(amount);
// // // // //     wallet.updatedAt = Date.now();
// // // // //     await wallet.save();
    
// // // // //     // Create transaction record
// // // // //     const transaction = new Transaction({
// // // // //       type: 'deposit',
// // // // //       amount: parseFloat(amount),
// // // // //       fromUserId: null, // System deposit
// // // // //       toUserId: req.params.id,
// // // // //       status: 'completed',
// // // // //       description: `Wallet funded by admin: ${req.user.name}`,
// // // // //       paymentMethod: 'wallet',
// // // // //       processedAt: Date.now()
// // // // //     });
    
// // // // //     await transaction.save();
    
// // // // //     // Get user details for notification
// // // // //     const user = await User.findById(req.params.id);
    
// // // // //     // Create notification for user
// // // // //     await Notification.create({
// // // // //       userId: req.params.id,
// // // // //       type: 'wallet_funded',
// // // // //       title: 'Wallet Funded',
// // // // //       message: `Your wallet has been funded with ${formatCurrency(parseFloat(amount))} by admin`,
// // // // //       data: { 
// // // // //         amount: parseFloat(amount),
// // // // //         transactionId: transaction._id
// // // // //       }
// // // // //     });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'Wallet funded successfully',
// // // // //       data: {
// // // // //         balance: wallet.balance,
// // // // //         transactionId: transaction._id
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Fund wallet error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/projects
// // // // // // @desc    Get all projects with pagination and filtering
// // // // // // @access  Private/Admin
// // // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // // //     console.log('Query params:', req.query);
    
// // // // //     const { 
// // // // //       page = 1, 
// // // // //       limit = 10, 
// // // // //       status, 
// // // // //       category, 
// // // // //       search,
// // // // //       sortBy = 'createdAt',
// // // // //       sortOrder = 'desc'
// // // // //     } = req.query;
    
// // // // //     const query = {};
    
// // // // //     // Filter by status
// // // // //     if (status && status !== 'all') {
// // // // //       query.status = status;
// // // // //       console.log('Filtering by status:', status);
// // // // //     }
    
// // // // //     // Filter by category
// // // // //     if (category) {
// // // // //       query.category = category;
// // // // //     }
    
// // // // //     // Search functionality
// // // // //     if (search) {
// // // // //       query.$or = [
// // // // //         { title: { $regex: search, $options: 'i' } },
// // // // //         { description: { $regex: search, $options: 'i' } }
// // // // //       ];
// // // // //     }
    
// // // // //     console.log('MongoDB query:', query);
    
// // // // //     const sortOptions = {};
// // // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // // //     console.log('Sort options:', sortOptions);
    
// // // // //     const projects = await Project.find(query)
// // // // //       .populate('creatorId', 'name email')
// // // // //       .sort(sortOptions)
// // // // //       .limit(limit * 1)
// // // // //       .skip((page - 1) * limit);
    
// // // // //     const total = await Project.countDocuments(query);
    
// // // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // // //     // Get project statistics
// // // // //     const projectStats = {
// // // // //       total: total,
// // // // //       byStatus: {
// // // // //         pending: await Project.countDocuments({ status: 'pending' }),
// // // // //         approved: await Project.countDocuments({ status: 'approved' }),
// // // // //         active: await Project.countDocuments({ status: 'active' }),
// // // // //         completed: await Project.countDocuments({ status: 'completed' }),
// // // // //         failed: await Project.countDocuments({ status: 'failed' })
// // // // //       }
// // // // //     };
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         projects,
// // // // //         projectStats,
// // // // //         pagination: {
// // // // //           page: parseInt(page),
// // // // //           limit: parseInt(limit),
// // // // //           total,
// // // // //           pages: Math.ceil(total / limit)
// // // // //         }
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get projects error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/projects/approved
// // // // // // @desc    Get all approved projects with investor details
// // // // // // @access  Private/Admin
// // // // // router.get('/projects/approved', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     console.log('Admin approved projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // //     const projects = await Project.find({ status: 'approved' })
// // // // //       .populate('creatorId', 'name email')
// // // // //       .sort({ createdAt: -1 });
    
// // // // //     // Get investments for each project
// // // // //     const projectsWithInvestors = await Promise.all(projects.map(async project => {
// // // // //       const investments = await Investment.find({ 
// // // // //         projectId: project._id, 
// // // // //         status: 'completed' 
// // // // //       })
// // // // //       .populate('investorId', 'name email');
      
// // // // //       const investors = investments.map(inv => ({
// // // // //         _id: inv.investorId._id,
// // // // //         name: inv.investorId.name,
// // // // //         email: inv.investorId.email,
// // // // //         amount: inv.amount,
// // // // //         investmentDate: inv.createdAt
// // // // //       }));
      
// // // // //       return {
// // // // //         ...project.toObject(),
// // // // //         investors,
// // // // //         investorsCount: investors.length,
// // // // //         fundingProgress: project.fundingGoal > 0 ? 
// // // // //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
// // // // //       };
// // // // //     }));
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: { projects: projectsWithInvestors }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get approved projects error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   PUT /api/admin/projects/:id/status
// // // // // // @desc    Update project status and set 2-month funding period on approval
// // // // // // @access  Private/Admin
// // // // // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { status, adminNotes } = req.body;

// // // // //     // Validate status
// // // // //     const validStatuses = ['draft', 'pending', 'approved', 'active', 'completed', 'failed', 'cancelled'];
// // // // //     if (!validStatuses.includes(status)) {
// // // // //       console.log('Project status update failed: Invalid status', status);
// // // // //       return res.status(400).json({ 
// // // // //         success: false,
// // // // //         message: 'Invalid status provided' 
// // // // //       });
// // // // //     }

// // // // //     const project = await Project.findById(req.params.id).populate('creatorId', 'name email');
// // // // //     if (!project) {
// // // // //       console.log('Project status update failed: Project not found', req.params.id);
// // // // //       return res.status(404).json({ 
// // // // //         success: false,
// // // // //         message: 'Project not found' 
// // // // //       });
// // // // //     }

// // // // //     // Check if project can be updated to the requested status
// // // // //     if (project.status === 'completed' || project.status === 'failed' || project.status === 'cancelled') {
// // // // //       console.log('Project status update failed: Project is in final state', project.status);
// // // // //       return res.status(400).json({ 
// // // // //         success: false,
// // // // //         message: 'Cannot update status of completed, failed, or cancelled projects' 
// // // // //       });
// // // // //     }

// // // // //     const update = { status };
// // // // //     if (status === 'approved') {
// // // // //       const today = new Date();
// // // // //       update.approvedAt = today;
// // // // //       update.publishedAt = today;
// // // // //       // Set endDate to 2 months from approval date
// // // // //       const endDate = new Date(today);
// // // // //       endDate.setMonth(today.getMonth() + 2);
// // // // //       update['duration.endDate'] = endDate;
// // // // //       // Keep status as 'approved' - don't change to 'active' yet
// // // // //     }
// // // // //     if (status === 'rejected') {
// // // // //       update.adminNotes = adminNotes || '';
// // // // //     }

// // // // //     const updatedProject = await Project.findByIdAndUpdate(
// // // // //       req.params.id,
// // // // //       { $set: update },
// // // // //       { new: true }
// // // // //     ).populate('creatorId', 'name email');

// // // // //     // Create notification for creator
// // // // //     await Notification.create({
// // // // //       userId: updatedProject.creatorId._id,
// // // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // // //       title: `Project ${status}`,
// // // // //       message: `Your project "${updatedProject.title}" has been ${status}${status === 'approved' ? ' and is now open for funding for 2 months' : ''}${status === 'rejected' && adminNotes ? `: ${adminNotes}` : ''}`,
// // // // //       data: { projectId: updatedProject._id, newStatus: status }
// // // // //     });

// // // // //     // If project is approved, create notifications for investors who might be interested
// // // // //     if (status === 'approved') {
// // // // //       // Find investors who might be interested based on their investment history
// // // // //       const interestedInvestors = await User.find({
// // // // //         role: 'investor',
// // // // //         $or: [
// // // // //           { 'investmentPreferences.categories': project.category },
// // // // //           { 'investmentPreferences.minAmount': { $lte: project.fundingGoal } }
// // // // //         ]
// // // // //       }).limit(50);
      
// // // // //       const investorNotifications = interestedInvestors.map(investor => ({
// // // // //         userId: investor._id,
// // // // //         type: 'new_investment_opportunity',
// // // // //         title: 'New Investment Opportunity',
// // // // //         message: `A new project "${project.title}" in ${project.category} has been approved and is open for investment.`,
// // // // //         data: { 
// // // // //           projectId: project._id,
// // // // //           category: project.category,
// // // // //           fundingGoal: project.fundingGoal
// // // // //         },
// // // // //         priority: 'medium',
// // // // //         actionRequired: false,
// // // // //         actionUrl: '/investor/opportunities'
// // // // //       }));
      
// // // // //       if (investorNotifications.length > 0) {
// // // // //         await Notification.insertMany(investorNotifications);
// // // // //       }
// // // // //     }

// // // // //     console.log(`Project ${updatedProject._id} status updated to ${status}`);
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: updatedProject
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Update project status error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error',
// // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   POST /api/admin/projects/:id/activate
// // // // // // @desc    Activate project when first milestone is completed or submitted
// // // // // // @access  Private/Admin
// // // // // router.post('/projects/:id/activate', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const project = await Project.findById(req.params.id);
    
// // // // //     if (!project) {
// // // // //       return res.status(404).json({
// // // // //         success: false,
// // // // //         message: 'Project not found'
// // // // //       });
// // // // //     }
    
// // // // //     if (project.status !== 'approved') {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Only approved projects can be activated'
// // // // //       });
// // // // //     }
    
// // // // //     // Update project status to active
// // // // //     const updatedProject = await Project.findByIdAndUpdate(
// // // // //       req.params.id,
// // // // //       { status: 'active' },
// // // // //       { new: true }
// // // // //     ).populate('creatorId', 'name email');
    
// // // // //     // Create notification for creator
// // // // //     await Notification.create({
// // // // //       userId: updatedProject.creatorId._id,
// // // // //       type: 'project_activated',
// // // // //       title: 'Project Activated',
// // // // //       message: `Your project "${updatedProject.title}" has been activated after completing the first milestone`,
// // // // //       data: { projectId: updatedProject._id }
// // // // //     });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: updatedProject
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Activate project error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/milestones
// // // // // // @desc    Get all milestone requests
// // // // // // @access  Private/Admin
// // // // // router.get('/milestones', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { page = 1, limit = 10, status } = req.query;
    
// // // // //     const query = {};
    
// // // // //     // Filter by status
// // // // //     if (status && status !== 'all') {
// // // // //       query.status = status;
// // // // //     }
    
// // // // //     const milestones = await MilestoneRelease.find(query)
// // // // //       .populate('creatorId', 'name email')
// // // // //       .populate('projectId', 'title')
// // // // //       .sort({ createdAt: -1 })
// // // // //       .limit(limit * 1)
// // // // //       .skip((page - 1) * limit);
    
// // // // //     const total = await MilestoneRelease.countDocuments(query);
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         milestones,
// // // // //         pagination: {
// // // // //           page: parseInt(page),
// // // // //           limit: parseInt(limit),
// // // // //           total,
// // // // //           pages: Math.ceil(total / limit)
// // // // //         }
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get milestones error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   POST /api/admin/milestones/:id/release
// // // // // // @desc    Release milestone payment to creator
// // // // // // @access  Private/Admin
// // // // // router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // //     if (!milestone) {
// // // // //       return res.status(404).json({
// // // // //         success: false,
// // // // //         message: 'Milestone not found'
// // // // //       });
// // // // //     }
    
// // // // //     if (milestone.status !== 'pending') {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Milestone is not pending'
// // // // //       });
// // // // //     }
    
// // // // //     const project = await Project.findById(milestone.projectId);
// // // // //     if (!project) {
// // // // //       return res.status(404).json({
// // // // //         success: false,
// // // // //         message: 'Project not found'
// // // // //       });
// // // // //     }
    
// // // // //     // Get creator's wallet
// // // // //     let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
// // // // //     if (!creatorWallet) {
// // // // //       creatorWallet = new Wallet({
// // // // //         userId: project.creatorId,
// // // // //         balance: 0
// // // // //       });
// // // // //     }
    
// // // // //     // Add milestone amount to creator's wallet
// // // // //     creatorWallet.balance += milestone.amount;
// // // // //     creatorWallet.updatedAt = Date.now();
// // // // //     await creatorWallet.save();
    
// // // // //     // Update milestone status
// // // // //     milestone.status = 'approved';
// // // // //     milestone.reviewedBy = req.user.id;
// // // // //     milestone.reviewedAt = Date.now();
// // // // //     await milestone.save();
    
// // // // //     // Create transaction record
// // // // //     const transaction = new Transaction({
// // // // //       type: 'milestone_release',
// // // // //       amount: milestone.amount,
// // // // //       fromUserId: null, // System release
// // // // //       toUserId: project.creatorId,
// // // // //       projectId: project._id,
// // // // //       status: 'completed',
// // // // //       description: `Milestone release for project: ${project.title}`,
// // // // //       paymentMethod: 'wallet',
// // // // //       processedAt: Date.now()
// // // // //     });
    
// // // // //     await transaction.save();
    
// // // // //     // Create notification for creator
// // // // //     await Notification.create({
// // // // //       userId: project.creatorId,
// // // // //       type: 'milestone_approved',
// // // // //       title: 'Milestone Approved',
// // // // //       message: `Your milestone for project "${project.title}" has been approved and funds released`,
// // // // //       data: { 
// // // // //         projectId: project._id, 
// // // // //         milestoneId: milestone._id, 
// // // // //         amount: milestone.amount 
// // // // //       }
// // // // //     });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'Milestone released successfully',
// // // // //       data: {
// // // // //         milestoneId: milestone._id,
// // // // //         amount: milestone.amount,
// // // // //         creatorWalletBalance: creatorWallet.balance
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Release milestone error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   PUT /api/admin/milestones/:id/reject
// // // // // // @desc    Reject milestone request
// // // // // // @access  Private/Admin
// // // // // router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { feedback, rejectionReason } = req.body;
    
// // // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // // //     if (!milestone) {
// // // // //       return res.status(404).json({
// // // // //         success: false,
// // // // //         message: 'Milestone not found'
// // // // //       });
// // // // //     }
    
// // // // //     if (milestone.status !== 'pending') {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Milestone is not pending'
// // // // //       });
// // // // //     }
    
// // // // //     // Update milestone status
// // // // //     milestone.status = 'rejected';
// // // // //     milestone.reviewedBy = req.user.id;
// // // // //     milestone.reviewedAt = Date.now();
// // // // //     milestone.feedback = feedback || '';
// // // // //     milestone.rejectionReason = rejectionReason || 'other';
// // // // //     await milestone.save();
    
// // // // //     const project = await Project.findById(milestone.projectId);
    
// // // // //     // Create notification for creator
// // // // //     await Notification.create({
// // // // //       userId: project.creatorId,
// // // // //       type: 'milestone_rejected',
// // // // //       title: 'Milestone Rejected',
// // // // //       message: `Your milestone for project "${project.title}" has been rejected`,
// // // // //       data: { 
// // // // //         projectId: project._id, 
// // // // //         milestoneId: milestone._id,
// // // // //         feedback: feedback || ''
// // // // //       }
// // // // //     });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'Milestone rejected successfully',
// // // // //       data: milestone
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Reject milestone error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/transactions
// // // // // // @desc    Get all transactions with pagination and filtering
// // // // // // @access  Private/Admin
// // // // // router.get('/transactions', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { page = 1, limit = 10, type, userId, status } = req.query;
    
// // // // //     const query = {};
    
// // // // //     // Filter by type
// // // // //     if (type && type !== 'all') {
// // // // //       query.type = type;
// // // // //     }
    
// // // // //     // Filter by user
// // // // //     if (userId) {
// // // // //       query.$or = [
// // // // //         { fromUserId: userId },
// // // // //         { toUserId: userId }
// // // // //       ];
// // // // //     }
    
// // // // //     // Filter by status
// // // // //     if (status && status !== 'all') {
// // // // //       query.status = status;
// // // // //     }
    
// // // // //     const transactions = await Transaction.find(query)
// // // // //       .populate('fromUserId', 'name email')
// // // // //       .populate('toUserId', 'name email')
// // // // //       .populate('projectId', 'title')
// // // // //       .sort({ createdAt: -1 })
// // // // //       .limit(limit * 1)
// // // // //       .skip((page - 1) * limit);
    
// // // // //     const total = await Transaction.countDocuments(query);
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         transactions,
// // // // //         pagination: {
// // // // //           page: parseInt(page),
// // // // //           limit: parseInt(limit),
// // // // //           total,
// // // // //           pages: Math.ceil(total / limit)
// // // // //         }
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get transactions error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/wallets
// // // // // // @desc    Get all wallets with pagination and filtering
// // // // // // @access  Private/Admin
// // // // // router.get('/wallets', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
// // // // //     const query = {};
    
// // // // //     // Filter by balance range
// // // // //     if (minBalance !== undefined || maxBalance !== undefined) {
// // // // //       query.balance = {};
// // // // //       if (minBalance !== undefined) {
// // // // //         query.balance.$gte = parseFloat(minBalance);
// // // // //       }
// // // // //       if (maxBalance !== undefined) {
// // // // //         query.balance.$lte = parseFloat(maxBalance);
// // // // //       }
// // // // //     }
    
// // // // //     const wallets = await Wallet.find(query)
// // // // //       .populate('userId', 'name email role')
// // // // //       .sort({ balance: -1 })
// // // // //       .limit(limit * 1)
// // // // //       .skip((page - 1) * limit);
    
// // // // //     const total = await Wallet.countDocuments(query);
    
// // // // //     // Calculate total balance across all wallets
// // // // //     const totalBalance = await Wallet.aggregate([
// // // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // // //     ]);
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         wallets,
// // // // //         totalBalance: totalBalance[0]?.total || 0,
// // // // //         pagination: {
// // // // //           page: parseInt(page),
// // // // //           limit: parseInt(limit),
// // // // //           total,
// // // // //           pages: Math.ceil(total / limit)
// // // // //         }
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get wallets error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/test-projects
// // // // // // @desc    Test endpoint to check projects in database
// // // // // // @access  Private/Admin
// // // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // //     // Get all projects without filters
// // // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // // //     // Count by status
// // // // //     const statusCounts = {
// // // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // // //       active: await Project.countDocuments({ status: 'active' }),
// // // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // // //       failed: await Project.countDocuments({ status: 'failed' })
// // // // //     };
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'Test endpoint',
// // // // //       data: {
// // // // //         totalProjects: allProjects.length,
// // // // //         statusCounts,
// // // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // // //         allProjects: allProjects.map(p => ({
// // // // //           id: p._id,
// // // // //           title: p.title,
// // // // //           status: p.status,
// // // // //           creator: p.creatorId?.name
// // // // //         }))
// // // // //       }
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Test endpoint error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Test endpoint failed',
// // // // //       error: error.message
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/admin/notifications
// // // // // // @desc    Get admin notifications
// // // // // // @access  Private/Admin
// // // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const notifications = await Notification.find({ userId: req.user._id })
// // // // //       .sort({ createdAt: -1 })
// // // // //       .limit(50);
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: notifications
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Get notifications error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // // @desc    Mark notification as read
// // // // // // @access  Private/Admin
// // // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     const notification = await Notification.findByIdAndUpdate(
// // // // //       req.params.id,
// // // // //       { isRead: true },
// // // // //       { new: true }
// // // // //     );
    
// // // // //     if (!notification) {
// // // // //       return res.status(404).json({
// // // // //         success: false,
// // // // //         message: 'Notification not found'
// // // // //       });
// // // // //     }
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'Notification marked as read',
// // // // //       data: notification
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Mark notification as read error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   PUT /api/admin/notifications/read-all
// // // // // // @desc    Mark all notifications as read
// // // // // // @access  Private/Admin
// // // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // // //   try {
// // // // //     await Notification.updateMany(
// // // // //       { userId: req.user._id, isRead: false },
// // // // //       { isRead: true }
// // // // //     );
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'All notifications marked as read'
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Mark all notifications as read error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // module.exports = router;













// // // // const express = require('express');
// // // // const router = express.Router();
// // // // const User = require('../models/user'); // Corrected path
// // // // const Project = require('../models/Project');
// // // // const Investment = require('../models/Investment');
// // // // const PlatformFee = require('../models/PlatformFee');
// // // // const Transaction = require('../models/Transaction');
// // // // const MilestoneRelease = require('../models/MilestoneRelease');
// // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // const Notification = require('../models/Notification');
// // // // const Wallet = require('../models/Wallet');
// // // // const { protect, authorize } = require('../middleware/auth');

// // // // // Helper function to format currency
// // // // function formatCurrency(amount) {
// // // //   return new Intl.NumberFormat('en-US', {
// // // //     style: 'currency',
// // // //     currency: 'USD',
// // // //     minimumFractionDigits: 0,
// // // //     maximumFractionDigits: 0,
// // // //   }).format(amount);
// // // // }

// // // // // @route   GET /api/admin/dashboard
// // // // // @desc    Get admin dashboard
// // // // // @access  Private/Admin
// // // // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // //     // Basic statistics
// // // //     const totalUsers = await User.countDocuments();
// // // //     const totalProjects = await Project.countDocuments();
// // // //     const totalInvestments = await Investment.countDocuments();
// // // //     const totalTransactions = await Transaction.countDocuments();
// // // //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// // // //     // Wallet statistics
// // // //     const totalWallets = await Wallet.countDocuments();
// // // //     const totalWalletBalance = await Wallet.aggregate([
// // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // //     ]);
    
// // // //     // Role-based user counts
// // // //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// // // //     const investorsCount = await User.countDocuments({ role: 'investor' });
// // // //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// // // //     // Project status counts
// // // //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// // // //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// // // //     const activeProjects = await Project.countDocuments({ status: 'active' });
// // // //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// // // //     const failedProjects = await Project.countDocuments({ status: 'failed' });
// // // //     const rejectedProjects = await Project.countDocuments({ status: 'rejected' });
    
// // // //     // Investment statistics
// // // //     const totalInvestmentAmount = await Investment.aggregate([
// // // //       { $group: { _id: null, total: { $sum: '$amount' } } }
// // // //     ]);
    
// // // //     const totalProfitGenerated = await Investment.aggregate([
// // // //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// // // //     ]);
    
// // // //     const totalLossIncurred = await Investment.aggregate([
// // // //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// // // //     ]);
    
// // // //     // Platform fees
// // // //     const platformFees = await PlatformFee.find();
// // // //     const totalPlatformFees = await Transaction.aggregate([
// // // //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// // // //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// // // //     ]);
    
// // // //     // Recent activities
// // // //     const recentUsers = await User.find()
// // // //       .sort({ createdAt: -1 })
// // // //       .limit(5)
// // // //       .select('name email role createdAt');
    
// // // //     const recentProjects = await Project.find()
// // // //       .sort({ createdAt: -1 })
// // // //       .populate('creatorId', 'name email')
// // // //       .select('title status fundingGoal currentFunding createdAt');
    
// // // //     const recentInvestments = await Investment.find()
// // // //       .sort({ createdAt: -1 })
// // // //       .populate('investorId', 'name email')
// // // //       .populate('projectId', 'title')
// // // //       .select('amount status createdAt');
    
// // // //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// // // //       .sort({ createdAt: -1 })
// // // //       .populate('creatorId', 'name email')
// // // //       .populate('projectId', 'title');
    
// // // //     // Financial overview
// // // //     const financialOverview = {
// // // //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// // // //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// // // //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// // // //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// // // //       totalWalletBalance: totalWalletBalance[0]?.total || 0,
// // // //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// // // //     };
    
// // // //     // Success metrics
// // // //     const successMetrics = {
// // // //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// // // //       averageInvestmentReturn: totalInvestments > 0 ? 
// // // //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// // // //       userGrowthRate: 0, // Would calculate from time series data
// // // //       platformHealth: 'Good' // Would calculate from various metrics
// // // //     };
    
// // // //     const dashboardData = {
// // // //       stats: {
// // // //         totalUsers,
// // // //         totalProjects,
// // // //         totalInvestments,
// // // //         totalTransactions,
// // // //         totalMilestoneRequests,
// // // //         totalWallets
// // // //       },
// // // //       userStats: {
// // // //         creators: creatorsCount,
// // // //         investors: investorsCount,
// // // //         admins: adminsCount,
// // // //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// // // //       },
// // // //       projectStats: {
// // // //         pending: pendingProjects,
// // // //         approved: approvedProjects,
// // // //         active: activeProjects,
// // // //         completed: completedProjects,
// // // //         failed: failedProjects,
// // // //         rejected: rejectedProjects
// // // //       },
// // // //       financialOverview,
// // // //       successMetrics,
// // // //       platformFees,
// // // //       recentActivities: {
// // // //         users: recentUsers,
// // // //         projects: recentProjects,
// // // //         investments: recentInvestments,
// // // //         milestoneRequests: pendingMilestoneRequests
// // // //       },
// // // //       alerts: {
// // // //         pendingProjects: pendingProjects,
// // // //         pendingMilestones: pendingMilestoneRequests.length,
// // // //         failedProjects: failedProjects,
// // // //         rejectedProjects: rejectedProjects,
// // // //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// // // //       }
// // // //     };
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: dashboardData
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Admin dashboard error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/users
// // // // // @desc    Get all users with their project details
// // // // // @access  Private/Admin
// // // // router.get('/users', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // //     const { page = 1, limit = 10, role, search } = req.query;
    
// // // //     const query = {};
    
// // // //     // Filter by role
// // // //     if (role && role !== 'all') {
// // // //       query.role = role;
// // // //     }
    
// // // //     // Search functionality
// // // //     if (search) {
// // // //       query.$or = [
// // // //         { name: { $regex: search, $options: 'i' } },
// // // //         { email: { $regex: search, $options: 'i' } }
// // // //       ];
// // // //     }
    
// // // //     const users = await User.find(query)
// // // //       .select('-password')
// // // //       .sort({ createdAt: -1 })
// // // //       .limit(limit * 1)
// // // //       .skip((page - 1) * limit);
    
// // // //     const total = await User.countDocuments(query);
    
// // // //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// // // //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// // // //       const userObj = user.toObject();
      
// // // //       // Get user wallet if exists
// // // //       const wallet = await Wallet.findOne({ userId: user._id });
// // // //       userObj.walletBalance = wallet ? wallet.balance : 0;
      
// // // //       // Get projects count if user is a creator
// // // //       if (user.role === 'creator') {
// // // //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// // // //         userObj.projectsCount = projectsCount;
        
// // // //         // Get actual projects for the user
// // // //         const projects = await Project.find({ creatorId: user._id })
// // // //           .select('title status currentFunding fundingGoal createdAt')
// // // //           .sort({ createdAt: -1 })
// // // //           .limit(3);
// // // //         userObj.projects = projects;
// // // //       } else {
// // // //         userObj.projectsCount = 0;
// // // //         userObj.projects = [];
// // // //       }
      
// // // //       // Get investments count if user is an investor
// // // //       if (user.role === 'investor') {
// // // //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// // // //         userObj.investmentsCount = investmentsCount;
        
// // // //         // Get actual investments for the user
// // // //         const investments = await Investment.find({ investorId: user._id })
// // // //           .populate('projectId', 'title status fundingGoal currentFunding')
// // // //           .sort({ createdAt: -1 })
// // // //           .limit(3);
// // // //         userObj.investments = investments;
// // // //       } else {
// // // //         userObj.investmentsCount = 0;
// // // //         userObj.investments = [];
// // // //       }
      
// // // //       return userObj;
// // // //     }));
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         users: enhancedUsers,
// // // //         pagination: {
// // // //           page: parseInt(page),
// // // //           limit: parseInt(limit),
// // // //           total,
// // // //           pages: Math.ceil(total / limit)
// // // //         }
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get users error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/users/:id
// // // // // @desc    Get single user details
// // // // // @access  Private/Admin
// // // // router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const user = await User.findById(req.params.id).select('-password');
    
// // // //     if (!user) {
// // // //       return res.status(404).json({ 
// // // //         success: false,
// // // //         message: 'User not found' 
// // // //       });
// // // //     }
    
// // // //     const userObj = user.toObject();
    
// // // //     // Get user wallet if exists
// // // //     const wallet = await Wallet.findOne({ userId: user._id });
// // // //     userObj.walletBalance = wallet ? wallet.balance : 0;
    
// // // //     // Get user transactions
// // // //     const transactions = await Transaction.find({
// // // //       $or: [
// // // //         { fromUserId: user._id },
// // // //         { toUserId: user._id }
// // // //       ]
// // // //     })
// // // //     .sort({ createdAt: -1 })
// // // //     .limit(10);
    
// // // //     userObj.transactions = transactions;
    
// // // //     // Get projects if user is a creator
// // // //     if (user.role === 'creator') {
// // // //       const projects = await Project.find({ creatorId: user._id })
// // // //         .select('title status currentFunding fundingGoal createdAt')
// // // //         .sort({ createdAt: -1 });
// // // //       userObj.projects = projects;
// // // //     } else {
// // // //       userObj.projects = [];
// // // //     }
    
// // // //     // Get investments if user is an investor
// // // //     if (user.role === 'investor') {
// // // //       const investments = await Investment.find({ investorId: user._id })
// // // //         .populate('projectId', 'title status fundingGoal currentFunding')
// // // //         .sort({ createdAt: -1 });
// // // //       userObj.investments = investments;
// // // //     } else {
// // // //       userObj.investments = [];
// // // //     }
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: userObj
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get user error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   PUT /api/admin/users/:id/status
// // // // // @desc    Update user status (active/inactive)
// // // // // @access  Private/Admin
// // // // router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { isActive } = req.body;
    
// // // //     const user = await User.findByIdAndUpdate(
// // // //       req.params.id,
// // // //       { isActive },
// // // //       { new: true }
// // // //     );
    
// // // //     if (!user) {
// // // //       return res.status(404).json({ 
// // // //         success: false,
// // // //         message: 'User not found' 
// // // //       });
// // // //     }
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: user
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Update user status error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   PUT /api/admin/users/:id/role
// // // // // @desc    Update user role
// // // // // @access  Private/Admin
// // // // router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { role } = req.body;
    
// // // //     const user = await User.findByIdAndUpdate(
// // // //       req.params.id,
// // // //       { role },
// // // //       { new: true }
// // // //     );
    
// // // //     if (!user) {
// // // //       return res.status(404).json({ 
// // // //         success: false,
// // // //         message: 'User not found' 
// // // //       });
// // // //     }
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: user
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Update user role error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   POST /api/admin/users/:id/fund-wallet
// // // // // @desc    Fund user wallet (admin only)
// // // // // @access  Private/Admin
// // // // router.post('/users/:id/fund-wallet', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { amount } = req.body;
    
// // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Please provide a valid amount'
// // // //       });
// // // //     }
    
// // // //     // Find or create wallet
// // // //     let wallet = await Wallet.findOne({ userId: req.params.id });
    
// // // //     if (!wallet) {
// // // //       wallet = new Wallet({
// // // //         userId: req.params.id,
// // // //         balance: 0
// // // //       });
// // // //     }
    
// // // //     // Update wallet balance
// // // //     wallet.balance += parseFloat(amount);
// // // //     wallet.updatedAt = Date.now();
// // // //     await wallet.save();
    
// // // //     // Create transaction record
// // // //     const transaction = new Transaction({
// // // //       type: 'deposit',
// // // //       amount: parseFloat(amount),
// // // //       fromUserId: null, // System deposit
// // // //       toUserId: req.params.id,
// // // //       status: 'completed',
// // // //       description: `Wallet funded by admin: ${req.user.name}`,
// // // //       paymentMethod: 'wallet',
// // // //       processedAt: Date.now()
// // // //     });
    
// // // //     await transaction.save();
    
// // // //     // Get user details for notification
// // // //     const user = await User.findById(req.params.id);
    
// // // //     // Create notification for user
// // // //     await Notification.create({
// // // //       userId: req.params.id,
// // // //       type: 'wallet_funded',
// // // //       title: 'Wallet Funded',
// // // //       message: `Your wallet has been funded with ${formatCurrency(parseFloat(amount))} by admin`,
// // // //       data: { 
// // // //         amount: parseFloat(amount),
// // // //         transactionId: transaction._id
// // // //       }
// // // //     });
    
// // // //     res.json({
// // // //       success: true,
// // // //       message: 'Wallet funded successfully',
// // // //       data: {
// // // //         balance: wallet.balance,
// // // //         transactionId: transaction._id
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Fund wallet error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error'
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/projects
// // // // // @desc    Get all projects with pagination and filtering
// // // // // @access  Private/Admin
// // // // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// // // //     console.log('Query params:', req.query);
    
// // // //     const { 
// // // //       page = 1, 
// // // //       limit = 10, 
// // // //       status, 
// // // //       category, 
// // // //       search,
// // // //       sortBy = 'createdAt',
// // // //       sortOrder = 'desc'
// // // //     } = req.query;
    
// // // //     const query = {};
    
// // // //     // Filter by status
// // // //     if (status && status !== 'all') {
// // // //       query.status = status;
// // // //       console.log('Filtering by status:', status);
// // // //     }
    
// // // //     // Filter by category
// // // //     if (category) {
// // // //       query.category = category;
// // // //     }
    
// // // //     // Search functionality
// // // //     if (search) {
// // // //       query.$or = [
// // // //         { title: { $regex: search, $options: 'i' } },
// // // //         { description: { $regex: search, $options: 'i' } }
// // // //       ];
// // // //     }
    
// // // //     console.log('MongoDB query:', query);
    
// // // //     const sortOptions = {};
// // // //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// // // //     console.log('Sort options:', sortOptions);
    
// // // //     const projects = await Project.find(query)
// // // //       .populate('creatorId', 'name email')
// // // //       .sort(sortOptions)
// // // //       .limit(limit * 1)
// // // //       .skip((page - 1) * limit);
    
// // // //     const total = await Project.countDocuments(query);
    
// // // //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// // // //     // Get project statistics
// // // //     const projectStats = {
// // // //       total: total,
// // // //       byStatus: {
// // // //         pending: await Project.countDocuments({ status: 'pending' }),
// // // //         approved: await Project.countDocuments({ status: 'approved' }),
// // // //         active: await Project.countDocuments({ status: 'active' }),
// // // //         completed: await Project.countDocuments({ status: 'completed' }),
// // // //         failed: await Project.countDocuments({ status: 'failed' }),
// // // //         rejected: await Project.countDocuments({ status: 'rejected' })
// // // //       }
// // // //     };
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         projects,
// // // //         projectStats,
// // // //         pagination: {
// // // //           page: parseInt(page),
// // // //           limit: parseInt(limit),
// // // //           total,
// // // //           pages: Math.ceil(total / limit)
// // // //         }
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get projects error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/projects/approved
// // // // // @desc    Get all approved projects with investor details
// // // // // @access  Private/Admin
// // // // router.get('/projects/approved', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     console.log('Admin approved projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // //     const projects = await Project.find({ status: 'approved' })
// // // //       .populate('creatorId', 'name email')
// // // //       .sort({ createdAt: -1 });
    
// // // //     // Get investments for each project
// // // //     const projectsWithInvestors = await Promise.all(projects.map(async project => {
// // // //       const investments = await Investment.find({ 
// // // //         projectId: project._id, 
// // // //         status: 'completed' 
// // // //       })
// // // //       .populate('investorId', 'name email');
      
// // // //       const investors = investments.map(inv => ({
// // // //         _id: inv.investorId._id,
// // // //         name: inv.investorId.name,
// // // //         email: inv.investorId.email,
// // // //         amount: inv.amount,
// // // //         investmentDate: inv.createdAt
// // // //       }));
      
// // // //       return {
// // // //         ...project.toObject(),
// // // //         investors,
// // // //         investorsCount: investors.length,
// // // //         fundingProgress: project.fundingGoal > 0 ? 
// // // //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
// // // //       };
// // // //     }));
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: { projects: projectsWithInvestors }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get approved projects error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   PUT /api/admin/projects/:id/status
// // // // // @desc    Update project status and set 2-month funding period on approval
// // // // // @access  Private/Admin
// // // // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { status, adminNotes } = req.body;
// // // //     console.log('Received status update request:', { status, adminNotes });

// // // //     // Validate status
// // // //     const validStatuses = ['draft', 'pending', 'approved', 'active', 'completed','rejected', 'failed', 'cancelled'];
// // // //     if (!validStatuses.includes(status)) {
// // // //       console.log('Project status update failed: Invalid status', status);
// // // //       return res.status(400).json({ 
// // // //         success: false,
// // // //         message: 'Invalid status provided',
// // // //         receivedStatus: status,
// // // //         validStatuses
// // // //       });
// // // //     }

// // // //     const project = await Project.findById(req.params.id).populate('creatorId', 'name email');
// // // //     if (!project) {
// // // //       console.log('Project status update failed: Project not found', req.params.id);
// // // //       return res.status(404).json({ 
// // // //         success: false,
// // // //         message: 'Project not found' 
// // // //       });
// // // //     }

// // // //     // Check if project can be updated to the requested status
// // // //     if (project.status === 'completed' || project.status === 'failed' || project.status === 'cancelled') {
// // // //       console.log('Project status update failed: Project is in final state', project.status);
// // // //       return res.status(400).json({ 
// // // //         success: false,
// // // //         message: 'Cannot update status of completed, failed, or cancelled projects' 
// // // //       });
// // // //     }

// // // //     const update = { status };
// // // //     if (status === 'approved') {
// // // //       const today = new Date();
// // // //       update.approvedAt = today;
// // // //       update.publishedAt = today;
// // // //       // Set endDate to 2 months from approval date
// // // //       const endDate = new Date(today);
// // // //       endDate.setMonth(today.getMonth() + 2);
// // // //       update['duration.endDate'] = endDate;
// // // //       // Keep status as 'approved' - don't change to 'active' yet
// // // //     }
// // // //     if (status === 'rejected') {
// // // //       update.adminNotes = adminNotes || '';
// // // //     }

// // // //     const updatedProject = await Project.findByIdAndUpdate(
// // // //       req.params.id,
// // // //       { $set: update },
// // // //       { new: true }
// // // //     ).populate('creatorId', 'name email');

// // // //     // Create notification for creator
// // // //     await Notification.create({
// // // //       userId: updatedProject.creatorId._id,
// // // //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// // // //       title: `Project ${status}`,
// // // //       message: `Your project "${updatedProject.title}" has been ${status}${status === 'approved' ? ' and is now open for funding for 2 months' : ''}${status === 'rejected' && adminNotes ? `: ${adminNotes}` : ''}`,
// // // //       data: { projectId: updatedProject._id, newStatus: status }
// // // //     });

// // // //     // If project is approved, create notifications for investors who might be interested
// // // //     if (status === 'approved') {
// // // //       // Find investors who might be interested based on their investment history
// // // //       const interestedInvestors = await User.find({
// // // //         role: 'investor',
// // // //         $or: [
// // // //           { 'investmentPreferences.categories': project.category },
// // // //           { 'investmentPreferences.minAmount': { $lte: project.fundingGoal } }
// // // //         ]
// // // //       }).limit(50);
      
// // // //       const investorNotifications = interestedInvestors.map(investor => ({
// // // //         userId: investor._id,
// // // //         type: 'new_investment_opportunity',
// // // //         title: 'New Investment Opportunity',
// // // //         message: `A new project "${project.title}" in ${project.category} has been approved and is open for investment.`,
// // // //         data: { 
// // // //           projectId: project._id,
// // // //           category: project.category,
// // // //           fundingGoal: project.fundingGoal
// // // //         },
// // // //         priority: 'medium',
// // // //         actionRequired: false,
// // // //         actionUrl: '/investor/opportunities'
// // // //       }));
      
// // // //       if (investorNotifications.length > 0) {
// // // //         await Notification.insertMany(investorNotifications);
// // // //       }
// // // //     }

// // // //     console.log(`Project ${updatedProject._id} status updated to ${status}`);
// // // //     res.json({
// // // //       success: true,
// // // //       data: updatedProject
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Update project status error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error',
// // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // //     });
// // // //   }
// // // // });

// // // // // @route   POST /api/admin/projects/:id/activate
// // // // // @desc    Activate project when first milestone is completed or submitted
// // // // // @access  Private/Admin
// // // // router.post('/projects/:id/activate', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const project = await Project.findById(req.params.id);
    
// // // //     if (!project) {
// // // //       return res.status(404).json({
// // // //         success: false,
// // // //         message: 'Project not found'
// // // //       });
// // // //     }
    
// // // //     if (project.status !== 'approved') {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Only approved projects can be activated'
// // // //       });
// // // //     }
    
// // // //     // Update project status to active
// // // //     const updatedProject = await Project.findByIdAndUpdate(
// // // //       req.params.id,
// // // //       { status: 'active' },
// // // //       { new: true }
// // // //     ).populate('creatorId', 'name email');
    
// // // //     // Create notification for creator
// // // //     await Notification.create({
// // // //       userId: updatedProject.creatorId._id,
// // // //       type: 'project_activated',
// // // //       title: 'Project Activated',
// // // //       message: `Your project "${updatedProject.title}" has been activated after completing the first milestone`,
// // // //       data: { projectId: updatedProject._id }
// // // //     });
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: updatedProject
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Activate project error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error'
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/milestones
// // // // // @desc    Get all milestone requests
// // // // // @access  Private/Admin
// // // // router.get('/milestones', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { page = 1, limit = 10, status } = req.query;
    
// // // //     const query = {};
    
// // // //     // Filter by status
// // // //     if (status && status !== 'all') {
// // // //       query.status = status;
// // // //     }
    
// // // //     const milestones = await MilestoneRelease.find(query)
// // // //       .populate('creatorId', 'name email')
// // // //       .populate('projectId', 'title')
// // // //       .sort({ createdAt: -1 })
// // // //       .limit(limit * 1)
// // // //       .skip((page - 1) * limit);
    
// // // //     const total = await MilestoneRelease.countDocuments(query);
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         milestones,
// // // //         pagination: {
// // // //           page: parseInt(page),
// // // //           limit: parseInt(limit),
// // // //           total,
// // // //           pages: Math.ceil(total / limit)
// // // //         }
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get milestones error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   POST /api/admin/milestones/:id/release
// // // // // @desc    Release milestone payment to creator
// // // // // @access  Private/Admin
// // // // router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // //     if (!milestone) {
// // // //       return res.status(404).json({
// // // //         success: false,
// // // //         message: 'Milestone not found'
// // // //       });
// // // //     }
    
// // // //     if (milestone.status !== 'pending') {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Milestone is not pending'
// // // //       });
// // // //     }
    
// // // //     const project = await Project.findById(milestone.projectId);
// // // //     if (!project) {
// // // //       return res.status(404).json({
// // // //         success: false,
// // // //         message: 'Project not found'
// // // //       });
// // // //     }
    
// // // //     // Get creator's wallet
// // // //     let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
// // // //     if (!creatorWallet) {
// // // //       creatorWallet = new Wallet({
// // // //         userId: project.creatorId,
// // // //         balance: 0
// // // //       });
// // // //     }
    
// // // //     // Add milestone amount to creator's wallet
// // // //     creatorWallet.balance += milestone.amount;
// // // //     creatorWallet.updatedAt = Date.now();
// // // //     await creatorWallet.save();
    
// // // //     // Update milestone status
// // // //     milestone.status = 'approved';
// // // //     milestone.reviewedBy = req.user.id;
// // // //     milestone.reviewedAt = Date.now();
// // // //     await milestone.save();
    
// // // //     // Create transaction record
// // // //     const transaction = new Transaction({
// // // //       type: 'milestone_release',
// // // //       amount: milestone.amount,
// // // //       fromUserId: null, // System release
// // // //       toUserId: project.creatorId,
// // // //       projectId: project._id,
// // // //       status: 'completed',
// // // //       description: `Milestone release for project: ${project.title}`,
// // // //       paymentMethod: 'wallet',
// // // //       processedAt: Date.now()
// // // //     });
    
// // // //     await transaction.save();
    
// // // //     // Create notification for creator
// // // //     await Notification.create({
// // // //       userId: project.creatorId,
// // // //       type: 'milestone_approved',
// // // //       title: 'Milestone Approved',
// // // //       message: `Your milestone for project "${project.title}" has been approved and funds released`,
// // // //       data: { 
// // // //         projectId: project._id, 
// // // //         milestoneId: milestone._id, 
// // // //         amount: milestone.amount 
// // // //       }
// // // //     });
    
// // // //     res.json({
// // // //       success: true,
// // // //       message: 'Milestone released successfully',
// // // //       data: {
// // // //         milestoneId: milestone._id,
// // // //         amount: milestone.amount,
// // // //         creatorWalletBalance: creatorWallet.balance
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Release milestone error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error'
// // // //     });
// // // //   }
// // // // });

// // // // // @route   PUT /api/admin/milestones/:id/reject
// // // // // @desc    Reject milestone request
// // // // // @access  Private/Admin
// // // // router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { feedback, rejectionReason } = req.body;
    
// // // //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// // // //     if (!milestone) {
// // // //       return res.status(404).json({
// // // //         success: false,
// // // //         message: 'Milestone not found'
// // // //       });
// // // //     }
    
// // // //     if (milestone.status !== 'pending') {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Milestone is not pending'
// // // //       });
// // // //     }
    
// // // //     // Update milestone status
// // // //     milestone.status = 'rejected';
// // // //     milestone.reviewedBy = req.user.id;
// // // //     milestone.reviewedAt = Date.now();
// // // //     milestone.feedback = feedback || '';
// // // //     milestone.rejectionReason = rejectionReason || 'other';
// // // //     await milestone.save();
    
// // // //     const project = await Project.findById(milestone.projectId);
    
// // // //     // Create notification for creator
// // // //     await Notification.create({
// // // //       userId: project.creatorId,
// // // //       type: 'milestone_rejected',
// // // //       title: 'Milestone Rejected',
// // // //       message: `Your milestone for project "${project.title}" has been rejected`,
// // // //       data: { 
// // // //         projectId: project._id, 
// // // //         milestoneId: milestone._id,
// // // //         feedback: feedback || ''
// // // //       }
// // // //     });
    
// // // //     res.json({
// // // //       success: true,
// // // //       message: 'Milestone rejected successfully',
// // // //       data: milestone
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Reject milestone error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error'
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/transactions
// // // // // @desc    Get all transactions with pagination and filtering
// // // // // @access  Private/Admin
// // // // router.get('/transactions', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { page = 1, limit = 10, type, userId, status } = req.query;
    
// // // //     const query = {};
    
// // // //     // Filter by type
// // // //     if (type && type !== 'all') {
// // // //       query.type = type;
// // // //     }
    
// // // //     // Filter by user
// // // //     if (userId) {
// // // //       query.$or = [
// // // //         { fromUserId: userId },
// // // //         { toUserId: userId }
// // // //       ];
// // // //     }
    
// // // //     // Filter by status
// // // //     if (status && status !== 'all') {
// // // //       query.status = status;
// // // //     }
    
// // // //     const transactions = await Transaction.find(query)
// // // //       .populate('fromUserId', 'name email')
// // // //       .populate('toUserId', 'name email')
// // // //       .populate('projectId', 'title')
// // // //       .sort({ createdAt: -1 })
// // // //       .limit(limit * 1)
// // // //       .skip((page - 1) * limit);
    
// // // //     const total = await Transaction.countDocuments(query);
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         transactions,
// // // //         pagination: {
// // // //           page: parseInt(page),
// // // //           limit: parseInt(limit),
// // // //           total,
// // // //           pages: Math.ceil(total / limit)
// // // //         }
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get transactions error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/wallets
// // // // // @desc    Get all wallets with pagination and filtering
// // // // // @access  Private/Admin
// // // // router.get('/wallets', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
// // // //     const query = {};
    
// // // //     // Filter by balance range
// // // //     if (minBalance !== undefined || maxBalance !== undefined) {
// // // //       query.balance = {};
// // // //       if (minBalance !== undefined) {
// // // //         query.balance.$gte = parseFloat(minBalance);
// // // //       }
// // // //       if (maxBalance !== undefined) {
// // // //         query.balance.$lte = parseFloat(maxBalance);
// // // //       }
// // // //     }
    
// // // //     const wallets = await Wallet.find(query)
// // // //       .populate('userId', 'name email role')
// // // //       .sort({ balance: -1 })
// // // //       .limit(limit * 1)
// // // //       .skip((page - 1) * limit);
    
// // // //     const total = await Wallet.countDocuments(query);
    
// // // //     // Calculate total balance across all wallets
// // // //     const totalBalance = await Wallet.aggregate([
// // // //       { $group: { _id: null, total: { $sum: '$balance' } } }
// // // //     ]);
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         wallets,
// // // //         totalBalance: totalBalance[0]?.total || 0,
// // // //         pagination: {
// // // //           page: parseInt(page),
// // // //           limit: parseInt(limit),
// // // //           total,
// // // //           pages: Math.ceil(total / limit)
// // // //         }
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get wallets error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/test-projects
// // // // // @desc    Test endpoint to check projects in database
// // // // // @access  Private/Admin
// // // // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // //     // Get all projects without filters
// // // //     const allProjects = await Project.find().populate('creatorId', 'name email');
// // // //     console.log(`Total projects found: ${allProjects.length}`);
    
// // // //     // Count by status
// // // //     const statusCounts = {
// // // //       pending: await Project.countDocuments({ status: 'pending' }),
// // // //       approved: await Project.countDocuments({ status: 'approved' }),
// // // //       active: await Project.countDocuments({ status: 'active' }),
// // // //       completed: await Project.countDocuments({ status: 'completed' }),
// // // //       failed: await Project.countDocuments({ status: 'failed' }),
// // // //       rejected: await Project.countDocuments({ status: 'rejected' })
// // // //     };
    
// // // //     res.json({
// // // //       success: true,
// // // //       message: 'Test endpoint',
// // // //       data: {
// // // //         totalProjects: allProjects.length,
// // // //         statusCounts,
// // // //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// // // //         allProjects: allProjects.map(p => ({
// // // //           id: p._id,
// // // //           title: p.title,
// // // //           status: p.status,
// // // //           creator: p.creatorId?.name
// // // //         }))
// // // //       }
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Test endpoint error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Test endpoint failed',
// // // //       error: error.message
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/admin/notifications
// // // // // @desc    Get admin notifications
// // // // // @access  Private/Admin
// // // // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const notifications = await Notification.find({ userId: req.user._id })
// // // //       .sort({ createdAt: -1 })
// // // //       .limit(50);
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: notifications
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Get notifications error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   PUT /api/admin/notifications/:id/read
// // // // // @desc    Mark notification as read
// // // // // @access  Private/Admin
// // // // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     const notification = await Notification.findByIdAndUpdate(
// // // //       req.params.id,
// // // //       { isRead: true },
// // // //       { new: true }
// // // //     );
    
// // // //     if (!notification) {
// // // //       return res.status(404).json({
// // // //         success: false,
// // // //         message: 'Notification not found'
// // // //       });
// // // //     }
    
// // // //     res.json({
// // // //       success: true,
// // // //       message: 'Notification marked as read',
// // // //       data: notification
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Mark notification as read error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   PUT /api/admin/notifications/read-all
// // // // // @desc    Mark all notifications as read
// // // // // @access  Private/Admin
// // // // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// // // //   try {
// // // //     await Notification.updateMany(
// // // //       { userId: req.user._id, isRead: false },
// // // //       { isRead: true }
// // // //     );
    
// // // //     res.json({
// // // //       success: true,
// // // //       message: 'All notifications marked as read'
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Mark all notifications as read error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // module.exports = router;



// // const express = require('express');
// // const router = express.Router();
// // const User = require('../models/user'); // Corrected path
// // const Project = require('../models/Project');
// // const Investment = require('../models/Investment');
// // const PlatformFee = require('../models/PlatformFee');
// // const Transaction = require('../models/Transaction');
// // const MilestoneRelease = require('../models/MilestoneRelease');
// // const ProfitDistribution = require('../models/ProfitDistribution');
// // const Notification = require('../models/Notification');
// // const Wallet = require('../models/Wallet');
// // const Payment = require('../models/Payment');
// // const { protect, authorize } = require('../middleware/auth');

// // // Helper function to format currency
// // function formatCurrency(amount) {
// //   return new Intl.NumberFormat('en-US', {
// //     style: 'currency',
// //     currency: 'USD',
// //     minimumFractionDigits: 0,
// //     maximumFractionDigits: 0,
// //   }).format(amount);
// // }

// // // @route   GET /api/admin/dashboard
// // // @desc    Get admin dashboard
// // // @access  Private/Admin
// // router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// //     // Basic statistics
// //     const totalUsers = await User.countDocuments();
// //     const totalProjects = await Project.countDocuments();
// //     const totalInvestments = await Investment.countDocuments();
// //     const totalTransactions = await Transaction.countDocuments();
// //     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
// //     // Wallet statistics
// //     const totalWallets = await Wallet.countDocuments();
// //     const totalWalletBalance = await Wallet.aggregate([
// //       { $group: { _id: null, total: { $sum: '$balance' } } }
// //     ]);
    
// //     // Role-based user counts
// //     const creatorsCount = await User.countDocuments({ role: 'creator' });
// //     const investorsCount = await User.countDocuments({ role: 'investor' });
// //     const adminsCount = await User.countDocuments({ role: 'admin' });
    
// //     // Project status counts
// //     const pendingProjects = await Project.countDocuments({ status: 'pending' });
// //     const approvedProjects = await Project.countDocuments({ status: 'approved' });
// //     const activeProjects = await Project.countDocuments({ status: 'active' });
// //     const completedProjects = await Project.countDocuments({ status: 'completed' });
// //     const failedProjects = await Project.countDocuments({ status: 'failed' });
// //     const rejectedProjects = await Project.countDocuments({ status: 'rejected' });
    
// //     // Investment statistics
// //     const totalInvestmentAmount = await Investment.aggregate([
// //       { $group: { _id: null, total: { $sum: '$amount' } } }
// //     ]);
    
// //     const totalProfitGenerated = await Investment.aggregate([
// //       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
// //     ]);
    
// //     const totalLossIncurred = await Investment.aggregate([
// //       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
// //     ]);
    
// //     // Platform fees
// //     const platformFees = await PlatformFee.find();
// //     const totalPlatformFees = await Transaction.aggregate([
// //       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
// //       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
// //     ]);
    
// //     // Recent activities
// //     const recentUsers = await User.find()
// //       .sort({ createdAt: -1 })
// //       .limit(5)
// //       .select('name email role createdAt');
    
// //     const recentProjects = await Project.find()
// //       .sort({ createdAt: -1 })
// //       .populate('creatorId', 'name email')
// //       .select('title status fundingGoal currentFunding createdAt');
    
// //     const recentInvestments = await Investment.find()
// //       .sort({ createdAt: -1 })
// //       .populate('investorId', 'name email')
// //       .populate('projectId', 'title')
// //       .select('amount status createdAt');
    
// //     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
// //       .sort({ createdAt: -1 })
// //       .populate('creatorId', 'name email')
// //       .populate('projectId', 'title');
    
// //     // Financial overview
// //     const financialOverview = {
// //       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
// //       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
// //       totalLossIncurred: totalLossIncurred[0]?.total || 0,
// //       totalPlatformFees: totalPlatformFees[0]?.total || 0,
// //       totalWalletBalance: totalWalletBalance[0]?.total || 0,
// //       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
// //     };
    
// //     // Success metrics
// //     const successMetrics = {
// //       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
// //       averageInvestmentReturn: totalInvestments > 0 ? 
// //         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
// //       userGrowthRate: 0, // Would calculate from time series data
// //       platformHealth: 'Good' // Would calculate from various metrics
// //     };
    
// //     const dashboardData = {
// //       stats: {
// //         totalUsers,
// //         totalProjects,
// //         totalInvestments,
// //         totalTransactions,
// //         totalMilestoneRequests,
// //         totalWallets
// //       },
// //       userStats: {
// //         creators: creatorsCount,
// //         investors: investorsCount,
// //         admins: adminsCount,
// //         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
// //       },
// //       projectStats: {
// //         pending: pendingProjects,
// //         approved: approvedProjects,
// //         active: activeProjects,
// //         completed: completedProjects,
// //         failed: failedProjects,
// //         rejected: rejectedProjects
// //       },
// //       financialOverview,
// //       successMetrics,
// //       platformFees,
// //       recentActivities: {
// //         users: recentUsers,
// //         projects: recentProjects,
// //         investments: recentInvestments,
// //         milestoneRequests: pendingMilestoneRequests
// //       },
// //       alerts: {
// //         pendingProjects: pendingProjects,
// //         pendingMilestones: pendingMilestoneRequests.length,
// //         failedProjects: failedProjects,
// //         rejectedProjects: rejectedProjects,
// //         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
// //       }
// //     };
    
// //     res.json({
// //       success: true,
// //       data: dashboardData
// //     });
    
// //   } catch (error) {
// //     console.error('Admin dashboard error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   GET /api/admin/users
// // // @desc    Get all users with their project details
// // // @access  Private/Admin
// // router.get('/users', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
// //     const { page = 1, limit = 10, role, search } = req.query;
    
// //     const query = {};
    
// //     // Filter by role
// //     if (role && role !== 'all') {
// //       query.role = role;
// //     }
    
// //     // Search functionality
// //     if (search) {
// //       query.$or = [
// //         { name: { $regex: search, $options: 'i' } },
// //         { email: { $regex: search, $options: 'i' } }
// //       ];
// //     }
    
// //     const users = await User.find(query)
// //       .select('-password')
// //       .sort({ createdAt: -1 })
// //       .limit(limit * 1)
// //       .skip((page - 1) * limit);
    
// //     const total = await User.countDocuments(query);
    
// //     // For each user, get the count of projects they created (if creator) and investments (if investor)
// //     const enhancedUsers = await Promise.all(users.map(async (user) => {
// //       const userObj = user.toObject();
      
// //       // Get user wallet if exists
// //       const wallet = await Wallet.findOne({ userId: user._id });
// //       userObj.walletBalance = wallet ? wallet.balance : 0;
      
// //       // Get projects count if user is a creator
// //       if (user.role === 'creator') {
// //         const projectsCount = await Project.countDocuments({ creatorId: user._id });
// //         userObj.projectsCount = projectsCount;
        
// //         // Get actual projects for the user
// //         const projects = await Project.find({ creatorId: user._id })
// //           .select('title status currentFunding fundingGoal createdAt')
// //           .sort({ createdAt: -1 })
// //           .limit(3);
// //         userObj.projects = projects;
// //       } else {
// //         userObj.projectsCount = 0;
// //         userObj.projects = [];
// //       }
      
// //       // Get investments count if user is an investor
// //       if (user.role === 'investor') {
// //         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
// //         userObj.investmentsCount = investmentsCount;
        
// //         // Get actual investments for the user
// //         const investments = await Investment.find({ investorId: user._id })
// //           .populate('projectId', 'title status fundingGoal currentFunding')
// //           .sort({ createdAt: -1 })
// //           .limit(3);
// //         userObj.investments = investments;
// //       } else {
// //         userObj.investmentsCount = 0;
// //         userObj.investments = [];
// //       }
      
// //       return userObj;
// //     }));
    
// //     res.json({
// //       success: true,
// //       data: {
// //         users: enhancedUsers,
// //         pagination: {
// //           page: parseInt(page),
// //           limit: parseInt(limit),
// //           total,
// //           pages: Math.ceil(total / limit)
// //         }
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Get users error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   GET /api/admin/users/:id
// // // @desc    Get single user details
// // // @access  Private/Admin
// // router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const user = await User.findById(req.params.id).select('-password');
    
// //     if (!user) {
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'User not found' 
// //       });
// //     }
    
// //     const userObj = user.toObject();
    
// //     // Get user wallet if exists
// //     const wallet = await Wallet.findOne({ userId: user._id });
// //     userObj.walletBalance = wallet ? wallet.balance : 0;
    
// //     // Get user transactions
// //     const transactions = await Transaction.find({
// //       $or: [
// //         { fromUserId: user._id },
// //         { toUserId: user._id }
// //       ]
// //     })
// //     .sort({ createdAt: -1 })
// //     .limit(10);
    
// //     userObj.transactions = transactions;
    
// //     // Get projects if user is a creator
// //     if (user.role === 'creator') {
// //       const projects = await Project.find({ creatorId: user._id })
// //         .select('title status currentFunding fundingGoal createdAt')
// //         .sort({ createdAt: -1 });
// //       userObj.projects = projects;
// //     } else {
// //       userObj.projects = [];
// //     }
    
// //     // Get investments if user is an investor
// //     if (user.role === 'investor') {
// //       const investments = await Investment.find({ investorId: user._id })
// //         .populate('projectId', 'title status fundingGoal currentFunding')
// //         .sort({ createdAt: -1 });
// //       userObj.investments = investments;
// //     } else {
// //       userObj.investments = [];
// //     }
    
// //     res.json({
// //       success: true,
// //       data: userObj
// //     });
    
// //   } catch (error) {
// //     console.error('Get user error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   PUT /api/admin/users/:id/status
// // // @desc    Update user status (active/inactive)
// // // @access  Private/Admin
// // router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { isActive } = req.body;
    
// //     const user = await User.findByIdAndUpdate(
// //       req.params.id,
// //       { isActive },
// //       { new: true }
// //     );
    
// //     if (!user) {
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'User not found' 
// //       });
// //     }
    
// //     res.json({
// //       success: true,
// //       data: user
// //     });
// //   } catch (error) {
// //     console.error('Update user status error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   PUT /api/admin/users/:id/role
// // // @desc    Update user role
// // // @access  Private/Admin
// // router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { role } = req.body;
    
// //     const user = await User.findByIdAndUpdate(
// //       req.params.id,
// //       { role },
// //       { new: true }
// //     );
    
// //     if (!user) {
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'User not found' 
// //       });
// //     }
    
// //     res.json({
// //       success: true,
// //       data: user
// //     });
// //   } catch (error) {
// //     console.error('Update user role error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   POST /api/admin/users/:id/fund-wallet
// // // @desc    Fund user wallet (admin only)
// // // @access  Private/Admin
// // router.post('/users/:id/fund-wallet', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { amount } = req.body;
    
// //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Please provide a valid amount'
// //       });
// //     }
    
// //     // Find or create wallet
// //     let wallet = await Wallet.findOne({ userId: req.params.id });
    
// //     if (!wallet) {
// //       wallet = new Wallet({
// //         userId: req.params.id,
// //         balance: 0
// //       });
// //     }
    
// //     // Update wallet balance
// //     wallet.balance += parseFloat(amount);
// //     wallet.updatedAt = Date.now();
// //     await wallet.save();
    
// //     // Create transaction record
// //     const transaction = new Transaction({
// //       type: 'deposit',
// //       amount: parseFloat(amount),
// //       fromUserId: null, // System deposit
// //       toUserId: req.params.id,
// //       status: 'completed',
// //       description: `Wallet funded by admin: ${req.user.name}`,
// //       paymentMethod: 'wallet',
// //       processedAt: Date.now()
// //     });
    
// //     await transaction.save();
    
// //     // Get user details for notification
// //     const user = await User.findById(req.params.id);
    
// //     // Create notification for user
// //     await Notification.create({
// //       userId: req.params.id,
// //       type: 'wallet_funded',
// //       title: 'Wallet Funded',
// //       message: `Your wallet has been funded with ${formatCurrency(parseFloat(amount))} by admin`,
// //       data: { 
// //         amount: parseFloat(amount),
// //         transactionId: transaction._id
// //       }
// //     });
    
// //     res.json({
// //       success: true,
// //       message: 'Wallet funded successfully',
// //       data: {
// //         balance: wallet.balance,
// //         transactionId: transaction._id
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Fund wallet error:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error'
// //     });
// //   }
// // });

// // // @route   GET /api/admin/projects
// // // @desc    Get all projects with pagination and filtering
// // // @access  Private/Admin
// // router.get('/projects', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
// //     console.log('Query params:', req.query);
    
// //     const { 
// //       page = 1, 
// //       limit = 10, 
// //       status, 
// //       category, 
// //       search,
// //       sortBy = 'createdAt',
// //       sortOrder = 'desc'
// //     } = req.query;
    
// //     const query = {};
    
// //     // Filter by status
// //     if (status && status !== 'all') {
// //       query.status = status;
// //       console.log('Filtering by status:', status);
// //     }
    
// //     // Filter by category
// //     if (category) {
// //       query.category = category;
// //     }
    
// //     // Search functionality
// //     if (search) {
// //       query.$or = [
// //         { title: { $regex: search, $options: 'i' } },
// //         { description: { $regex: search, $options: 'i' } }
// //       ];
// //     }
    
// //     console.log('MongoDB query:', query);
    
// //     const sortOptions = {};
// //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// //     console.log('Sort options:', sortOptions);
    
// //     const projects = await Project.find(query)
// //       .populate('creatorId', 'name email')
// //       .sort(sortOptions)
// //       .limit(limit * 1)
// //       .skip((page - 1) * limit);
    
// //     const total = await Project.countDocuments(query);
    
// //     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
// //     // Get project statistics
// //     const projectStats = {
// //       total: total,
// //       byStatus: {
// //         pending: await Project.countDocuments({ status: 'pending' }),
// //         approved: await Project.countDocuments({ status: 'approved' }),
// //         active: await Project.countDocuments({ status: 'active' }),
// //         completed: await Project.countDocuments({ status: 'completed' }),
// //         failed: await Project.countDocuments({ status: 'failed' }),
// //         rejected: await Project.countDocuments({ status: 'rejected' })
// //       }
// //     };
    
// //     res.json({
// //       success: true,
// //       data: {
// //         projects,
// //         projectStats,
// //         pagination: {
// //           page: parseInt(page),
// //           limit: parseInt(limit),
// //           total,
// //           pages: Math.ceil(total / limit)
// //         }
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Get projects error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   GET /api/admin/projects/approved
// // // @desc    Get all approved projects with investor details
// // // @access  Private/Admin
// // router.get('/projects/approved', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     console.log('Admin approved projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// //     const projects = await Project.find({ status: 'approved' })
// //       .populate('creatorId', 'name email')
// //       .sort({ createdAt: -1 });
    
// //     // Get investments for each project
// //     const projectsWithInvestors = await Promise.all(projects.map(async project => {
// //       const investments = await Investment.find({ 
// //         projectId: project._id, 
// //         status: 'completed' 
// //       })
// //       .populate('investorId', 'name email');
      
// //       const investors = investments.map(inv => ({
// //         _id: inv.investorId._id,
// //         name: inv.investorId.name,
// //         email: inv.investorId.email,
// //         amount: inv.amount,
// //         investmentDate: inv.createdAt
// //       }));
      
// //       return {
// //         ...project.toObject(),
// //         investors,
// //         investorsCount: investors.length,
// //         fundingProgress: project.fundingGoal > 0 ? 
// //           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
// //       };
// //     }));
    
// //     res.json({
// //       success: true,
// //       data: { projects: projectsWithInvestors }
// //     });
    
// //   } catch (error) {
// //     console.error('Get approved projects error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   PUT /api/admin/projects/:id/status
// // // @desc    Update project status and set 2-month funding period on approval
// // // @access  Private/Admin
// // router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { status, adminNotes } = req.body;
// //     console.log('Received status update request:', { status, adminNotes });

// //     // Validate status
// //     const validStatuses = ['draft', 'pending', 'approved', 'active', 'completed','rejected', 'failed', 'cancelled'];
// //     if (!validStatuses.includes(status)) {
// //       console.log('Project status update failed: Invalid status', status);
// //       return res.status(400).json({ 
// //         success: false,
// //         message: 'Invalid status provided',
// //         receivedStatus: status,
// //         validStatuses
// //       });
// //     }

// //     const project = await Project.findById(req.params.id).populate('creatorId', 'name email');
// //     if (!project) {
// //       console.log('Project status update failed: Project not found', req.params.id);
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'Project not found' 
// //       });
// //     }

// //     // Check if project can be updated to the requested status
// //     if (project.status === 'completed' || project.status === 'failed' || project.status === 'cancelled') {
// //       console.log('Project status update failed: Project is in final state', project.status);
// //       return res.status(400).json({ 
// //         success: false,
// //         message: 'Cannot update status of completed, failed, or cancelled projects' 
// //       });
// //     }

// //     const update = { status };
// //     if (status === 'approved') {
// //       const today = new Date();
// //       update.approvedAt = today;
// //       update.publishedAt = today;
// //       // Set endDate to 2 months from approval date
// //       const endDate = new Date(today);
// //       endDate.setMonth(today.getMonth() + 2);
// //       update['duration.endDate'] = endDate;
// //       // Keep status as 'approved' - don't change to 'active' yet
// //     }
// //     if (status === 'rejected') {
// //       update.adminNotes = adminNotes || '';
// //     }

// //     const updatedProject = await Project.findByIdAndUpdate(
// //       req.params.id,
// //       { $set: update },
// //       { new: true }
// //     ).populate('creatorId', 'name email');

// //     // Create notification for creator
// //     await Notification.create({
// //       userId: updatedProject.creatorId._id,
// //       type: status === 'approved' ? 'project_approved' : 'project_rejected',
// //       title: `Project ${status}`,
// //       message: `Your project "${updatedProject.title}" has been ${status}${status === 'approved' ? ' and is now open for funding for 2 months' : ''}${status === 'rejected' && adminNotes ? `: ${adminNotes}` : ''}`,
// //       data: { projectId: updatedProject._id, newStatus: status }
// //     });

// //     // If project is approved, create notifications for investors who might be interested
// //     if (status === 'approved') {
// //       // Find investors who might be interested based on their investment history
// //       const interestedInvestors = await User.find({
// //         role: 'investor',
// //         $or: [
// //           { 'investmentPreferences.categories': project.category },
// //           { 'investmentPreferences.minAmount': { $lte: project.fundingGoal } }
// //         ]
// //       }).limit(50);
      
// //       const investorNotifications = interestedInvestors.map(investor => ({
// //         userId: investor._id,
// //         type: 'new_investment_opportunity',
// //         title: 'New Investment Opportunity',
// //         message: `A new project "${project.title}" in ${project.category} has been approved and is open for investment.`,
// //         data: { 
// //           projectId: project._id,
// //           category: project.category,
// //           fundingGoal: project.fundingGoal
// //         },
// //         priority: 'medium',
// //         actionRequired: false,
// //         actionUrl: '/investor/opportunities'
// //       }));
      
// //       if (investorNotifications.length > 0) {
// //         await Notification.insertMany(investorNotifications);
// //       }
// //     }

// //     console.log(`Project ${updatedProject._id} status updated to ${status}`);
// //     res.json({
// //       success: true,
// //       data: updatedProject
// //     });
// //   } catch (error) {
// //     console.error('Update project status error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // // @route   POST /api/admin/projects/:id/activate
// // // @desc    Activate project when first milestone is completed or submitted
// // // @access  Private/Admin
// // router.post('/projects/:id/activate', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const project = await Project.findById(req.params.id);
    
// //     if (!project) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Project not found'
// //       });
// //     }
    
// //     if (project.status !== 'approved') {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Only approved projects can be activated'
// //       });
// //     }
    
// //     // Update project status to active
// //     const updatedProject = await Project.findByIdAndUpdate(
// //       req.params.id,
// //       { status: 'active' },
// //       { new: true }
// //     ).populate('creatorId', 'name email');
    
// //     // Create notification for creator
// //     await Notification.create({
// //       userId: updatedProject.creatorId._id,
// //       type: 'project_activated',
// //       title: 'Project Activated',
// //       message: `Your project "${updatedProject.title}" has been activated after completing the first milestone`,
// //       data: { projectId: updatedProject._id }
// //     });
    
// //     res.json({
// //       success: true,
// //       data: updatedProject
// //     });
// //   } catch (error) {
// //     console.error('Activate project error:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error'
// //     });
// //   }
// // });

// // // @route   GET /api/admin/milestones
// // // @desc    Get all milestone requests
// // // @access  Private/Admin
// // router.get('/milestones', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { page = 1, limit = 10, status } = req.query;
    
// //     const query = {};
    
// //     // Filter by status
// //     if (status && status !== 'all') {
// //       query.status = status;
// //     }
    
// //     const milestones = await MilestoneRelease.find(query)
// //       .populate('creatorId', 'name email')
// //       .populate('projectId', 'title')
// //       .sort({ createdAt: -1 })
// //       .limit(limit * 1)
// //       .skip((page - 1) * limit);
    
// //     const total = await MilestoneRelease.countDocuments(query);
    
// //     res.json({
// //       success: true,
// //       data: {
// //         milestones,
// //         pagination: {
// //           page: parseInt(page),
// //           limit: parseInt(limit),
// //           total,
// //           pages: Math.ceil(total / limit)
// //         }
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Get milestones error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   POST /api/admin/milestones/:id/release
// // // @desc    Release milestone payment to creator
// // // @access  Private/Admin
// // router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// //     if (!milestone) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Milestone not found'
// //       });
// //     }
    
// //     if (milestone.status !== 'pending') {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Milestone is not pending'
// //       });
// //     }
    
// //     const project = await Project.findById(milestone.projectId);
// //     if (!project) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Project not found'
// //       });
// //     }
    
// //     // Get creator's wallet
// //     let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
// //     if (!creatorWallet) {
// //       creatorWallet = new Wallet({
// //         userId: project.creatorId,
// //         balance: 0
// //       });
// //     }
    
// //     // Add milestone amount to creator's wallet
// //     creatorWallet.balance += milestone.amount;
// //     creatorWallet.updatedAt = Date.now();
// //     await creatorWallet.save();
    
// //     // Update milestone status
// //     milestone.status = 'approved';
// //     milestone.reviewedBy = req.user.id;
// //     milestone.reviewedAt = Date.now();
// //     await milestone.save();
    
// //     // Create transaction record
// //     const transaction = new Transaction({
// //       type: 'milestone_release',
// //       amount: milestone.amount,
// //       fromUserId: null, // System release
// //       toUserId: project.creatorId,
// //       projectId: project._id,
// //       status: 'completed',
// //       description: `Milestone release for project: ${project.title}`,
// //       paymentMethod: 'wallet',
// //       processedAt: Date.now()
// //     });
    
// //     await transaction.save();
    
// //     // Create notification for creator
// //     await Notification.create({
// //       userId: project.creatorId,
// //       type: 'milestone_approved',
// //       title: 'Milestone Approved',
// //       message: `Your milestone for project "${project.title}" has been approved and funds released`,
// //       data: { 
// //         projectId: project._id, 
// //         milestoneId: milestone._id, 
// //         amount: milestone.amount 
// //       }
// //     });
    
// //     res.json({
// //       success: true,
// //       message: 'Milestone released successfully',
// //       data: {
// //         milestoneId: milestone._id,
// //         amount: milestone.amount,
// //         creatorWalletBalance: creatorWallet.balance
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Release milestone error:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error'
// //     });
// //   }
// // });

// // // @route   PUT /api/admin/milestones/:id/reject
// // // @desc    Reject milestone request
// // // @access  Private/Admin
// // router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { feedback, rejectionReason } = req.body;
    
// //     const milestone = await MilestoneRelease.findById(req.params.id);
    
// //     if (!milestone) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Milestone not found'
// //       });
// //     }
    
// //     if (milestone.status !== 'pending') {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Milestone is not pending'
// //       });
// //     }
    
// //     // Update milestone status
// //     milestone.status = 'rejected';
// //     milestone.reviewedBy = req.user.id;
// //     milestone.reviewedAt = Date.now();
// //     milestone.feedback = feedback || '';
// //     milestone.rejectionReason = rejectionReason || 'other';
// //     await milestone.save();
    
// //     const project = await Project.findById(milestone.projectId);
    
// //     // Create notification for creator
// //     await Notification.create({
// //       userId: project.creatorId,
// //       type: 'milestone_rejected',
// //       title: 'Milestone Rejected',
// //       message: `Your milestone for project "${project.title}" has been rejected`,
// //       data: { 
// //         projectId: project._id, 
// //         milestoneId: milestone._id,
// //         feedback: feedback || ''
// //       }
// //     });
    
// //     res.json({
// //       success: true,
// //       message: 'Milestone rejected successfully',
// //       data: milestone
// //     });
    
// //   } catch (error) {
// //     console.error('Reject milestone error:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error'
// //     });
// //   }
// // });

// // // @route   GET /api/admin/transactions
// // // @desc    Get all transactions with pagination and filtering
// // // @access  Private/Admin
// // router.get('/transactions', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { page = 1, limit = 10, type, userId, status } = req.query;
    
// //     const query = {};
    
// //     // Filter by type
// //     if (type && type !== 'all') {
// //       query.type = type;
// //     }
    
// //     // Filter by user
// //     if (userId) {
// //       query.$or = [
// //         { fromUserId: userId },
// //         { toUserId: userId }
// //       ];
// //     }
    
// //     // Filter by status
// //     if (status && status !== 'all') {
// //       query.status = status;
// //     }
    
// //     const transactions = await Transaction.find(query)
// //       .populate('fromUserId', 'name email')
// //       .populate('toUserId', 'name email')
// //       .populate('projectId', 'title')
// //       .sort({ createdAt: -1 })
// //       .limit(limit * 1)
// //       .skip((page - 1) * limit);
    
// //     const total = await Transaction.countDocuments(query);
    
// //     res.json({
// //       success: true,
// //       data: {
// //         transactions,
// //         pagination: {
// //           page: parseInt(page),
// //           limit: parseInt(limit),
// //           total,
// //           pages: Math.ceil(total / limit)
// //         }
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Get transactions error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   GET /api/admin/wallets
// // // @desc    Get all wallets with pagination and filtering
// // // @access  Private/Admin
// // router.get('/wallets', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
// //     const query = {};
    
// //     // Filter by balance range
// //     if (minBalance !== undefined || maxBalance !== undefined) {
// //       query.balance = {};
// //       if (minBalance !== undefined) {
// //         query.balance.$gte = parseFloat(minBalance);
// //       }
// //       if (maxBalance !== undefined) {
// //         query.balance.$lte = parseFloat(maxBalance);
// //       }
// //     }
    
// //     const wallets = await Wallet.find(query)
// //       .populate('userId', 'name email role')
// //       .sort({ balance: -1 })
// //       .limit(limit * 1)
// //       .skip((page - 1) * limit);
    
// //     const total = await Wallet.countDocuments(query);
    
// //     // Calculate total balance across all wallets
// //     const totalBalance = await Wallet.aggregate([
// //       { $group: { _id: null, total: { $sum: '$balance' } } }
// //     ]);
    
// //     res.json({
// //       success: true,
// //       data: {
// //         wallets,
// //         totalBalance: totalBalance[0]?.total || 0,
// //         pagination: {
// //           page: parseInt(page),
// //           limit: parseInt(limit),
// //           total,
// //           pages: Math.ceil(total / limit)
// //         }
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Get wallets error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   GET /api/admin/test-projects
// // // @desc    Test endpoint to check projects in database
// // // @access  Private/Admin
// // router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
// //     // Get all projects without filters
// //     const allProjects = await Project.find().populate('creatorId', 'name email');
// //     console.log(`Total projects found: ${allProjects.length}`);
    
// //     // Count by status
// //     const statusCounts = {
// //       pending: await Project.countDocuments({ status: 'pending' }),
// //       approved: await Project.countDocuments({ status: 'approved' }),
// //       active: await Project.countDocuments({ status: 'active' }),
// //       completed: await Project.countDocuments({ status: 'completed' }),
// //       failed: await Project.countDocuments({ status: 'failed' }),
// //       rejected: await Project.countDocuments({ status: 'rejected' })
// //     };
    
// //     res.json({
// //       success: true,
// //       message: 'Test endpoint',
// //       data: {
// //         totalProjects: allProjects.length,
// //         statusCounts,
// //         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
// //         allProjects: allProjects.map(p => ({
// //           id: p._id,
// //           title: p.title,
// //           status: p.status,
// //           creator: p.creatorId?.name
// //         }))
// //       }
// //     });
// //   } catch (error) {
// //     console.error('Test endpoint error:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Test endpoint failed',
// //       error: error.message
// //     });
// //   }
// // });

// // // @route   GET /api/admin/notifications
// // // @desc    Get admin notifications
// // // @access  Private/Admin
// // router.get('/notifications', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const notifications = await Notification.find({ userId: req.user._id })
// //       .sort({ createdAt: -1 })
// //       .limit(50);
    
// //     res.json({
// //       success: true,
// //       data: notifications
// //     });
// //   } catch (error) {
// //     console.error('Get notifications error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   PUT /api/admin/notifications/:id/read
// // // @desc    Mark notification as read
// // // @access  Private/Admin
// // router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const notification = await Notification.findByIdAndUpdate(
// //       req.params.id,
// //       { isRead: true },
// //       { new: true }
// //     );
    
// //     if (!notification) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Notification not found'
// //       });
// //     }
    
// //     res.json({
// //       success: true,
// //       message: 'Notification marked as read',
// //       data: notification
// //     });
// //   } catch (error) {
// //     console.error('Mark notification as read error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   PUT /api/admin/notifications/read-all
// // // @desc    Mark all notifications as read
// // // @access  Private/Admin
// // router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     await Notification.updateMany(
// //       { userId: req.user._id, isRead: false },
// //       { isRead: true }
// //     );
    
// //     res.json({
// //       success: true,
// //       message: 'All notifications marked as read'
// //     });
// //   } catch (error) {
// //     console.error('Mark all notifications as read error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   GET /api/admin/investments/pending
// // // @desc    Get pending investments for admin approval
// // // @access  Private/Admin
// // router.get('/investments/pending', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const pendingInvestments = await Investment.find({ status: 'pending' })
// //       .populate('projectId', 'title creatorId')
// //       .populate('investorId', 'name email')
// //       .sort({ createdAt: -1 });
    
// //     res.json({
// //       success: true,
// //       data: pendingInvestments
// //     });
// //   } catch (error) {
// //     console.error('Get pending investments error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   POST /api/admin/payments/process
// // // @desc    Process payment from admin to creator
// // // @access  Private/Admin
// // router.post('/payments/process', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { investmentId } = req.body;
    
// //     if (!investmentId) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Investment ID is required'
// //       });
// //     }
    
// //     // Find the investment
// //     const investment = await Investment.findById(investmentId)
// //       .populate('projectId', 'title creatorId');
    
// //     if (!investment) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Investment not found'
// //       });
// //     }
    
// //     if (investment.status !== 'pending') {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Investment is not pending'
// //       });
// //     }
    
// //     // Get creator
// //     const creatorId = investment.projectId.creatorId;
// //     const creator = await User.findById(creatorId);
    
// //     if (!creator) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Creator not found'
// //       });
// //     }
    
// //     // Get or create creator wallet
// //     let creatorWallet = await Wallet.findOne({ userId: creatorId });
// //     if (!creatorWallet) {
// //       creatorWallet = new Wallet({
// //         userId: creatorId,
// //         balance: 0
// //       });
// //       await creatorWallet.save();
// //     }
    
// //     // Get admin wallet
// //     const adminWallet = await Wallet.findOne({ userId: req.user.id });
    
// //     if (!adminWallet || adminWallet.balance < investment.amount) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Insufficient funds in admin wallet'
// //       });
// //     }
    
// //     // Use MongoDB transaction for atomic operations
// //     const session = await mongoose.startSession();
    
// //     try {
// //       session.startTransaction();
      
// //       // Deduct from admin wallet
// //       adminWallet.balance -= investment.amount;
// //       adminWallet.updatedAt = Date.now();
// //       await adminWallet.save({ session });
      
// //       // Add to creator wallet
// //       creatorWallet.balance += investment.amount;
// //       creatorWallet.updatedAt = Date.now();
// //       await creatorWallet.save({ session });
      
// //       // Create payment record
// //       const payment = new Payment({
// //         investmentId: investment._id,
// //         adminId: req.user.id,
// //         creatorId: creatorId,
// //         amount: investment.amount,
// //         status: 'completed'
// //       });
      
// //       await payment.save({ session });
      
// //       // Update investment status
// //       investment.status = 'completed';
// //       await investment.save({ session });
      
// //       // Create transaction record
// //       const transaction = new Transaction({
// //         type: 'payment_to_creator',
// //         amount: investment.amount,
// //         fromUserId: req.user.id,
// //         toUserId: creatorId,
// //         projectId: investment.projectId._id,
// //         investmentId: investment._id,
// //         status: 'completed',
// //         description: `Payment to creator for project: ${investment.projectId.title}`,
// //         paymentMethod: 'wallet',
// //         processedAt: Date.now()
// //       });
      
// //       await transaction.save({ session });
      
// //       // Create notification for creator
// //       await Notification.create([{
// //         userId: creatorId,
// //         type: 'payment_received',
// //         title: 'Payment Received',
// //         message: `You received ${formatCurrency(investment.amount)} for your project "${investment.projectId.title}"`,
// //         data: { 
// //           projectId: investment.projectId._id,
// //           investmentId: investment._id,
// //           amount: investment.amount
// //         }
// //       }], { session });
      
// //       // Commit the transaction
// //       await session.commitTransaction();
      
// //       res.json({
// //         success: true,
// //         message: 'Payment processed successfully',
// //         data: {
// //           paymentId: payment._id,
// //           investmentId: investment._id,
// //           amount: investment.amount
// //         }
// //       });
      
// //     } catch (error) {
// //       await session.abortTransaction();
// //       throw error;
// //     }
    
// //   } catch (error) {
// //     console.error('Process payment error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // // @route   GET /api/admin/payments
// // // @desc    Get all payments
// // // @access  Private/Admin
// // router.get('/payments', protect, authorize('admin'), async (req, res) => {
// //   try {
// //     const { page = 1, limit = 10, status } = req.query;
    
// //     const query = {};
    
// //     // Filter by status
// //     if (status && status !== 'all') {
// //       query.status = status;
// //     }
    
// //     const payments = await Payment.find(query)
// //       .populate('investmentId', 'amount')
// //       .populate('adminId', 'name email')
// //       .populate('creatorId', 'name email')
// //       .populate({
// //         path: 'investmentId',
// //         populate: {
// //           path: 'projectId',
// //           select: 'title'
// //         }
// //       })
// //       .sort({ createdAt: -1 })
// //       .limit(limit * 1)
// //       .skip((page - 1) * limit);
    
// //     const total = await Payment.countDocuments(query);
    
// //     res.json({
// //       success: true,
// //       data: {
// //         payments,
// //         pagination: {
// //           page: parseInt(page),
// //           limit: parseInt(limit),
// //           total,
// //           pages: Math.ceil(total / limit)
// //         }
// //       }
// //     });
    
// //   } catch (error) {
// //     console.error('Get payments error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error' 
// //     });
// //   }
// // });

// // module.exports = router;





// const express = require('express');
// const router = express.Router();
// const User = require('../models/user'); // Corrected path
// const Project = require('../models/Project');
// const Investment = require('../models/Investment');
// const PlatformFee = require('../models/PlatformFee');
// const Transaction = require('../models/Transaction');
// const MilestoneRelease = require('../models/MilestoneRelease');
// const ProfitDistribution = require('../models/ProfitDistribution');
// const Notification = require('../models/Notification');
// const Wallet = require('../models/Wallet');
// const Payment = require('../models/Payment');
// const { protect, authorize } = require('../middleware/auth');

// // Helper function to format currency
// function formatCurrency(amount) {
//   return new Intl.NumberFormat('en-US', {
//     style: 'currency',
//     currency: 'USD',
//     minimumFractionDigits: 0,
//     maximumFractionDigits: 0,
//   }).format(amount);
// }

// // @route   GET /api/admin/dashboard
// // @desc    Get admin dashboard
// // @access  Private/Admin
// router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
//   try {
//     console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
//     // Basic statistics
//     const totalUsers = await User.countDocuments();
//     const totalProjects = await Project.countDocuments();
//     const totalInvestments = await Investment.countDocuments();
//     const totalTransactions = await Transaction.countDocuments();
//     const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    
//     // Wallet statistics
//     const totalWallets = await Wallet.countDocuments();
//     const totalWalletBalance = await Wallet.aggregate([
//       { $group: { _id: null, total: { $sum: '$balance' } } }
//     ]);
    
//     // Role-based user counts
//     const creatorsCount = await User.countDocuments({ role: 'creator' });
//     const investorsCount = await User.countDocuments({ role: 'investor' });
//     const adminsCount = await User.countDocuments({ role: 'admin' });
    
//     // Project status counts
//     const pendingProjects = await Project.countDocuments({ status: 'pending' });
//     const approvedProjects = await Project.countDocuments({ status: 'approved' });
//     const activeProjects = await Project.countDocuments({ status: 'active' });
//     const completedProjects = await Project.countDocuments({ status: 'completed' });
//     const failedProjects = await Project.countDocuments({ status: 'failed' });
//     const rejectedProjects = await Project.countDocuments({ status: 'rejected' });
    
//     // Investment statistics
//     const totalInvestmentAmount = await Investment.aggregate([
//       { $group: { _id: null, total: { $sum: '$amount' } } }
//     ]);
    
//     const totalProfitGenerated = await Investment.aggregate([
//       { $group: { _id: null, total: { $sum: '$profitReceived' } } }
//     ]);
    
//     const totalLossIncurred = await Investment.aggregate([
//       { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
//     ]);
    
//     // Platform fees
//     const platformFees = await PlatformFee.find();
//     const totalPlatformFees = await Transaction.aggregate([
//       { $match: { type: { $in: ['platform_fee', 'transaction_fee', 'withdrawal_fee'] } } },
//       { $group: { _id: null, total: { $sum: '$feeAmount' } } }
//     ]);
    
//     // Recent activities
//     const recentUsers = await User.find()
//       .sort({ createdAt: -1 })
//       .limit(5)
//       .select('name email role createdAt');
    
//     const recentProjects = await Project.find()
//       .sort({ createdAt: -1 })
//       .populate('creatorId', 'name email')
//       .select('title status fundingGoal currentFunding createdAt');
    
//     const recentInvestments = await Investment.find()
//       .sort({ createdAt: -1 })
//       .populate('investorId', 'name email')
//       .populate('projectId', 'title')
//       .select('amount status createdAt');
    
//     const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
//       .sort({ createdAt: -1 })
//       .populate('creatorId', 'name email')
//       .populate('projectId', 'title');
    
//     // Financial overview
//     const financialOverview = {
//       totalFundsRaised: totalInvestmentAmount[0]?.total || 0,
//       totalProfitGenerated: totalProfitGenerated[0]?.total || 0,
//       totalLossIncurred: totalLossIncurred[0]?.total || 0,
//       totalPlatformFees: totalPlatformFees[0]?.total || 0,
//       totalWalletBalance: totalWalletBalance[0]?.total || 0,
//       netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
//     };
    
//     // Success metrics
//     const successMetrics = {
//       projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
//       averageInvestmentReturn: totalInvestments > 0 ? 
//         ((totalProfitGenerated[0]?.total || 0) / (totalInvestmentAmount[0]?.total || 1) * 100).toFixed(2) : 0,
//       userGrowthRate: 0, 
//       platformHealth: 'Good' 
//     };
    
//     const dashboardData = {
//       stats: {
//         totalUsers,
//         totalProjects,
//         totalInvestments,
//         totalTransactions,
//         totalMilestoneRequests,
//         totalWallets
//       },
//       userStats: {
//         creators: creatorsCount,
//         investors: investorsCount,
//         admins: adminsCount,
//         regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
//       },
//       projectStats: {
//         pending: pendingProjects,
//         approved: approvedProjects,
//         active: activeProjects,
//         completed: completedProjects,
//         failed: failedProjects,
//         rejected: rejectedProjects
//       },
//       financialOverview,
//       successMetrics,
//       platformFees,
//       recentActivities: {
//         users: recentUsers,
//         projects: recentProjects,
//         investments: recentInvestments,
//         milestoneRequests: pendingMilestoneRequests
//       },
//       alerts: {
//         pendingProjects: pendingProjects,
//         pendingMilestones: pendingMilestoneRequests.length,
//         failedProjects: failedProjects,
//         rejectedProjects: rejectedProjects,
//         lowSuccessRate: parseFloat(successMetrics.projectSuccessRate) < 50
//       }
//     };
    
//     res.json({
//       success: true,
//       data: dashboardData
//     });
    
//   } catch (error) {
//     console.error('Admin dashboard error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   GET /api/admin/users
// // @desc    Get all users with their project details
// // @access  Private/Admin
// router.get('/users', protect, authorize('admin'), async (req, res) => {
//   try {
//     console.log('Admin users accessed by:', req.user ? req.user.email : 'Unknown');
    
//     const { page = 1, limit = 10, role, search } = req.query;
    
//     const query = {};
    
//     if (role && role !== 'all') {
//       query.role = role;
//     }
    
//     if (search) {
//       query.$or = [
//         { name: { $regex: search, $options: 'i' } },
//         { email: { $regex: search, $options: 'i' } }
//       ];
//     }
    
//     const users = await User.find(query)
//       .select('-password')
//       .sort({ createdAt: -1 })
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await User.countDocuments(query);
    
//     const enhancedUsers = await Promise.all(users.map(async (user) => {
//       const userObj = user.toObject();
      
//       const wallet = await Wallet.findOne({ userId: user._id });
//       userObj.walletBalance = wallet ? wallet.balance : 0;
      
//       if (user.role === 'creator') {
//         const projectsCount = await Project.countDocuments({ creatorId: user._id });
//         userObj.projectsCount = projectsCount;
        
//         const projects = await Project.find({ creatorId: user._id })
//           .select('title status currentFunding fundingGoal createdAt')
//           .sort({ createdAt: -1 })
//           .limit(3);
//         userObj.projects = projects;
//       } else {
//         userObj.projectsCount = 0;
//         userObj.projects = [];
//       }
      
//       if (user.role === 'investor') {
//         const investmentsCount = await Investment.countDocuments({ investorId: user._id });
//         userObj.investmentsCount = investmentsCount;
        
//         const investments = await Investment.find({ investorId: user._id })
//           .populate('projectId', 'title status fundingGoal currentFunding')
//           .sort({ createdAt: -1 })
//           .limit(3);
//         userObj.investments = investments;
//       } else {
//         userObj.investmentsCount = 0;
//         userObj.investments = [];
//       }
      
//       return userObj;
//     }));
    
//     res.json({
//       success: true,
//       data: {
//         users: enhancedUsers,
//         pagination: {
//           page: parseInt(page),
//           limit: parseInt(limit),
//           total,
//           pages: Math.ceil(total / limit)
//         }
//       }
//     });
    
//   } catch (error) {
//     console.error('Get users error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   GET /api/admin/users/:id
// // @desc    Get single user details
// // @access  Private/Admin
// router.get('/users/:id', protect, authorize('admin'), async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select('-password');
    
//     if (!user) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'User not found' 
//       });
//     }
    
//     const userObj = user.toObject();
    
//     const wallet = await Wallet.findOne({ userId: user._id });
//     userObj.walletBalance = wallet ? wallet.balance : 0;
    
//     const transactions = await Transaction.find({
//       $or: [
//         { fromUserId: user._id },
//         { toUserId: user._id }
//       ]
//     })
//     .sort({ createdAt: -1 })
//     .limit(10);
    
//     userObj.transactions = transactions;
    
//     if (user.role === 'creator') {
//       const projects = await Project.find({ creatorId: user._id })
//         .select('title status currentFunding fundingGoal createdAt')
//         .sort({ createdAt: -1 });
//       userObj.projects = projects;
//     } else {
//       userObj.projects = [];
//     }
    
//     if (user.role === 'investor') {
//       const investments = await Investment.find({ investorId: user._id })
//         .populate('projectId', 'title status fundingGoal currentFunding')
//         .sort({ createdAt: -1 });
//       userObj.investments = investments;
//     } else {
//       userObj.investments = [];
//     }
    
//     res.json({
//       success: true,
//       data: userObj
//     });
    
//   } catch (error) {
//     console.error('Get user error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   PUT /api/admin/users/:id/status
// // @desc    Update user status (active/inactive)
// // @access  Private/Admin
// router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { isActive } = req.body;
    
//     const user = await User.findByIdAndUpdate(
//       req.params.id,
//       { isActive },
//       { new: true }
//     );
    
//     if (!user) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'User not found' 
//       });
//     }
    
//     res.json({
//       success: true,
//       data: user
//     });
//   } catch (error) {
//     console.error('Update user status error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   PUT /api/admin/users/:id/role
// // @desc    Update user role
// // @access  Private/Admin
// router.put('/users/:id/role', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { role } = req.body;
    
//     const user = await User.findByIdAndUpdate(
//       req.params.id,
//       { role },
//       { new: true }
//     );
    
//     if (!user) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'User not found' 
//       });
//     }
    
//     res.json({
//       success: true,
//       data: user
//     });
//   } catch (error) {
//     console.error('Update user role error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   POST /api/admin/users/:id/fund-wallet
// // @desc    Fund user wallet (admin only)
// // @access  Private/Admin
// router.post('/users/:id/fund-wallet', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { amount } = req.body;
    
//     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Please provide a valid amount'
//       });
//     }
    
//     let wallet = await Wallet.findOne({ userId: req.params.id });
    
//     if (!wallet) {
//       wallet = new Wallet({
//         userId: req.params.id,
//         balance: 0
//       });
//     }
    
//     wallet.balance += parseFloat(amount);
//     wallet.updatedAt = Date.now();
//     await wallet.save();
    
//     const transaction = new Transaction({
//       type: 'deposit',
//       amount: parseFloat(amount),
//       fromUserId: null, 
//       toUserId: req.params.id,
//       status: 'completed',
//       description: `Wallet funded by admin: ${req.user.name}`,
//       paymentMethod: 'wallet',
//       processedAt: Date.now()
//     });
    
//     await transaction.save();
    
//     const user = await User.findById(req.params.id);
    
//     await Notification.create({
//       userId: req.params.id,
//       type: 'wallet_funded',
//       title: 'Wallet Funded',
//       message: `Your wallet has been funded with ${formatCurrency(parseFloat(amount))} by admin`,
//       data: { 
//         amount: parseFloat(amount),
//         transactionId: transaction._id
//       }
//     });
    
//     res.json({
//       success: true,
//       message: 'Wallet funded successfully',
//       data: {
//         balance: wallet.balance,
//         transactionId: transaction._id
//       }
//     });
    
//   } catch (error) {
//     console.error('Fund wallet error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // @route   GET /api/admin/projects
// // @desc    Get all projects with pagination and filtering
// // @access  Private/Admin
// router.get('/projects', protect, authorize('admin'), async (req, res) => {
//   try {
//     console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
//     console.log('Query params:', req.query);
    
//     const { 
//       page = 1, 
//       limit = 10, 
//       status, 
//       category, 
//       search,
//       sortBy = 'createdAt',
//       sortOrder = 'desc'
//     } = req.query;
    
//     const query = {};
    
//     if (status && status !== 'all') {
//       query.status = status;
//       console.log('Filtering by status:', status);
//     }
    
//     if (category) {
//       query.category = category;
//     }
    
//     if (search) {
//       query.$or = [
//         { title: { $regex: search, $options: 'i' } },
//         { description: { $regex: search, $options: 'i' } }
//       ];
//     }
    
//     console.log('MongoDB query:', query);
    
//     const sortOptions = {};
//     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
//     console.log('Sort options:', sortOptions);
    
//     const projects = await Project.find(query)
//       .populate('creatorId', 'name email')
//       .sort(sortOptions)
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await Project.countDocuments(query);
    
//     console.log(`Found ${projects.length} projects out of ${total} for this query`);
    
//     const projectStats = {
//       total: total,
//       byStatus: {
//         pending: await Project.countDocuments({ status: 'pending' }),
//         approved: await Project.countDocuments({ status: 'approved' }),
//         active: await Project.countDocuments({ status: 'active' }),
//         completed: await Project.countDocuments({ status: 'completed' }),
//         failed: await Project.countDocuments({ status: 'failed' }),
//         rejected: await Project.countDocuments({ status: 'rejected' })
//       }
//     };
    
//     res.json({
//       success: true,
//       data: {
//         projects,
//         projectStats,
//         pagination: {
//           page: parseInt(page),
//           limit: parseInt(limit),
//           total,
//           pages: Math.ceil(total / limit)
//         }
//       }
//     });
    
//   } catch (error) {
//     console.error('Get projects error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   GET /api/admin/projects/approved
// // @desc    Get all approved projects with investor details
// // @access  Private/Admin
// router.get('/projects/approved', protect, authorize('admin'), async (req, res) => {
//   try {
//     console.log('Admin approved projects accessed by:', req.user ? req.user.email : 'Unknown');
    
//     const projects = await Project.find({ status: 'approved' })
//       .populate('creatorId', 'name email')
//       .sort({ createdAt: -1 });
    
//     const projectsWithInvestors = await Promise.all(projects.map(async project => {
//       const investments = await Investment.find({ 
//         projectId: project._id, 
//         status: 'completed' 
//       })
//       .populate('investorId', 'name email');
      
//       const investors = investments.map(inv => ({
//         _id: inv.investorId._id,
//         name: inv.investorId.name,
//         email: inv.investorId.email,
//         amount: inv.amount,
//         investmentDate: inv.createdAt
//       }));
      
//       return {
//         ...project.toObject(),
//         investors,
//         investorsCount: investors.length,
//         fundingProgress: project.fundingGoal > 0 ? 
//           Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
//       };
//     }));
    
//     res.json({
//       success: true,
//       data: { projects: projectsWithInvestors }
//     });
    
//   } catch (error) {
//     console.error('Get approved projects error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   PUT /api/admin/projects/:id/status
// // @desc    Update project status and set 2-month funding period on approval
// // @access  Private/Admin
// router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { status, adminNotes } = req.body;
//     console.log('Received status update request:', { status, adminNotes });

//     const validStatuses = ['draft', 'pending', 'approved', 'active', 'completed','rejected', 'failed', 'cancelled'];
//     if (!validStatuses.includes(status)) {
//       console.log('Project status update failed: Invalid status', status);
//       return res.status(400).json({ 
//         success: false,
//         message: 'Invalid status provided',
//         receivedStatus: status,
//         validStatuses
//       });
//     }

//     const project = await Project.findById(req.params.id).populate('creatorId', 'name email');
//     if (!project) {
//       console.log('Project status update failed: Project not found', req.params.id);
//       return res.status(404).json({ 
//         success: false,
//         message: 'Project not found' 
//       });
//     }

//     if (project.status === 'completed' || project.status === 'failed' || project.status === 'cancelled') {
//       console.log('Project status update failed: Project is in final state', project.status);
//       return res.status(400).json({ 
//         success: false,
//         message: 'Cannot update status of completed, failed, or cancelled projects' 
//       });
//     }

//     const update = { status };
//     if (status === 'approved') {
//       const today = new Date();
//       update.approvedAt = today;
//       update.publishedAt = today;
//       const endDate = new Date(today);
//       endDate.setMonth(today.getMonth() + 2);
//       update['duration.endDate'] = endDate;
//     }
//     if (status === 'rejected') {
//       update.adminNotes = adminNotes || '';
//     }

//     const updatedProject = await Project.findByIdAndUpdate(
//       req.params.id,
//       { $set: update },
//       { new: true }
//     ).populate('creatorId', 'name email');

//     await Notification.create({
//       userId: updatedProject.creatorId._id,
//       type: status === 'approved' ? 'project_approved' : 'project_rejected',
//       title: `Project ${status}`,
//       message: `Your project "${updatedProject.title}" has been ${status}${status === 'approved' ? ' and is now open for funding for 2 months' : ''}${status === 'rejected' && adminNotes ? `: ${adminNotes}` : ''}`,
//       data: { projectId: updatedProject._id, newStatus: status }
//     });

//     if (status === 'approved') {
//       const interestedInvestors = await User.find({
//         role: 'investor',
//         $or: [
//           { 'investmentPreferences.categories': project.category },
//           { 'investmentPreferences.minAmount': { $lte: project.fundingGoal } }
//         ]
//       }).limit(50);
      
//       const investorNotifications = interestedInvestors.map(investor => ({
//         userId: investor._id,
//         type: 'new_investment_opportunity',
//         title: 'New Investment Opportunity',
//         message: `A new project "${project.title}" in ${project.category} has been approved and is open for investment.`,
//         data: { 
//           projectId: project._id,
//           category: project.category,
//           fundingGoal: project.fundingGoal
//         },
//         priority: 'medium',
//         actionRequired: false,
//         actionUrl: '/investor/opportunities'
//       }));
      
//       if (investorNotifications.length > 0) {
//         await Notification.insertMany(investorNotifications);
//       }
//     }

//     console.log(`Project ${updatedProject._id} status updated to ${status}`);
//     res.json({
//       success: true,
//       data: updatedProject
//     });
//   } catch (error) {
//     console.error('Update project status error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @route   POST /api/admin/projects/:id/activate
// // @desc    Activate project when first milestone is completed or submitted
// // @access  Private/Admin
// router.post('/projects/:id/activate', protect, authorize('admin'), async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id);
    
//     if (!project) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found'
//       });
//     }
    
//     if (project.status !== 'approved') {
//       return res.status(400).json({
//         success: false,
//         message: 'Only approved projects can be activated'
//       });
//     }
    
//     const updatedProject = await Project.findByIdAndUpdate(
//       req.params.id,
//       { status: 'active' },
//       { new: true }
//     ).populate('creatorId', 'name email');
    
//     await Notification.create({
//       userId: updatedProject.creatorId._id,
//       type: 'project_activated',
//       title: 'Project Activated',
//       message: `Your project "${updatedProject.title}" has been activated after completing the first milestone`,
//       data: { projectId: updatedProject._id }
//     });
    
//     res.json({
//       success: true,
//       data: updatedProject
//     });
//   } catch (error) {
//     console.error('Activate project error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // @route   GET /api/admin/milestones
// // @desc    Get all milestone requests
// // @access  Private/Admin
// router.get('/milestones', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { page = 1, limit = 10, status } = req.query;
    
//     const query = {};
    
//     if (status && status !== 'all') {
//       query.status = status;
//     }
    
//     const milestones = await MilestoneRelease.find(query)
//       .populate('creatorId', 'name email')
//       .populate('projectId', 'title')
//       .sort({ createdAt: -1 })
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await MilestoneRelease.countDocuments(query);
    
//     res.json({
//       success: true,
//       data: {
//         milestones,
//         pagination: {
//           page: parseInt(page),
//           limit: parseInt(limit),
//           total,
//           pages: Math.ceil(total / limit)
//         }
//       }
//     });
    
//   } catch (error) {
//     console.error('Get milestones error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   POST /api/admin/milestones/:id/release
// // @desc    Release milestone payment to creator (REQ 6 & 8)
// // @access  Private/Admin
// router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
//   try {
//     const milestone = await MilestoneRelease.findById(req.params.id);
    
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
    
//     const project = await Project.findById(milestone.projectId);
//     if (!project) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found'
//       });
//     }
    
//     let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
//     if (!creatorWallet) {
//       creatorWallet = new Wallet({
//         userId: project.creatorId,
//         balance: 0
//       });
//     }
    
//     // Add milestone amount to creator's wallet
//     creatorWallet.balance += milestone.amount;
//     creatorWallet.updatedAt = Date.now();
//     await creatorWallet.save();
    
//     // Update milestone status
//     milestone.status = 'approved';
//     milestone.reviewedBy = req.user.id;
//     milestone.reviewedAt = Date.now();
//     await milestone.save();
    
//     // UPDATE PROJECT MILESTONE STATUS
//     const projectMilestone = project.milestones.find(m => m._id.toString() === milestone.milestoneId.toString());
//     if (projectMilestone) {
//         projectMilestone.status = 'approved';
//         projectMilestone.approvedBy = req.user.id;
//         projectMilestone.approvedAt = Date.now();
//     }

//     // CHECK IF ALL 3 MILESTONES ARE APPROVED (REQ 8)
//     const approvedMilestonesCount = project.milestones.filter(m => m.status === 'approved').length;
//     if (approvedMilestonesCount === 3) {
//         project.status = 'completed'; // Mark project as SUCCESSFUL
//         console.log(`Project ${project.title} marked as COMPLETED (All 3 milestones approved).`);
//     }
    
//     await project.save();

//     // Create transaction record
//     const transaction = new Transaction({
//       type: 'milestone_release',
//       amount: milestone.amount,
//       fromUserId: null, 
//       toUserId: project.creatorId,
//       projectId: project._id,
//       status: 'completed',
//       description: `Milestone release for project: ${project.title}`,
//       paymentMethod: 'wallet',
//       processedAt: Date.now()
//     });
    
//     await transaction.save();
    
//     // Create notification for creator
//     await Notification.create({
//       userId: project.creatorId,
//       type: 'milestone_approved',
//       title: 'Milestone Approved',
//       message: `Your milestone for project "${project.title}" has been approved and funds released`,
//       data: { 
//         projectId: project._id, 
//         milestoneId: milestone._id, 
//         amount: milestone.amount 
//       }
//     });
    
//     res.json({
//       success: true,
//       message: 'Milestone released successfully',
//       data: {
//         milestoneId: milestone._id,
//         amount: milestone.amount,
//         creatorWalletBalance: creatorWallet.balance,
//         projectStatus: project.status // Return updated status
//       }
//     });
    
//   } catch (error) {
//     console.error('Release milestone error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // @route   PUT /api/admin/milestones/:id/reject
// // @desc    Reject milestone request (REQ 5)
// // @access  Private/Admin
// router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { feedback, rejectionReason } = req.body;
    
//     const milestone = await MilestoneRelease.findById(req.params.id);
    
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
    
//     // Update milestone status
//     milestone.status = 'rejected';
//     milestone.reviewedBy = req.user.id;
//     milestone.reviewedAt = Date.now();
//     milestone.feedback = feedback || '';
//     milestone.rejectionReason = rejectionReason || 'other';
//     await milestone.save();
    
//     const project = await Project.findById(milestone.projectId);
    
//     // UPDATE PROJECT MILESTONE STATUS TO PENDING (so it can be resubmitted)
//     const projectMilestone = project.milestones.find(m => m._id.toString() === milestone.milestoneId.toString());
//     if (projectMilestone) {
//         projectMilestone.status = 'pending'; // Reset to pending for resubmission
//     }
//     await project.save();
    
//     // Create notification for creator with warning context
//     await Notification.create({
//       userId: project.creatorId,
//       type: 'milestone_rejected',
//       title: 'Milestone Rejected - Warning Issued',
//       message: `Your milestone for project "${project.title}" has been rejected. Please resubmit with improvements. Reason: ${rejectionReason}`,
//       data: { 
//         projectId: project._id, 
//         milestoneId: milestone._id,
//         feedback: feedback || '',
//         warningCount: (project.milestones.filter(m => m.status === 'rejected').length) // Warning Logic
//       }
//     });
    
//     res.json({
//       success: true,
//       message: 'Milestone rejected successfully. Creator must resubmit.',
//       data: milestone
//     });
    
//   } catch (error) {
//     console.error('Reject milestone error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // --- NEW MOCK ESCROW LOGIC (REQ 9-14) ---

// // @route   POST /api/admin/projects/:id/distribute-profits
// // @desc    Distribute profits after project completion (REQ 9, 10, 11, 12, 13)
// // @access  Private/Admin
// router.post('/projects/:id/distribute-profits', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { totalProfit } = req.body; // Input: Total Profit Generated
    
//     if (totalProfit === undefined || isNaN(totalProfit)) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Please provide a valid total profit amount' 
//       });
//     }

//     const project = await Project.findById(req.params.id);
//     if (!project) return res.status(404).json({ success: false, message: 'Project not found' });

//     if (project.status !== 'completed') {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Profits can only be distributed for completed projects' 
//       });
//     }

//     // Check if already distributed
//     if (project.financials && project.financials.profitDistributed) {
//       return res.status(400).json({ success: false, message: 'Profits already distributed for this project' });
//     }

//     const investments = await Investment.find({ projectId: project._id, status: 'completed' });
//     if (investments.length === 0) {
//       return res.status(400).json({ success: false, message: 'No investments found for this project' });
//     }

//     // Get Platform Fee (default to 5% if not found)
//     const feeConfig = await PlatformFee.findOne({ type: 'project_success', isActive: true });
//     const platformFeePercentage = feeConfig ? feeConfig.percentage : 5; 

//     const totalInvestedAmount = investments.reduce((sum, inv) => sum + inv.amount, 0);
//     const profitAmount = parseFloat(totalProfit);

//     // Logic: 50% Profit to Creator, 50% Profit to Investor
//     const creatorProfitShare = profitAmount * 0.50;
//     const totalInvestorProfitShare = profitAmount * 0.50;

//     const transactions = [];
//     const notifications = [];

//     // 1. Handle Investors (Return Principal + 50% Profit - Fee)
//     // Note: Principal was released to creator in milestones. 
//     // For the mock, we calculate the "Return" as if the Creator is paying back from the profit.
    
//     for (const investment of investments) {
//       const investor = await User.findById(investment.investorId);
//       let investorWallet = await Wallet.findOne({ userId: investor._id });
//       if (!investorWallet) {
//         investorWallet = new Wallet({ userId: investor._id, balance: 0 });
//       }

//       // Calculate individual share of the 50% investor profit pool
//       const investorWeight = investment.amount / totalInvestedAmount;
//       const investorProfitAmount = totalInvestorProfitShare * investorWeight;

//       // Total Return = Principal + Profit Share
//       const grossReturn = investment.amount + investorProfitAmount;

//       // Deduct Platform Fee
//       const feeAmount = grossReturn * (platformFeePercentage / 100);
//       const netPayout = grossReturn - feeAmount;

//       // Update Wallet
//       investorWallet.balance += netPayout;
//       investorWallet.updatedAt = Date.now();
//       await investorWallet.save();

//       // Record Transaction
//       const txn = new Transaction({
//         type: 'profit_distribution',
//         amount: netPayout,
//         fromUserId: project.creatorId, // Logical source
//         toUserId: investor._id,
//         projectId: project._id,
//         investmentId: investment._id,
//         status: 'completed',
//         feeAmount: feeAmount,
//         description: `Profit Return: Principal (${formatCurrency(investment.amount)}) + Profit Share (${formatCurrency(investorProfitAmount)}) - Fee`,
//         processedAt: Date.now()
//       });
//       await txn.save();
//       transactions.push(txn);

//       notifications.push({
//         userId: investor._id,
//         type: 'profit_received',
//         title: 'Investment Returned + Profit',
//         message: `Project "${project.title}" completed. You received ${formatCurrency(netPayout)} (Principal + Profit - Fees).`,
//         data: { projectId: project._id, amount: netPayout }
//       });
//     }

//     // 2. Handle Creator (50% Profit Share)
//     const creatorWallet = await Wallet.findOne({ userId: project.creatorId });
//     if (creatorWallet) {
//         creatorWallet.balance += creatorProfitShare;
//         creatorWallet.updatedAt = Date.now();
//         await creatorWallet.save();

//         const creatorTxn = new Transaction({
//             type: 'profit_distribution',
//             amount: creatorProfitShare,
//             fromUserId: null, // System generated profit
//             toUserId: project.creatorId,
//             projectId: project._id,
//             status: 'completed',
//             description: `Creator Profit Share (50% of ${formatCurrency(profitAmount)})`,
//             processedAt: Date.now()
//         });
//         await creatorTxn.save();
//         transactions.push(creatorTxn);
        
//         notifications.push({
//             userId: project.creatorId,
//             type: 'profit_share',
//             title: 'Profit Share Distributed',
//             message: `You received ${formatCurrency(creatorProfitShare)} as your 50% share of the project profit.`,
//             data: { projectId: project._id, amount: creatorProfitShare }
//         });
//     }

//     // 3. Update Project Records
//     project.financials.profitGenerated = profitAmount;
//     project.financials.profitDistributed = true;
//     project.financials.platformFeesPaid = transactions.reduce((sum, t) => sum + (t.feeAmount || 0), 0);
//     await project.save();

//     // Send Notifications
//     await Notification.insertMany(notifications);

//     res.json({
//       success: true,
//       message: 'Profits distributed successfully',
//       data: {
//         totalProfit: profitAmount,
//         creatorShare: creatorProfitShare,
//         totalInvestorShare: totalInvestorProfitShare,
//         totalFees: project.financials.platformFeesPaid,
//         transactionsCount: transactions.length
//       }
//     });

//   } catch (error) {
//     console.error('Distribute profits error:', error);
//     res.status(500).json({ success: false, message: 'Server error', error: error.message });
//   }
// });

// // @route   GET /api/admin/transactions
// // @desc    Get all transactions with pagination and filtering
// // @access  Private/Admin
// router.get('/transactions', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { page = 1, limit = 10, type, userId, status } = req.query;
    
//     const query = {};
    
//     if (type && type !== 'all') {
//       query.type = type;
//     }
    
//     if (userId) {
//       query.$or = [
//         { fromUserId: userId },
//         { toUserId: userId }
//       ];
//     }
    
//     if (status && status !== 'all') {
//       query.status = status;
//     }
    
//     const transactions = await Transaction.find(query)
//       .populate('fromUserId', 'name email')
//       .populate('toUserId', 'name email')
//       .populate('projectId', 'title')
//       .sort({ createdAt: -1 })
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await Transaction.countDocuments(query);
    
//     res.json({
//       success: true,
//       data: {
//         transactions,
//         pagination: {
//           page: parseInt(page),
//           limit: parseInt(limit),
//           total,
//           pages: Math.ceil(total / limit)
//         }
//       }
//     });
    
//   } catch (error) {
//     console.error('Get transactions error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   GET /api/admin/wallets
// // @desc    Get all wallets with pagination and filtering
// // @access  Private/Admin
// router.get('/wallets', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
//     const query = {};
    
//     if (minBalance !== undefined || maxBalance !== undefined) {
//       query.balance = {};
//       if (minBalance !== undefined) {
//         query.balance.$gte = parseFloat(minBalance);
//       }
//       if (maxBalance !== undefined) {
//         query.balance.$lte = parseFloat(maxBalance);
//       }
//     }
    
//     const wallets = await Wallet.find(query)
//       .populate('userId', 'name email role')
//       .sort({ balance: -1 })
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await Wallet.countDocuments(query);
    
//     const totalBalance = await Wallet.aggregate([
//       { $group: { _id: null, total: { $sum: '$balance' } } }
//     ]);
    
//     res.json({
//       success: true,
//       data: {
//         wallets,
//         totalBalance: totalBalance[0]?.total || 0,
//         pagination: {
//           page: parseInt(page),
//           limit: parseInt(limit),
//           total,
//           pages: Math.ceil(total / limit)
//         }
//       }
//     });
    
//   } catch (error) {
//     console.error('Get wallets error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   GET /api/admin/test-projects
// // @desc    Test endpoint to check projects in database
// // @access  Private/Admin
// router.get('/test-projects', protect, authorize('admin'), async (req, res) => {
//   try {
//     console.log('Admin test-projects accessed by:', req.user ? req.user.email : 'Unknown');
    
//     const allProjects = await Project.find().populate('creatorId', 'name email');
//     console.log(`Total projects found: ${allProjects.length}`);
    
//     const statusCounts = {
//       pending: await Project.countDocuments({ status: 'pending' }),
//       approved: await Project.countDocuments({ status: 'approved' }),
//       active: await Project.countDocuments({ status: 'active' }),
//       completed: await Project.countDocuments({ status: 'completed' }),
//       failed: await Project.countDocuments({ status: 'failed' }),
//       rejected: await Project.countDocuments({ status: 'rejected' })
//     };
    
//     res.json({
//       success: true,
//       message: 'Test endpoint',
//       data: {
//         totalProjects: allProjects.length,
//         statusCounts,
//         sampleProject: allProjects.length > 0 ? allProjects[0] : null,
//         allProjects: allProjects.map(p => ({
//           id: p._id,
//           title: p.title,
//           status: p.status,
//           creator: p.creatorId?.name
//         }))
//       }
//     });
//   } catch (error) {
//     console.error('Test endpoint error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Test endpoint failed',
//       error: error.message
//     });
//   }
// });

// // @route   GET /api/admin/notifications
// // @desc    Get admin notifications
// // @access  Private/Admin
// router.get('/notifications', protect, authorize('admin'), async (req, res) => {
//   try {
//     const notifications = await Notification.find({ userId: req.user._id })
//       .sort({ createdAt: -1 })
//       .limit(50);
    
//     res.json({
//       success: true,
//       data: notifications
//     });
//   } catch (error) {
//     console.error('Get notifications error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   PUT /api/admin/notifications/:id/read
// // @desc    Mark notification as read
// // @access  Private/Admin
// router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
//   try {
//     const notification = await Notification.findByIdAndUpdate(
//       req.params.id,
//       { isRead: true },
//       { new: true }
//     );
    
//     if (!notification) {
//       return res.status(404).json({
//         success: false,
//         message: 'Notification not found'
//       });
//     }
    
//     res.json({
//       success: true,
//       message: 'Notification marked as read',
//       data: notification
//     });
//   } catch (error) {
//     console.error('Mark notification as read error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   PUT /api/admin/notifications/read-all
// // @desc    Mark all notifications as read
// // @access  Private/Admin
// router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
//   try {
//     await Notification.updateMany(
//       { userId: req.user._id, isRead: false },
//       { isRead: true }
//     );
    
//     res.json({
//       success: true,
//       message: 'All notifications marked as read'
//     });
//   } catch (error) {
//     console.error('Mark all notifications as read error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   GET /api/admin/investments/pending
// // @desc    Get pending investments for admin approval
// // @access  Private/Admin
// router.get('/investments/pending', protect, authorize('admin'), async (req, res) => {
//   try {
//     const pendingInvestments = await Investment.find({ status: 'pending' })
//       .populate('projectId', 'title creatorId')
//       .populate('investorId', 'name email')
//       .sort({ createdAt: -1 });
    
//     res.json({
//       success: true,
//       data: pendingInvestments
//     });
//   } catch (error) {
//     console.error('Get pending investments error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   POST /api/admin/payments/process
// // @desc    Process payment from admin to creator
// // @access  Private/Admin
// router.post('/payments/process', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { investmentId } = req.body;
    
//     if (!investmentId) {
//       return res.status(400).json({
//         success: false,
//         message: 'Investment ID is required'
//       });
//     }
    
//     const investment = await Investment.findById(investmentId)
//       .populate('projectId', 'title creatorId');
    
//     if (!investment) {
//       return res.status(404).json({
//         success: false,
//         message: 'Investment not found'
//       });
//     }
    
//     if (investment.status !== 'pending') {
//       return res.status(400).json({
//         success: false,
//         message: 'Investment is not pending'
//       });
//     }
    
//     const creatorId = investment.projectId.creatorId;
//     const creator = await User.findById(creatorId);
    
//     if (!creator) {
//       return res.status(404).json({
//         success: false,
//         message: 'Creator not found'
//       });
//     }
    
//     let creatorWallet = await Wallet.findOne({ userId: creatorId });
//     if (!creatorWallet) {
//       creatorWallet = new Wallet({
//         userId: creatorId,
//         balance: 0
//       });
//       await creatorWallet.save();
//     }
    
//     const adminWallet = await Wallet.findOne({ userId: req.user.id });
    
//     if (!adminWallet || adminWallet.balance < investment.amount) {
//       return res.status(400).json({
//         success: false,
//         message: 'Insufficient funds in admin wallet'
//       });
//     }
    
//     const session = await mongoose.startSession();
    
//     try {
//       session.startTransaction();
      
//       adminWallet.balance -= investment.amount;
//       adminWallet.updatedAt = Date.now();
//       await adminWallet.save({ session });
      
//       creatorWallet.balance += investment.amount;
//       creatorWallet.updatedAt = Date.now();
//       await creatorWallet.save({ session });
      
//       const payment = new Payment({
//         investmentId: investment._id,
//         adminId: req.user.id,
//         creatorId: creatorId,
//         amount: investment.amount,
//         status: 'completed'
//       });
      
//       await payment.save({ session });
      
//       investment.status = 'completed';
//       await investment.save({ session });
      
//       const transaction = new Transaction({
//         type: 'payment_to_creator',
//         amount: investment.amount,
//         fromUserId: req.user.id,
//         toUserId: creatorId,
//         projectId: investment.projectId._id,
//         investmentId: investment._id,
//         status: 'completed',
//         description: `Payment to creator for project: ${investment.projectId.title}`,
//         paymentMethod: 'wallet',
//         processedAt: Date.now()
//       });
      
//       await transaction.save({ session });
      
//       await Notification.create([{
//         userId: creatorId,
//         type: 'payment_received',
//         title: 'Payment Received',
//         message: `You received ${formatCurrency(investment.amount)} for your project "${investment.projectId.title}"`,
//         data: { 
//           projectId: investment.projectId._id,
//           investmentId: investment._id,
//           amount: investment.amount
//         }
//       }], { session });
      
//       await session.commitTransaction();
      
//       res.json({
//         success: true,
//         message: 'Payment processed successfully',
//         data: {
//           paymentId: payment._id,
//           investmentId: investment._id,
//           amount: investment.amount
//         }
//       });
      
//     } catch (error) {
//       await session.abortTransaction();
//       throw error;
//     }
    
//   } catch (error) {
//     console.error('Process payment error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   GET /api/admin/payments
// // @desc    Get all payments
// // @access  Private/Admin
// router.get('/payments', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { page = 1, limit = 10, status } = req.query;
    
//     const query = {};
    
//     if (status && status !== 'all') {
//       query.status = status;
//     }
    
//     const payments = await Payment.find(query)
//       .populate('investmentId', 'amount')
//       .populate('adminId', 'name email')
//       .populate('creatorId', 'name email')
//       .populate({
//         path: 'investmentId',
//         populate: {
//           path: 'projectId',
//           select: 'title'
//         }
//       })
//       .sort({ createdAt: -1 })
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await Payment.countDocuments(query);
    
//     res.json({
//       success: true,
//       data: {
//         payments,
//         pagination: {
//           page: parseInt(page),
//           limit: parseInt(limit),
//           total,
//           pages: Math.ceil(total / limit)
//         }
//       }
//     });
    
//   } catch (error) {
//     console.error('Get payments error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });
// // @desc    Approve Milestone & Release Funds
// // @route   POST /api/admin/milestones/:id/approve
// router.post('/milestones/:id/approve', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { id } = req.params;
    
//     const milestoneRequest = await MilestoneRelease.findById(id);
//     if (!milestoneRequest) {
//       return res.status(404).json({ success: false, message: 'Milestone request not found' });
//     }

//     if (milestoneRequest.status !== 'pending') {
//       return res.status(400).json({ success: false, message: 'Milestone is not pending' });
//     }

//     const project = await Project.findById(milestoneRequest.projectId);
//     if (!project) return res.status(404).json({ success: false, message: 'Project not found' });

//     // Update Status
//     milestoneRequest.status = 'approved';
//     await milestoneRequest.save();

//     // Update Project Milestone Status
//     const milestoneIndex = milestoneRequest.milestoneIndex !== undefined ? milestoneRequest.milestoneIndex : 0;
//     if (project.milestones[milestoneIndex]) {
//       project.milestones[milestoneIndex].status = 'released';
//       project.milestones[milestoneIndex].actualCompletionDate = new Date();
//       await project.save();
//     }

//     // --- FUNDS TRANSFER LOGIC ---
//     const amountToRelease = milestoneRequest.amount;
//     const projectFunding = project.currentFunding;
//     const investments = await Investment.find({ projectId: project._id, status: 'completed' });

//     if (investments.length > 0 && projectFunding > 0) {
//       for (const investment of investments) {
//         const investorId = investment.investorId;
//         let investorWallet = await Wallet.findOne({ userId: investorId });
        
//         if (!investorWallet) continue; // Skip if no wallet (should exist)

//         // Calculate Share of this milestone
//         // Formula: (Investor Amount / Total Project Funding) * Milestone Amount
//         const shareRatio = investment.amount / projectFunding;
//         const payoutForThisInvestor = amountToRelease * shareRatio;

//         console.log(`Transferring ${payoutForThisInvestor} from Investor ${investorId} to Creator ${project.creatorId}`);

//         // Deduct from Investor Wallet
//         investorWallet.balance -= payoutForThisInvestor;
//         investorWallet.totalSent += payoutForThisInvestor;
//         await investorWallet.save();

//         // Add to Creator Wallet
//         let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
//         if (!creatorWallet) {
//           creatorWallet = new Wallet({ userId: project.creatorId, balance: 0 });
//         }
//         creatorWallet.balance += payoutForThisInvestor;
//         creatorWallet.totalReceived += payoutForThisInvestor;
//         await creatorWallet.save();

//         // Create Transaction Record (Investor -> Creator)
//         await Transaction.create({
//           fromUserId: investorId,
//           toUserId: project.creatorId,
//           projectId: project._id,
//           type: 'milestone_release',
//           amount: payoutForThisInvestor,
//           status: 'completed',
//           description: `Milestone ${milestoneIndex + 1} payment`
//         });
//       }
//     }

//     // Notify Creator
//     await Notification.create({
//       userId: project.creatorId,
//       type: 'milestone_approved',
//       title: 'Milestone Released',
//       message: `Milestone ${milestoneIndex + 1} for "${project.title}" has been approved. Funds released to your wallet.`,
//       data: { milestoneRequestId: milestoneRequest._id, amount: amountToRelease }
//     });

//     res.json({ success: true, message: 'Milestone approved and funds released.' });

//   } catch (error) {
//     console.error('Approve milestone error:', error);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });

// // @desc    Reject Milestone
// // @route   POST /api/admin/milestones/:id/reject
// router.post('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { feedback } = req.body;

//     const milestoneRequest = await MilestoneRelease.findById(id);
//     if (!milestoneRequest) {
//       return res.status(404).json({ success: false, message: 'Milestone request not found' });
//     }

//     milestoneRequest.status = 'rejected';
//     milestoneRequest.adminNotes = feedback || 'Rejected by admin.';
//     await milestoneRequest.save();

//     const project = await Project.findById(milestoneRequest.projectId);
    
//     // Reset project milestone status to pending so creator can submit again
//     if (project) {
//       const mIndex = milestoneRequest.milestoneIndex !== undefined ? milestoneRequest.milestoneIndex : 0;
//       if (project.milestones[mIndex]) {
//         project.milestones[mIndex].status = 'pending';
//         await project.save();
//       }
//     }

//     await Notification.create({
//       userId: project.creatorId,
//       type: 'milestone_rejected',
//       title: 'Milestone Rejected',
//       message: `Milestone ${milestoneRequest.milestoneIndex + 1} for "${project.title}" has been rejected. Reason: ${feedback}`,
//       data: { milestoneRequestId: milestoneRequest._id, feedback }
//     });

//     res.json({ success: true, message: 'Milestone rejected.' });
//   } catch (error) {
//     console.error('Reject milestone error:', error);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });

// // @desc    Distribute Project Profits (COMPLETED PROJECTS)
// // @route   POST /api/admin/projects/:id/distribute-profits
// router.post('/projects/:id/distribute-profits', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { totalRevenue } = req.body;

//     const project = await Project.findById(id);
//     if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
//     if (project.status !== 'completed') return res.status(400).json({ success: false, message: 'Project must be completed to distribute profits.' });

//     const revenue = parseFloat(totalRevenue);
//     const investmentCost = project.fundingGoal || project.currentFunding; // Using goal or actual raised
//     const netProfit = revenue > investmentCost ? revenue - investmentCost : 0;

//     if (netProfit <= 0) {
//        return res.status(400).json({ success: false, message: 'Revenue is less than investment cost. No profit to distribute.' });
//     }

//     const totalProfitShare = netProfit * 0.5; // 50% of Net Profit
//     const creatorShare = totalProfitShare;
//     const investorProfitShare = totalProfitShare;

//     const creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    
//     // Record of distributed profits
//     const distributionRecords = [];

//     // 1. Distribute to Creator
//     if (creatorWallet) {
//       creatorWallet.balance += creatorShare;
//       creatorWallet.totalReceived += creatorShare;
//       await creatorWallet.save();

//       distributionRecords.push({
//         userId: project.creatorId,
//         role: 'creator',
//         amount: creatorShare,
//         type: 'profit_share',
//         description: '50% Profit Share'
//       });
//     }

//     // 2. Distribute to Investors
//     const investments = await Investment.find({ projectId: project._id, status: 'completed' });
//     const projectFunding = project.currentFunding || project.fundingGoal;

//     for (const investment of investments) {
//       const investorId = investment.investorId;
//       const investorWallet = await Wallet.findOne({ userId: investorId });

//       if (investorWallet) {
//         // Calculate Share based on investment ratio
//         const investorRatio = investment.amount / projectFunding;
//         const investorProfit = investorProfitShare * investorRatio;
//         const investorPayout = investment.amount + investorProfit; // Principal + Profit

//         investorWallet.balance += investorPayout;
//         investorWallet.totalReceived += investorPayout;
//         await investorWallet.save();

//         distributionRecords.push({
//           userId: investorId,
//           role: 'investor',
//           amount: investorPayout,
//           type: 'investment_return_and_profit',
//           description: `Initial Return + Profit Share`
//         });

//         // Create Transaction (System/Project -> Investor)
//         await Transaction.create({
//           fromUserId: null, // System/Project Escrow
//           toUserId: investorId,
//           projectId: project._id,
//           type: 'profit_distribution',
//           amount: investorPayout,
//           status: 'completed',
//           description: `Investment Return + Profit (${investorRatio * 100}%)`
//         });
//       }
//     }

//     // Save Distribution Record
//     await ProfitDistribution.create({
//       projectId: project._id,
//       totalRevenue: revenue,
//       totalInvestmentCost: investmentCost,
//       netProfit,
//       creatorShare,
//       investorProfitShare,
//       status: 'completed'
//     });

//     // Notify Creator
//     if (creatorWallet) {
//         await Notification.create({
//           userId: project.creatorId,
//           type: 'profit_distributed',
//           title: 'Profits Distributed',
//           message: `Profits for "${project.title}" have been distributed to your wallet and investors.`,
//         });
//     }

//     // Notify Investors
//     investments.forEach(inv => {
//         Notification.create({
//           userId: inv.investorId,
//           type: 'profit_distributed',
//           title: 'Earnings Received',
//           message: `You have received your investment back plus profit for "${project.title}".`,
//         });
//     });

//     res.json({ 
//       success: true, 
//       message: 'Profits distributed successfully.',
//       breakdown: {
//         revenue,
//         cost: investmentCost,
//         netProfit,
//         creatorShare,
//         investorShare
//       }
//     });

//   } catch (error) {
//     console.error('Profit distribution error:', error);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });
// // @desc    Get Milestones (For Admin Approval View)
// // @route   GET /api/admin/milestones
// // @access  Private (Admin only)
// router.get('/milestones', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { status } = req.query;
//     const query = {};
//     if (status) query.status = status;

//     // IMPORTANT: Populate 'projectId' to get fundingGoal and currentFunding
//     const requests = await MilestoneRelease.find(query)
//       .populate('projectId', 'title fundingGoal currentFunding') 
//       .sort({ createdAt: -1 });

//     res.json({
//       success: true,
//       data: requests
//     });
//   } catch (error) {
//     console.error('Get milestones error:', error);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });

// // @desc    Get all investments (For Investors Tab)
// // @route   GET /api/admin/investments
// // @access  Private (Admin only)
// router.get('/investments', protect, authorize('admin'), async (req, res) => {
//   try {
//     const investments = await Investment.find({})
//       .populate('investorId', 'name email') 
//       .populate('projectId', 'title') 
//       .sort({ createdAt: -1 })
//       .limit(100);

//     res.json({
//       success: true,
//       data: {
//         investments
//       }
//     });
//   } catch (error) {
//     console.error('Get investments error:', error);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });

// // @desc    Approve Milestone & Release Funds (WITH GOAL CHECK & AUTO COMPLETE)
// // @route   POST /api/admin/milestones/:id/approve
// router.post('/milestones/:id/approve', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { id } = req.params;
//     const milestoneRequest = await MilestoneRelease.findById(id);
//     if (!milestoneRequest) {
//       return res.status(404).json({ success: false, message: 'Milestone request not found' });
//     }

//     const project = await Project.findById(milestoneRequest.projectId);
//     if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    
//     // --- CRITICAL CHECK: Is Funding Goal Met? ---
//     if (project.currentFunding < project.fundingGoal) {
//       return res.status(400).json({ 
//         success: false, 
//         message: `Funding Goal not yet met. Required: ${project.fundingGoal}, Current: ${project.currentFunding}. Cannot release funds.` 
//       });
//     }

//     if (milestoneRequest.status !== 'pending') {
//       return res.status(400).json({ success: false, message: 'Milestone is not pending' });
//     }
    
//     // --- FUNDS TRANSFER LOGIC ---
//     const amountToRelease = milestoneRequest.amount;
//     const projectFunding = project.currentFunding;
    
//     // Find investments in this project
//     const investments = await Investment.find({ projectId: project._id, status: 'completed' });

//     if (investments.length > 0 && projectFunding > 0) {
//       for (const investment of investments) {
//         const investorId = investment.investorId;
//         let investorWallet = await Wallet.findOne({ userId: investorId });
        
//         if (!investorWallet) continue;

//         // Calculate Share: (Investor Amount / Total Project Funding) * Milestone Amount
//         const shareRatio = investment.amount / projectFunding;
//         const payoutForThisInvestor = amountToRelease * shareRatio;

//         // Deduct from Investor Wallet
//         investorWallet.balance -= payoutForThisInvestor;
//         investorWallet.totalSent += payoutForThisInvestor;
//         await investorWallet.save();

//         // Add to Creator Wallet
//         let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
//         if (!creatorWallet) {
//           creatorWallet = new Wallet({ userId: project.creatorId, balance: 0 });
//         }
//         creatorWallet.balance += payoutForThisInvestor;
//         creatorWallet.totalReceived += payoutForThisInvestor;
//         await creatorWallet.save();

//         // Create Transaction Record (Investor -> Creator)
//         await Transaction.create({
//           fromUserId: investorId,
//           toUserId: project.creatorId,
//           projectId: project._id,
//           type: 'milestone_release',
//           amount: payoutForThisInvestor,
//           status: 'completed',
//           description: `Milestone ${milestoneRequest.milestoneIndex + 1} payment`
//         });
//       }
//     }

//     // Update Milestone Status
//     milestoneRequest.status = 'approved'; // or 'released' depending on schema
//     await milestoneRequest.save();

//     // Update Project Milestone Status
//     const milestoneIndex = milestoneRequest.milestoneIndex !== undefined ? milestoneRequest.milestoneIndex : 0;
//     if (project.milestones[milestoneIndex]) {
//       project.milestones[milestoneIndex].status = 'released';
//       project.milestones[milestoneIndex].actualCompletionDate = new Date();
//       await project.save();
//     }

//     // --- AUTO COMPLETION CHECK ---
//     // Check if ALL milestones are now released
//     const allReleased = project.milestones.every(m => m.status === 'released');
//     if (allReleased) {
//       project.status = 'completed';
//       await project.save();
      
//       // Notify Creator that project is complete
//       await Notification.create({
//         userId: project.creatorId,
//         type: 'project_completed',
//         title: 'Project Completed',
//         message: `Congratulations! Your project "${project.title}" is now marked as completed and all funds have been released.`,
//       });
//     } else {
//         // Notify Creator of single milestone release
//         await Notification.create({
//             userId: project.creatorId,
//             type: 'milestone_approved',
//             title: 'Milestone Released',
//             message: `Funds for Milestone ${milestoneIndex + 1} of "${project.title}" have been released to your wallet.`,
//         });
//     }

//     res.json({ 
//       success: true, 
//       message: 'Milestone approved and funds released successfully.' 
//     });

//   } catch (error) {
//     console.error('Approve milestone error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Reject Milestone (WITH FAIL CHECK)
// // @route   POST /api/admin/milestones/:id/reject
// router.post('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { feedback } = req.body;

//     const milestoneRequest = await MilestoneRelease.findById(id);
//     if (!milestoneRequest) {
//       return res.status(404).json({ success: false, message: 'Milestone request not found' });
//     }

//     const project = await Project.findById(milestoneRequest.projectId);
//     if (!project) return res.status(404).json({ success: false, message: 'Project not found' });

//     // Update Request Status
//     milestoneRequest.status = 'rejected';
//     milestoneRequest.adminNotes = feedback || 'Rejected by admin';
//     await milestoneRequest.save();

//     // --- REJECTION CHECK (3 Strikes = Failed) ---
//     // Count how many times milestones have been rejected
//     // We look at all milestone requests for this project with status 'rejected'
//     const rejectedRequests = await MilestoneRelease.find({ 
//       projectId: project._id, 
//       status: 'rejected' 
//     });

//     // Note: This logic counts individual milestone requests. 
//     // If Milestone 1 is rejected twice, it counts as 2 strikes.
//     if (rejectedRequests.length >= 3) {
//       project.status = 'failed';
//       await project.save();

//       // Notify Creator of Failure
//       await Notification.create({
//         userId: project.creatorId,
//         type: 'project_failed',
//         title: 'Project Failed',
//         message: `Your project "${project.title}" has been marked as failed due to excessive milestone rejections. Funds may not be fully releasable.`,
//         data: { reason: '3 Milestones rejected' }
//       });
//     } else {
//         // Notify Creator of Rejection (Allow Resubmission)
//         // Reset milestone status in project object to 'pending' so they can resubmit
//         const mIndex = milestoneRequest.milestoneIndex !== undefined ? milestoneRequest.milestoneIndex : 0;
//         if (project.milestones[mIndex]) {
//             project.milestones[mIndex].status = 'pending';
//             await project.save();
//         }

//         await Notification.create({
//             userId: project.creatorId,
//             type: 'milestone_rejected',
//             title: 'Milestone Rejected',
//             message: `Milestone ${mIndex + 1} for "${project.title}" has been rejected. Reason: "${feedback}". Please review and resubmit.`,
//             data: { feedback }
//         });
//     }

//     res.json({ success: true, message: 'Milestone rejected successfully.' });

//   } catch (error) {
//     console.error('Reject milestone error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });
// // ... inside routes/admin.js

// // --- NEW ROUTE: DISTRIBUTE MARKET SALES (SCENARIO WISE) ---
// // @desc    Distribute funds from External Market Sales (Fraud Protected)
// // @route   POST /api/admin/projects/:id/distribute-market-sales
// router.post('/projects/:id/distribute-market-sales', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { totalSalesAmount, proofLink } = req.body;
//     const { id: projectId } = req.params;

//     // 1. Validate Input
//     if (!totalSalesAmount || isNaN(totalSalesAmount) || parseFloat(totalSalesAmount) <= 0) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Please provide a valid total sales amount.' 
//       });
//     }

//     const sales = parseFloat(totalSalesAmount);

//     // 2. Get Project
//     const project = await Project.findById(projectId);
//     if (!project) {
//       return res.status(404).json({ success: false, message: 'Project not found' });
//     }

//     // 3. Get Platform User & Wallet (For Commission)
//     const platform = await User.findOne({ role: 'platform' });
//     if (!platform) {
//       return res.status(500).json({ success: false, message: 'Platform user not found' });
//     }

//     let platformWallet = await Wallet.findOne({ userId: platform._id });
//     if (!platformWallet) {
//       platformWallet = new Wallet({ userId: platform._id, balance: 0 });
//       await platformWallet.save();
//     }

//     // 4. Calculate Financials
//     const initialCost = project.fundingGoal || project.currentFunding; // Amount initially raised
//     const netProfit = sales - initialCost;

//     // Platform Commission (e.g., 2% of Total Revenue)
//     const platformCommissionRate = 0.02;
//     const platformFee = sales * platformCommissionRate;

//     // Remaining Profit after Fee
//     const profitAfterFee = netProfit - platformFee;

//     // 5. Logic Branch: LOSS vs PROFIT
//     let investorPayout = 0;
//     let creatorPayout = 0;
//     let message = '';
//     let isLoss = false;

//     if (profitAfterFee < 0) {
//       // --- LOSS SCENARIO (Investor Protection) ---
//       // Investors must get back their Initial Amount (Principal) no matter what.
//       investorPayout = initialCost;
//       creatorPayout = 0; // Creator gets nothing
//       isLoss = true;
//       message = 'Loss detected. Investors have been refunded their initial amount. Creator receives nothing.';

//     } else {
//       // --- PROFIT SCENARIO (50/50 Split) ---
//       const totalProfitPool = profitAfterFee;
//       const investorShare = totalProfitPool * 0.50; // 50% to Investors
//       const creatorShare = totalProfitPool * 0.50;  // 50% to Creator

//       // Investor Payout = Initial Principal + Investor Profit Share
//       investorPayout = initialCost + investorShare;
//       creatorPayout = creatorShare;
//       message = 'Profits distributed successfully. Split applied.';
//     }

//     // --- EXECUTE DISTRIBUTIONS ---

//     // A. Transfer Platform Fee to Platform Wallet
//     platformWallet.balance += platformFee;
//     platformWallet.totalReceived += platformFee;
//     await platformWallet.save();

//     await Transaction.create({
//       type: 'platform_fee',
//       amount: platformFee,
//       toUserId: platform._id, // Fee goes to Platform Wallet
//       projectId,
//       status: 'completed',
//       description: `Platform commission from external sales of project "${project.title}"`,
//       processedAt: Date.now()
//     });

//     // B. Transfer to Creator
//     if (creatorPayout > 0) {
//       let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
//       if (!creatorWallet) {
//         creatorWallet = new Wallet({ userId: project.creatorId, balance: 0 });
//         await creatorWallet.save();
//       }
      
//       creatorWallet.balance += creatorPayout;
//       creatorWallet.totalReceived += creatorPayout;
//       await creatorWallet.save();

//       await Transaction.create({
//         type: 'market_payout',
//         amount: creatorPayout,
//         fromUserId: null, // System/Market
//         toUserId: project.creatorId,
//         projectId,
//         status: 'completed',
//         description: `Profit share from market sales of project "${project.title}"`,
//         processedAt: Date.now()
//       });
//     }

//     // C. Transfer to Investors
//     const investments = await Investment.find({ projectId, status: 'completed' });
    
//     if (investments.length > 0) {
//       for (const investment of investments) {
//         let investorWallet = await Wallet.findOne({ userId: investment.investorId });
//         if (!investorWallet) {
//           investorWallet = new Wallet({ userId: investment.investorId, balance: 0 });
//           await investorWallet.save();
//         }

//         // Add Investor Payout (Principal + Profit Share or Refund)
//         investorWallet.balance += investorPayout;
//         investorWallet.totalReceived += investorPayout;
//         await investorWallet.save();

//         await Transaction.create({
//           type: isLoss ? 'principal_refund' : 'profit_distribution',
//           amount: investorPayout,
//           fromUserId: null, // System/Market
//           toUserId: investment.investorId,
//           projectId,
//           investmentId: investment._id,
//           status: 'completed',
//           description: isLoss 
//             ? `Refund of initial investment for project "${project.title}" (Loss)`
//             : `Principal return + Profit share from market sales of project "${project.title}"`,
//           processedAt: Date.now()
//         });

//         // Notify Investor
//         await Notification.create({
//           userId: investment.investorId,
//           type: isLoss ? 'loss_refund' : 'profit_received',
//           title: isLoss ? 'Investment Refunded' : 'Earnings Received',
//           message: isLoss 
//             ? `Your investment in "${project.title}" has been refunded due to project loss.`
//             : `You have received your investment back plus profit for project "${project.title}".`,
//         });
//       }
//     }

//     // D. Update Project Status
//     project.status = isLoss ? 'failed' : 'completed';
//     await project.save();

//     // E. Notifications
//     // Creator Notification
//     if (creatorPayout > 0) {
//       await Notification.create({
//         userId: project.creatorId,
//         type: 'market_payout_success',
//         title: 'Market Sales Payout',
//         message: `Your profit share ($${creatorPayout}) from market sales of "${project.title}" has been added to your wallet.`,
//       });
//     } else {
//       await Notification.create({
//         userId: project.creatorId,
//         type: 'market_loss',
//         title: 'Project Status Update',
//         message: `Project "${project.title}" has been marked as failed/loss. No funds distributed to creator.`,
//       });
//     }

//     // F. Response
//     res.json({
//       success: true,
//       message: message,
//       data: {
//         totalSales: sales,
//         platformFee: platformFee,
//         investorPayoutTotal: investorPayout * investments.length, // Total sent to investors
//         creatorPayout,
//         isLoss
//       }
//     });

//   } catch (error) {
//     console.error('Distribute Market Sales Error:', error);
//     res.status(500).json({ 
//       success: false, 
//       message: 'Server error' 
//     });
//   }
// });

const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Project = require('../models/Project');
const Investment = require('../models/Investment');
const PlatformFee = require('../models/PlatformFee');
const Transaction = require('../models/Transaction');
const MilestoneRelease = require('../models/MilestoneRelease');
const ProfitDistribution = require('../models/ProfitDistribution');
const Notification = require('../models/Notification');
const Wallet = require('../models/Wallet');
const Payment = require('../models/Payment');
const { protect, authorize } = require('../middleware/auth');

// Helper function to format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard (UPDATED WITH WALLETS)
// @access  Private/Admin
router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
  try {
    console.log('Admin dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
    // Platform Wallet (Commission)
    const platformUser = await User.findOne({ role: 'platform' });
    let platformWalletBalance = 0;
    let platformWalletId = null;
    if (platformUser) {
      const pWallet = await Wallet.findOne({ userId: platformUser._id });
      if (pWallet) {
        platformWalletBalance = pWallet.balance;
        platformWalletId = pWallet._id;
      }
    }

    // Escrow Wallet (Investors Held Funds)
    // Calculation: Total Invested - (Released to Creator + Fees Paid)
    const totalInvestedAmount = (await Investment.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]))[0]?.total || 0;

    const totalReleasedToCreator = (await Transaction.aggregate([
      { $match: { type: { $in: ['milestone_release', 'market_payout'] }, status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]))[0]?.total || 0;

    const totalFeesPaid = (await Transaction.aggregate([
      { $match: { type: 'platform_fee', status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]))[0]?.total || 0;

    const escrowBalance = totalInvestedAmount - totalReleasedToCreator - totalFeesPaid;

    // Basic statistics
    const totalUsers = await User.countDocuments();
    const totalProjects = await Project.countDocuments();
    const totalInvestments = await Investment.countDocuments();
    const totalTransactions = await Transaction.countDocuments();
    const totalMilestoneRequests = await MilestoneRelease.countDocuments();
    const totalWallets = await Wallet.countDocuments();

    // Role counts
    const creatorsCount = await User.countDocuments({ role: 'creator' });
    const investorsCount = await User.countDocuments({ role: 'investor' });
    const adminsCount = await User.countDocuments({ role: 'admin' });
    
    // Project Status Counts
    const pendingProjects = await Project.countDocuments({ status: 'pending' });
    const approvedProjects = await Project.countDocuments({ status: 'approved' });
    const activeProjects = await Project.countDocuments({ status: 'active' });
    const completedProjects = await Project.countDocuments({ status: 'completed' });
    const failedProjects = await Project.countDocuments({ status: 'failed' });
    const rejectedProjects = await Project.countDocuments({ status: 'rejected' });
    
    // Investment Stats
    const totalProfitGenerated = await Investment.aggregate([
      { $group: { _id: null, total: { $sum: '$profitReceived' } } }
    ]);
    
    const totalLossIncurred = await Investment.aggregate([
      { $group: { _id: null, total: { $sum: '$lossIncurred' } } }
    ]);
    
    // Financial Overview
    const financialOverview = {
      totalFundsRaised: totalInvestedAmount,
      totalCommission: platformWalletBalance,
      totalInvestorsBalance: escrowBalance,
      netProfit: (totalProfitGenerated[0]?.total || 0) - (totalLossIncurred[0]?.total || 0)
    };
    
    // Success metrics
    const successMetrics = {
      projectSuccessRate: totalProjects > 0 ? ((completedProjects / totalProjects) * 100).toFixed(2) : 0,
      averageInvestmentReturn: totalInvestments > 0 ? 
        ((totalProfitGenerated[0]?.total || 0) / (totalInvestedAmount || 1) * 100).toFixed(2) : 0,
      platformHealth: 'Good' 
    };

    // Recent Activities
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email role createdAt');
    
    const recentProjects = await Project.find()
      .sort({ createdAt: -1 })
      .populate('creatorId', 'name email')
      .select('title status fundingGoal currentFunding createdAt');
    
    const recentInvestments = await Investment.find()
      .sort({ createdAt: -1 })
      .populate('investorId', 'name email')
      .populate('projectId', 'title')
      .select('amount status createdAt');
    
    const pendingMilestoneRequests = await MilestoneRelease.find({ status: 'pending' })
      .sort({ createdAt: -1 })
      .populate('creatorId', 'name email')
      .populate('projectId', 'title fundingGoal currentFunding') // IMPORTANT: Populate goal/funding for tab logic
      .limit(10);

    const dashboardData = {
      stats: {
        totalUsers,
        totalProjects,
        totalInvestments,
        totalTransactions,
        totalMilestoneRequests,
        totalWallets
      },
      userStats: {
        creators: creatorsCount,
        investors: investorsCount,
        admins: adminsCount,
        regularUsers: totalUsers - creatorsCount - investorsCount - adminsCount
      },
      projectStats: {
        pending: pendingProjects,
        approved: approvedProjects,
        active: activeProjects,
        completed: completedProjects,
        failed: failedProjects,
        rejected: rejectedProjects
      },
      financialOverview,
      successMetrics,
      platformFees: await PlatformFee.find(),
      recentActivities: {
        users: recentUsers,
        projects: recentProjects,
        investments: recentInvestments,
        milestoneRequests: pendingMilestoneRequests
      },
      // Wallets Data for Dashboard
      wallets: {
        platformWallet: { balance: platformWalletBalance, id: platformWalletId, role: 'platform' },
        escrowWallet: { balance: escrowBalance, role: 'investor' }
      }
    };
    
    res.json({
      success: true,
      data: dashboardData
    });
    
  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/projects
// @desc    Get all projects with pagination and filtering
router.get('/projects', protect, authorize('admin'), async (req, res) => {
  try {
    console.log('Admin projects accessed by:', req.user ? req.user.email : 'Unknown');
    
    const { page = 1, limit = 10, status, category, search } = req.query;
    const query = {};
    
    if (status && status !== 'all') {
      query.status = status;
      console.log('Filtering by status:', status);
    }
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const sortOptions = {};
    sortOptions[req.query.sortBy || 'createdAt'] = (req.query.sortOrder || 'desc') === 'desc' ? -1 : 1;
    
    const projects = await Project.find(query)
      .populate('creatorId', 'name email')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Project.countDocuments(query);
    
    const projectStats = {
      total: total,
      byStatus: {
        pending: await Project.countDocuments({ status: 'pending' }),
        approved: await Project.countDocuments({ status: 'approved' }),
        active: await Project.countDocuments({ status: 'active' }),
        completed: await Project.countDocuments({ status: 'completed' }),
        failed: await Project.countDocuments({ status: 'failed' }),
        rejected: await Project.countDocuments({ status: 'rejected' })
      }
    };
    
    res.json({
      success: true,
      data: {
        projects,
        projectStats,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
    
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/projects/approved
// @desc    Get all approved projects with investor details
router.get('/projects/approved', protect, authorize('admin'), async (req, res) => {
  try {
    console.log('Admin approved projects accessed by:', req.user ? req.user.email : 'Unknown');
    
    const projects = await Project.find({ status: 'approved' })
      .populate('creatorId', 'name email')
      .sort({ createdAt: -1 });
    
    const projectsWithInvestors = await Promise.all(projects.map(async project => {
      const investments = await Investment.find({ 
        projectId: project._id, 
        status: 'completed' 
      })
      .populate('investorId', 'name email');
      
      const investors = investments.map(inv => ({
        _id: inv.investorId._id,
        name: inv.investorId.name,
        email: inv.investorId.email,
        amount: inv.amount,
        investmentDate: inv.createdAt
      }));
      
      return {
        ...project.toObject(),
        investors,
        investorsCount: investors.length,
        fundingProgress: project.fundingGoal > 0 ? 
          Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
      };
    }));
    
    res.json({
      success: true,
      data: { projects: projectsWithInvestors }
    });
    
  } catch (error) {
    console.error('Get approved projects error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   PUT /api/admin/projects/:id/status
// @desc    Update project status and set 2-month funding period on approval
router.put('/projects/:id/status', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    console.log('Received status update request:', { status, adminNotes });

    const validStatuses = ['draft', 'pending', 'approved', 'active', 'completed','rejected', 'failed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      console.log('Project status update failed: Invalid status', status);
      return res.status(400).json({ 
        success: false,
        message: 'Invalid status provided',
        receivedStatus: status,
        validStatuses
      });
    }

    const project = await Project.findById(req.params.id).populate('creatorId', 'name email');
    if (!project) {
      console.log('Project status update failed: Project not found', req.params.id);
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }

    if (project.status === 'completed' || project.status === 'failed' || project.status === 'cancelled') {
      console.log('Project status update failed: Project is in final state', project.status);
      return res.status(400).json({ 
        success: false,
        message: 'Cannot update status of completed, failed, or cancelled projects' 
      });
    }

    const update = { status };
    if (status === 'approved') {
      const today = new Date();
      update.approvedAt = today;
      update.publishedAt = today;
      const endDate = new Date(today);
      endDate.setMonth(today.getMonth() + 2);
      update['duration.endDate'] = endDate;
    }
    if (status === 'rejected') {
      update.adminNotes = adminNotes || '';
    }

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true }
    ).populate('creatorId', 'name email');

    await Notification.create({
      userId: updatedProject.creatorId._id,
      type: status === 'approved' ? 'project_approved' : 'project_rejected',
      title: `Project ${status}`,
      message: `Your project "${updatedProject.title}" has been ${status}${status === 'approved' ? ' and is now open for funding for 2 months' : ''}${status === 'rejected' && adminNotes ? `: ${adminNotes}` : ''}`,
      data: { projectId: updatedProject._id, newStatus: status }
    });

    if (status === 'approved') {
      const interestedInvestors = await User.find({
        role: 'investor',
        $or: [
          { 'investmentPreferences.categories': project.category },
          { 'investmentPreferences.minAmount': { $lte: project.fundingGoal } }
        ]
      }).limit(50);
      
      const investorNotifications = interestedInvestors.map(investor => ({
        userId: investor._id,
        type: 'new_investment_opportunity',
        title: 'New Investment Opportunity',
        message: `A new project "${project.title}" in ${project.category} has been approved and is open for investment.`,
        data: { 
          projectId: project._id,
          category: project.category,
          fundingGoal: project.fundingGoal
        },
        priority: 'medium',
        actionRequired: false,
        actionUrl: '/investor/opportunities'
      }));
      
      if (investorNotifications.length > 0) {
        await Notification.insertMany(investorNotifications);
      }
    }

    console.log(`Project ${updatedProject._id} status updated to ${status}`);
    res.json({
      success: true,
      data: updatedProject
    });
  } catch (error) {
    console.error('Update project status error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   POST /api/admin/projects/:id/activate
// @desc    Activate project when first milestone is completed or submitted
router.post('/projects/:id/activate', protect, authorize('admin'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    if (project.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Only approved projects can be activated'
      });
    }
    
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      { status: 'active' },
      { new: true }
    ).populate('creatorId', 'name email');
    
    await Notification.create({
      userId: updatedProject.creatorId._id,
      type: 'project_activated',
      title: 'Project Activated',
      message: `Your project "${updatedProject.title}" has been activated after completing the first milestone`,
      data: { projectId: updatedProject._id }
    });
    
    res.json({
      success: true,
      data: updatedProject
    });
  } catch (error) {
    console.error('Activate project error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/admin/projects/:id/distribute-market-sales
// @desc    Distribute Market Sales (PLATFORM COMMISSION + PROFIT SPLIT)
router.post('/projects/:id/distribute-market-sales', protect, authorize('admin'), async (req, res) => {
  try {
    // FIX: Key must match frontend request (totalSalesAmount)
    const { totalSalesAmount, proofLink } = req.body; 

    // Validation
    if (!totalSalesAmount || isNaN(totalSalesAmount) || parseFloat(totalSalesAmount) <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide a valid total sales amount.' 
      });
    }

    const sales = parseFloat(totalSalesAmount);

    // Get Project
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Get Wallets
    // A. Platform Wallet (Source of funds/Commission Holder)
    const platformUser = await User.findOne({ role: 'platform' });
    if (!platformUser) return res.status(500).json({ success: false, message: 'Platform user not found' });

    let platformWallet = await Wallet.findOne({ userId: platformUser._id });
    if (!platformWallet) {
      platformWallet = new Wallet({ userId: platformUser._id, balance: 0 });
      await platformWallet.save();
    }

    // B. Creator Wallet
    let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
    if (!creatorWallet) {
      creatorWallet = new Wallet({ userId: project.creatorId, balance: 0 });
      await creatorWallet.save();
    }

    // --- CALCULATION LOGIC ---

    // 1. Platform Fee (2% of Total Sales)
    const platformFee = sales * 0.02;

    // 2. Initial Cost
    const initialCost = project.fundingGoal || project.currentFunding; 
    const netProfit = sales > initialCost ? sales - initialCost : 0;
    const profitAfterFee = netProfit - platformFee;

    // 3. Platform Fee Transaction (Add to Platform Wallet)
    // In a real system, Sales Revenue goes to Platform Wallet first.
    platformWallet.balance += platformFee;
    platformWallet.totalReceived += platformFee;
    await platformWallet.save();
    
    await Transaction.create({
      type: 'platform_fee',
      amount: platformFee,
      toUserId: platformUser._id,
      projectId,
      status: 'completed',
      description: `Platform commission from external sales of project "${project.title}"`,
      processedAt: Date.now()
    });

    // 4. Logic Branch: LOSS vs PROFIT
    let investorPayout = 0;
    let creatorPayout = 0;
    let message = '';
    let isLoss = false;

    if (profitAfterFee <= 0) {
      // --- LOSS SCENARIO ---
      // Investors need their Initial Funding Back
      investorPayout = initialCost;
      creatorPayout = 0; // Creator gets nothing
      isLoss = true;
      message = 'Loss detected. Investors have been refunded initial funds. Creator receives nothing.';

      // TRANSFER: Move Investor Payout from Platform Wallet to Investor Wallets
      const investments = await Investment.find({ projectId, status: 'completed' });
      for (const investment of investments) {
        const investorId = investment.investorId;
        let investorWallet = await Wallet.findOne({ userId: investorId });
        if (!investorWallet) {
          investorWallet = new Wallet({ userId: investorId, balance: 0 });
          await investorWallet.save();
        }
        
        // Calculate Investor Share
        const shareRatio = investment.amount / initialCost;
        const finalPayout = initialCost * shareRatio;

        investorWallet.balance += finalPayout;
        investorWallet.totalReceived += finalPayout;
        await investorWallet.save();

        // Deduct from Platform Wallet
        platformWallet.balance -= finalPayout;
        await platformWallet.save();

        // Record Transaction
        await Transaction.create({
          type: 'principal_refund',
          amount: finalPayout,
          fromUserId: platformUser._id,
          toUserId: investorId,
          projectId,
          investmentId: investment._id,
          status: 'completed',
          description: `Refund of Initial Funding (Loss) for project "${project.title}"`,
          processedAt: Date.now()
        });
      }

      project.status = 'failed';
      await project.save();

    } else {
      // --- PROFIT SCENARIO ---
      const totalProfitShare = profitAfterFee * 0.50;
      creatorPayout = totalProfitShare;
      const investorProfitShare = totalProfitShare;
      
      // Investor Payout = Principal + Profit Share
      investorPayout = initialCost + investorProfitShare;
      message = 'Profits distributed successfully. Split applied.';

      // A. Pay Creator
      creatorWallet.balance += creatorPayout;
      creatorWallet.totalReceived += creatorPayout;
      await creatorWallet.save();

      await Transaction.create({
        fromUserId: null,
        toUserId: project.creatorId,
        type: 'market_payout',
        amount: creatorPayout,
        status: 'completed',
        description: `Profit Share (50% of Net Profit) from Market Sales of project "${project.title}"`,
        processedAt: Date.now()
      });

      // B. Pay Investors
      const investments = await Investment.find({ projectId, status: 'completed' });
      for (const investment of investments) {
        const investorId = investment.investorId;
        let investorWallet = await Wallet.findOne({ userId: investorId });
        if (!investorWallet) {
          investorWallet = new Wallet({ userId: investorId, balance: 0 });
          await investorWallet.save();
        }
        
        const shareRatio = investment.amount / initialCost;
        const finalPayout = initialCost * shareRatio + (investorProfitShare * shareRatio);

        investorWallet.balance += finalPayout;
        investorWallet.totalReceived += finalPayout;
        await investorWallet.save();
        
        // Deduct from Platform Wallet
        platformWallet.balance -= finalPayout;
        await platformWallet.save();

        await Transaction.create({
          fromUserId: platformUser._id,
          toUserId: investorId,
          type: 'profit_distribution',
          amount: finalPayout,
          status: 'completed',
          description: `Principal Return + Profit Share (Market Sales) for project "${project.title}"`,
          processedAt: Date.now()
        });
      }

      project.status = 'completed';
      await project.save();
    }

    // Notification for Creator
    if (creatorPayout > 0) {
      await Notification.create({
        userId: project.creatorId,
        type: 'market_payout_success',
        title: 'Market Sales Payout',
        message: `Your profit share ($${creatorPayout}) from market sales of "${project.title}" has been added to your wallet. (Platform commission deducted)`,
      });
    } else {
      await Notification.create({
        userId: project.creatorId,
        type: 'market_loss',
        title: 'Project Status Update',
        message: `Project "${project.title}" has been marked as failed/loss. No funds distributed to creator.`,
      });
    }

    res.json({ 
      success: true, 
      message: message,
      data: {
        totalSales: sales,
        platformFee: platformFee,
        creatorShare: creatorPayout,
        investorTotalPayout: investorPayout * investments.length || initialCost,
        isLoss
      }
    });

  } catch (error) {
    console.error('Distribute Market Sales Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/milestones
// @desc    Get all milestone requests
router.get('/milestones', protect, authorize('admin'), async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    const query = {};
    if (status && status !== 'all') query.status = status;

    const milestones = await MilestoneRelease.find(query)
      .populate('creatorId', 'name email')
      .populate('projectId', 'title fundingGoal currentFunding status') // IMPORTANT: Populate fields needed for tab
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await MilestoneRelease.countDocuments(query);
    
    res.json({
      success: true,
      data: {
        milestones,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
    
  } catch (error) {
    console.error('Get milestones error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   POST /api/admin/milestones/:id/release
// @desc    Release milestone payment to creator (WITH GOAL CHECK & AUTO COMPLETE)
router.post('/milestones/:id/release', protect, authorize('admin'), async (req, res) => {
  try {
    const milestone = await MilestoneRelease.findById(req.params.id);
    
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
    
    const project = await Project.findById(milestone.projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // --- CRITICAL CHECK: Is Funding Goal Met? ---
    if (project.currentFunding < project.fundingGoal) {
      return res.status(400).json({ 
        success: false, 
        message: `Funding Goal not yet met. Required: ${project.fundingGoal}, Current: ${project.currentFunding}.` 
      });
    }

    // --- FUNDS TRANSFER LOGIC ---
    const amountToRelease = milestone.amount;
    const projectFunding = project.currentFunding;
    const investments = await Investment.find({ projectId: project._id, status: 'completed' });

    if (investments.length > 0 && projectFunding > 0) {
      for (const investment of investments) {
        const investorId = investment.investorId;
        let investorWallet = await Wallet.findOne({ userId: investorId });
        if (!investorWallet) continue;

        // Calculate Share: (Investor Amount / Total Project Funding) * Milestone Amount
        const shareRatio = investment.amount / projectFunding;
        const payoutForThisInvestor = amountToRelease * shareRatio;

        console.log(`Transferring ${payoutForThisInvestor} from Investor ${investorId} to Creator ${project.creatorId}`);

        // Deduct from Investor Wallet
        investorWallet.balance -= payoutForThisInvestor;
        investorWallet.totalSent += payoutForThisInvestor;
        await investorWallet.save();

        // Add to Creator Wallet
        let creatorWallet = await Wallet.findOne({ userId: project.creatorId });
        if (!creatorWallet) {
          creatorWallet = new Wallet({ userId: project.creatorId, balance: 0 });
        }
        creatorWallet.balance += payoutForThisInvestor;
        creatorWallet.totalReceived += payoutForThisInvestor;
        await creatorWallet.save();

        // Create Transaction Record (Investor -> Creator)
        await Transaction.create({
          fromUserId: investorId,
          toUserId: project.creatorId,
          projectId: project._id,
          type: 'milestone_release',
          amount: payoutForThisInvestor,
          status: 'completed',
          description: `Milestone ${milestone.milestoneIndex + 1} payment`,
          processedAt: Date.now()
        });
      }
    }

    // Update Milestone Status
    milestone.status = 'approved';
    await milestone.save();

    // Update Project Milestone Status
    const milestoneIndex = milestone.milestoneIndex !== undefined ? milestone.milestoneIndex : 0;
    if (project.milestones[milestoneIndex]) {
      project.milestones[milestoneIndex].status = 'released';
      project.milestones[milestoneIndex].actualCompletionDate = new Date();
    }
    await project.save();

    // --- AUTO COMPLETION CHECK ---
    const approvedMilestonesCount = project.milestones.filter(m => m.status === 'released').length;
    if (approvedMilestonesCount === 3) {
      project.status = 'completed';
      await project.save();
      
      await Notification.create({
        userId: project.creatorId,
        type: 'project_completed',
        title: 'Project Completed',
        message: `Congratulations! Your project "${project.title}" is now marked as completed.`,
      });
    }

    // Notify Creator
    await Notification.create({
      userId: project.creatorId,
      type: 'milestone_approved',
      title: 'Milestone Approved',
      message: `Funds for Milestone ${milestoneIndex + 1} of "${project.title}" have been released to your wallet.`,
      data: { amount: amountToRelease }
    });

    res.json({
      success: true,
      message: 'Milestone approved and funds released.',
      data: {
        milestoneId: milestone._id,
        amount: milestone.amount
      }
    });
    
  } catch (error) {
    console.error('Release milestone error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/admin/milestones/:id/reject
// @desc    Reject milestone request
router.put('/milestones/:id/reject', protect, authorize('admin'), async (req, res) => {
  try {
    const { feedback, rejectionReason } = req.body;
    
    const milestone = await MilestoneRelease.findById(req.params.id);
    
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
    
    // Update milestone status
    milestone.status = 'rejected';
    milestone.reviewedBy = req.user.id;
    milestone.reviewedAt = Date.now();
    milestone.feedback = feedback || '';
    milestone.rejectionReason = rejectionReason || 'other';
    await milestone.save();
    
    const project = await Project.findById(milestone.projectId);
    
    // Reset milestone status in project object to pending
    const projectMilestone = project.milestones.find(m => m._id.toString() === milestone.milestoneId.toString());
    if (projectMilestone) {
        projectMilestone.status = 'pending';
    }
    await project.save();
    
    // --- REJECTION CHECK (3 Strikes) ---
    const rejectedRequests = await MilestoneRelease.find({ 
      projectId: project._id, 
      status: 'rejected' 
    });
    
    if (rejectedRequests.length >= 3) {
      project.status = 'failed';
      await project.save();
      
      await Notification.create({
        userId: project.creatorId,
        type: 'project_failed',
        title: 'Project Failed',
        message: `Your project "${project.title}" has been marked as failed due to excessive milestone rejections.`,
      });
    } else {
        await Notification.create({
          userId: project.creatorId,
          type: 'milestone_rejected',
          title: 'Milestone Rejected',
          message: `Your milestone for project "${project.title}" has been rejected. Please resubmit with improvements. Reason: ${rejectionReason}`,
          data: { 
            projectId: project._id, 
            milestoneId: milestone._id,
            feedback: feedback || '',
            warningCount: rejectedRequests.length
          }
        });
    }
    
    res.json({
      success: true,
      message: 'Milestone rejected successfully.',
      data: milestone
    });
    
  } catch (error) {
    console.error('Reject milestone error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/investments
// @desc    Get all investments (For Investors Tab)
router.get('/investments', protect, authorize('admin'), async (req, res) => {
  try {
    const investments = await Investment.find({})
      .populate('investorId', 'name email') 
      .populate('projectId', 'title') 
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({
      success: true,
      data: {
        investments
      }
    });
  } catch (error) {
    console.error('Get investments error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users with pagination and filtering
router.get('/users', protect, authorize('admin'), async (req, res) => {
  try {
    const { page = 1, limit = 10, minBalance, maxBalance } = req.query;
    
    const query = {};
    
    if (minBalance !== undefined || maxBalance !== undefined) {
      query.balance = {};
      if (minBalance !== undefined) {
        query.balance.$gte = parseFloat(minBalance);
      }
      if (maxBalance !== undefined) {
        query.balance.$lte = parseFloat(maxBalance);
      }
    }
    
    const wallets = await Wallet.find(query)
      .populate('userId', 'name email role')
      .sort({ balance: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Wallet.countDocuments(query);
    
    const totalBalance = await Wallet.aggregate([
      { $group: { _id: null, total: { $sum: '$balance' } } }
    ]);
    const users = await User.find()
    .sort({ createdAt: -1 }) // 🔥 latest users first
    .select('name email role isActive createdAt');

    
    res.json({
      success: true,
      data: {
        users,
        wallets,
        totalBalance: totalBalance[0]?.total || 0,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
    
  } catch (error) {
    console.error('Get wallets error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/wallets
// @desc    Get all wallets with pagination and filtering
router.get('/wallets', protect, authorize('admin'), async (req, res) => {
  try {
    const { page = 1, limit = 10, role, search } = req.query;
    const query = {};
    
    if (role && role !== 'all') {
      query.role = role;
    }
    if (search) {
      query.$or = [
        { 'name': { $regex: search, $options: 'i' } }, 
        { 'email': { $regex: search, $options: 'i' } }
      ];
    }

    // Finding users first to then get their wallets
    const users = await User.find(query).select('_id name email role');
    const userIds = users.map(u => u._id);
    
    // Find wallets belonging to these users
    const wallets = await Wallet.find({ userId: { $in: userIds } })
      .populate('userId', 'name email role')
      .sort({ balance: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Wallet.countDocuments({ userId: { $in: userIds } });
    
    res.json({
      success: true,
      data: {
        wallets,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/transactions
// @desc    Get all transactions
router.get('/transactions', protect, authorize('admin'), async (req, res) => {
  try {
    const { page = 1, limit = 10, type, userId, status } = req.query;
    const query = {};
    
    if (type && type !== 'all') {
      query.type = type;
    }
    if (userId) {
      query.$or = [
        { fromUserId: userId },
        { toUserId: userId }
      ];
    }
    if (status && status !== 'all') {
      query.status = status;
    }
    
    const transactions = await Transaction.find(query)
      .populate('fromUserId', 'name email')
      .populate('toUserId', 'name email')
      .populate('projectId', 'title')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Transaction.countDocuments(query);
    
    res.json({
      success: true,
      data: {
        transactions,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/admin/notifications
// @desc    Get admin notifications
router.get('/notifications', protect, authorize('admin'), async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);
    
    res.json({
      success: true,
      data: notifications
    });
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   PUT /api/admin/notifications/:id/read
// @desc    Mark notification as read
router.put('/notifications/:id/read', protect, authorize('admin'), async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    
    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Notification marked as read',
      data: notification
    });
  } catch (error) {
    console.error('Mark notification as read error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   PUT /api/admin/notifications/read-all
// @desc    Mark all notifications as read
router.put('/notifications/read-all', protect, authorize('admin'), async (req, res) => {
  try {
    await Notification.updateMany(
      { userId: req.user._id, isRead: false },
      { isRead: true }
    );
    
    res.json({
      success: true,
      message: 'All notifications marked as read'
    });
  } catch (error) {
    console.error('Mark all notifications as read error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

module.exports = router;