


// // const express = require('express');
// // const router = express.Router();
// // const Project = require('../models/Project');
// // const Investment = require('../models/Investment');
// // const User = require('../models/user');
// // const { protect } = require('../middleware/auth');

// // // @desc    Get featured projects
// // // @route   GET /api/projects/featured
// // // @access  Public
// // router.get('/featured', async (req, res) => {
// //   try {
// //     const projects = await Project.find({ 
// //       featured: true, 
// //       status: { $in: ['approved', 'active'] } 
// //     })
// //     .populate('creatorId', 'name email profile')
// //     .sort({ currentFunding: -1 })
// //     .limit(6);
    
// //     const enhancedProjects = projects.map(project => ({
// //       ...project.toObject(),
// //       fundingProgress: project.fundingGoal > 0 ? 
// //         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
// //     }));
    
// //     res.json({
// //       success: true,
// //       projects: enhancedProjects
// //     });
// //   } catch (error) {
// //     console.error('Get featured projects error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // // @desc    Get all projects
// // // @route   GET /api/projects
// // // @access  Public
// // router.get('/', async (req, res) => {
// //   try {
// //     console.log('Get all projects request received');
// //     const { 
// //       page = 1, 
// //       limit = 10, 
// //       category, 
// //       status, 
// //       sortBy = 'createdAt', 
// //       sortOrder = 'desc',
// //       search 
// //     } = req.query;
    
// //     const query = {};
    
// //     // Filter by category
// //     if (category) {
// //       query.category = category;
// //     }
    
// //     // Filter by status
// //     if (status) {
// //       query.status = status;
// //     } else {
// //       // By default, show both pending and active projects
// //       query.status = { $in: ['pending', 'active'] };
// //     }
    
// //     // Search functionality
// //     if (search) {
// //       query.$or = [
// //         { title: { $regex: search, $options: 'i' } },
// //         { description: { $regex: search, $options: 'i' } },
// //         { category: { $regex: search, $options: 'i' } }
// //       ];
// //     }
    
// //     const sortOptions = {};
// //     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
// //     const projects = await Project.find(query)
// //       .populate('creatorId', 'name email profile')
// //       .sort(sortOptions)
// //       .limit(limit * 1)
// //       .skip((page - 1) * limit);
    
// //     const total = await Project.countDocuments(query);
    
// //     // Add funding progress to each project
// //     const enhancedProjects = projects.map(project => ({
// //       ...project.toObject(),
// //       fundingProgress: project.fundingGoal > 0 ? 
// //         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// //       daysLeft: project.duration?.endDate ? 
// //         Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
// //     }));
    
// //     console.log(`Found ${projects.length} projects`);
// //     res.json({
// //       success: true,
// //       projects: enhancedProjects,
// //       pagination: {
// //         page: parseInt(page),
// //         limit: parseInt(limit),
// //         total,
// //         pages: Math.ceil(total / limit)
// //       }
// //     });
// //   } catch (error) {
// //     console.error('Get projects error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // // @desc    Create new project
// // // @route   POST /api/projects
// // // @access  Private (Creators only)
// // router.post('/', protect, async (req, res) => {
// //   try {
// //     console.log('Project creation attempt:', {
// //       user: req.user ? req.user.email : 'Unknown',
// //       role: req.user ? req.user.role : 'Unknown',
// //       body: req.body
// //     });
    
// //     // Check if user is a creator
// //     if (req.user.role !== 'creator') {
// //       console.log('Project creation failed: User is not a creator');
// //       return res.status(403).json({ 
// //         success: false,
// //         message: 'Only creators can create projects' 
// //       });
// //     }
    
// //     const {
// //       title,
// //       description,
// //       category,
// //       fundingGoal,
// //       minFunding,
// //       maxFunding,
// //       endDate,
// //       images
// //     } = req.body;
    
// //     console.log('Project data:', { title, description, category, fundingGoal, endDate });
    
// //     // Validate required fields
// //     if (!title || !description || !category || !fundingGoal || !endDate) {
// //       console.log('Project creation failed: Missing required fields');
// //       return res.status(400).json({ 
// //         success: false,
// //         message: 'Please provide all required fields' 
// //       });
// //     }
    
// //     // Validate endDate is in the future
// //     if (new Date(endDate) <= new Date()) {
// //       console.log('Project creation failed: End date is not in the future');
// //       return res.status(400).json({ 
// //         success: false,
// //         message: 'End date must be in the future' 
// //       });
// //     }
    
// //     // Calculate dates for duration
// //     const startDate = new Date();
// //     const fundingDeadline = new Date(startDate);
// //     fundingDeadline.setDate(fundingDeadline.getDate() + 30); // Set funding deadline 30 days after start date
    
// //     // Create project with proper structure
// //     const project = new Project({
// //       title,
// //       description,
// //       category, // Make sure this matches the enum values (capitalized)
// //       fundingGoal,
// //       minFunding: minFunding || fundingGoal * 0.5,
// //       maxFunding: maxFunding || fundingGoal * 2,
// //       creatorId: req.user._id, // Use creatorId instead of creator
// //       duration: {
// //         startDate,
// //         endDate: new Date(endDate),
// //         fundingDeadline
// //       },
// //       media: {
// //         images: images || []
// //       },
// //       status: 'pending' // Start with pending status
// //     });
    
// //     console.log('Saving project to database...');
// //     await project.save();
// //     console.log('Project saved successfully:', project._id);
    
// //     res.status(201).json({
// //       success: true,
// //       project
// //     });
// //   } catch (error) {
// //     console.error('Create project error:', error);
    
// //     // Handle validation errors
// //     if (error.name === 'ValidationError') {
// //       const messages = Object.values(error.errors).map(val => val.message);
// //       console.log('Validation errors:', messages);
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Validation Error',
// //         errors: messages
// //       });
// //     }
    
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // // @desc    Get single project
// // // @route   GET /api/projects/:id
// // // @access  Public
// // router.get('/:id', async (req, res) => {
// //   try {
// //     const project = await Project.findById(req.params.id)
// //       .populate('creatorId', 'name email profile');
    
// //     if (!project) {
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'Project not found' 
// //       });
// //     }
    
// //     // Get investments for this project
// //     const investments = await Investment.find({ 
// //       project: project._id, 
// //       status: 'completed' 
// //     })
// //     .populate('investor', 'name email profile')
// //     .sort({ createdAt: -1 });
    
// //     // Calculate project statistics
// //     const totalInvestors = new Set(investments.map(inv => inv.investor._id.toString())).size;
// //     const averageInvestment = investments.length > 0 ? 
// //       investments.reduce((sum, inv) => sum + inv.amount, 0) / investments.length : 0;
    
// //     const enhancedProject = {
// //       ...project.toObject(),
// //       fundingProgress: project.fundingGoal > 0 ? 
// //         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// //       daysLeft: project.duration?.endDate ? 
// //         Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0,
// //       totalInvestors,
// //       averageInvestment,
// //       investments: investments.slice(0, 10), // Show only first 10 investments
// //       totalInvestments: investments.length
// //     };
    
// //     res.json({
// //       success: true,
// //       project: enhancedProject
// //     });
// //   } catch (error) {
// //     console.error('Get project error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // // @desc    Update project
// // // @route   PUT /api/projects/:id
// // // @access  Private (Project owner only)
// // router.put('/:id', protect, async (req, res) => {
// //   try {
// //     const project = await Project.findById(req.params.id);
// //     if (!project) {
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'Project not found' 
// //       });
// //     }
    
// //     // Check if user owns the project
// //     if (project.creatorId.toString() !== req.user._id.toString()) {
// //       return res.status(403).json({ 
// //         success: false,
// //         message: 'Not authorized to update this project' 
// //       });
// //     }
    
// //     // Check if project can be updated
// //     if (project.status === 'completed' || project.status === 'failed') {
// //       return res.status(400).json({ 
// //         success: false,
// //         message: 'Cannot update completed or failed projects' 
// //       });
// //     }
    
// //     const {
// //       title,
// //       description,
// //       category,
// //       fundingGoal,
// //       minFunding,
// //       maxFunding,
// //       endDate,
// //       images
// //     } = req.body;
    
// //     // Update project fields
// //     if (title) project.title = title;
// //     if (description) project.description = description;
// //     if (category) project.category = category;
// //     if (fundingGoal) project.fundingGoal = fundingGoal;
// //     if (minFunding) project.minFunding = minFunding;
// //     if (maxFunding) project.maxFunding = maxFunding;
// //     if (endDate) {
// //       // Validate endDate is in the future
// //       if (new Date(endDate) <= new Date()) {
// //         return res.status(400).json({ 
// //           success: false,
// //           message: 'End date must be in the future' 
// //         });
// //       }
// //       project.duration.endDate = endDate;
// //     }
// //     if (images) project.media.images = images;
    
// //     await project.save();
    
// //     res.json({
// //       success: true,
// //       project
// //     });
// //   } catch (error) {
// //     console.error('Update project error:', error);
    
// //     // Handle validation errors
// //     if (error.name === 'ValidationError') {
// //       const messages = Object.values(error.errors).map(val => val.message);
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Validation Error',
// //         errors: messages
// //       });
// //     }
    
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // // @desc    Delete project
// // // @route   DELETE /api/projects/:id
// // // @access  Private (Project owner only)
// // router.delete('/:id', protect, async (req, res) => {
// //   try {
// //     const project = await Project.findById(req.params.id);
// //     if (!project) {
// //       return res.status(404).json({ 
// //         success: false,
// //         message: 'Project not found' 
// //       });
// //     }
    
// //     // Check if user owns the project
// //     if (project.creatorId.toString() !== req.user._id.toString()) {
// //       return res.status(403).json({ 
// //         success: false,
// //         message: 'Not authorized to delete this project' 
// //       });
// //     }
    
// //     // Check if project has investments
// //     const investments = await Investment.find({ project: project._id });
// //     if (investments.length > 0) {
// //       return res.status(400).json({ 
// //         success: false,
// //         message: 'Cannot delete project with active investments' 
// //       });
// //     }
    
// //     // Use deleteOne instead of remove
// //     await Project.deleteOne({ _id: project._id });
    
// //     res.json({
// //       success: true,
// //       message: 'Project deleted successfully'
// //     });
// //   } catch (error) {
// //     console.error('Delete project error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // // @desc    Get projects by category
// // // @route   GET /api/projects/category/:category
// // // @access  Public
// // router.get('/category/:category', async (req, res) => {
// //   try {
// //     const { category } = req.params;
// //     const { page = 1, limit = 10 } = req.query;
    
// //     // Validate category
// //     const validCategories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];
// //     if (!validCategories.includes(category)) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Invalid category'
// //       });
// //     }
    
// //     const projects = await Project.find({ 
// //       category, 
// //       status: { $in: ['pending', 'active'] }  // Include both pending and active
// //     })
// //     .populate('creatorId', 'name email profile')
// //     .sort({ currentFunding: -1 })
// //     .limit(limit * 1)
// //     .skip((page - 1) * limit);
    
// //     const total = await Project.countDocuments({ 
// //       category, 
// //       status: { $in: ['pending', 'active'] }  // Include both pending and active
// //     });
    
// //     const enhancedProjects = projects.map(project => ({
// //       ...project.toObject(),
// //       fundingProgress: project.fundingGoal > 0 ? 
// //         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
// //     }));
    
// //     res.json({
// //       success: true,
// //       projects: enhancedProjects,
// //       category,
// //       pagination: {
// //         page: parseInt(page),
// //         limit: parseInt(limit),
// //         total,
// //         pages: Math.ceil(total / limit)
// //       }
// //     });
// //   } catch (error) {
// //     console.error('Get projects by category error:', error);
// //     res.status(500).json({ 
// //       success: false,
// //       message: 'Server error',
// //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //     });
// //   }
// // });

// // module.exports = router;














// // routes/projects.js
// const express = require('express');
// const router = express.Router();
// const Project = require('../models/Project');
// const Investment = require('../models/Investment');
// const User = require('../models/user');
// const { protect } = require('../middleware/auth');

// // @desc    Get featured projects
// // @route   GET /api/projects/featured
// // @access  Public
// router.get('/featured', async (req, res) => {
//   try {
//     const projects = await Project.find({ 
//       featured: true, 
//       status: { $in: ['approved', 'active'] } 
//     })
//     .populate('creatorId', 'name email profile')
//     .sort({ currentFunding: -1 })
//     .limit(6);
    
//     const enhancedProjects = projects.map(project => ({
//       ...project.toObject(),
//       fundingProgress: project.fundingGoal > 0 ? 
//         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
//     }));
    
//     res.json({
//       success: true,
//       projects: enhancedProjects
//     });
//   } catch (error) {
//     console.error('Get featured projects error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @desc    Get all projects
// // @route   GET /api/projects
// // @access  Public
// router.get('/', async (req, res) => {
//   try {
//     console.log('Get all projects request received');
//     const { 
//       page = 1, 
//       limit = 10, 
//       category, 
//       status, 
//       sortBy = 'createdAt', 
//       sortOrder = 'desc',
//       search 
//     } = req.query;
    
//     const query = {};
    
//     // Filter by category
//     if (category) {
//       query.category = category;
//     }
    
//     // Filter by status
//     if (status) {
//       query.status = status;
//     } else {
//       // By default, show both pending and active projects
//       query.status = { $in: ['pending', 'active'] };
//     }
    
//     // Search functionality
//     if (search) {
//       query.$or = [
//         { title: { $regex: search, $options: 'i' } },
//         { description: { $regex: search, $options: 'i' } },
//         { category: { $regex: search, $options: 'i' } }
//       ];
//     }
    
//     const sortOptions = {};
//     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
//     const projects = await Project.find(query)
//       .populate('creatorId', 'name email profile')
//       .sort(sortOptions)
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await Project.countDocuments(query);
    
//     // Add funding progress to each project
//     const enhancedProjects = projects.map(project => ({
//       ...project.toObject(),
//       fundingProgress: project.fundingGoal > 0 ? 
//         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
//       daysLeft: project.duration?.endDate ? 
//         Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
//     }));
    
//     console.log(`Found ${projects.length} projects`);
//     res.json({
//       success: true,
//       projects: enhancedProjects,
//       pagination: {
//         page: parseInt(page),
//         limit: parseInt(limit),
//         total,
//         pages: Math.ceil(total / limit)
//       }
//     });
//   } catch (error) {
//     console.error('Get projects error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @desc    Get approved projects for investors
// // @route   GET /api/projects/approved
// // @access  Public
// router.get('/approved', async (req, res) => {
//   try {
//     console.log('Get approved projects request received');
//     const { 
//       page = 1, 
//       limit = 10, 
//       category, 
//       sortBy = 'createdAt', 
//       sortOrder = 'desc',
//       search 
//     } = req.query;
    
//     const query = { status: { $in: ['approved', 'active'] } };
    
//     // Filter by category
//     if (category) {
//       query.category = category;
//     }
    
//     // Search functionality
//     if (search) {
//       query.$or = [
//         { title: { $regex: search, $options: 'i' } },
//         { description: { $regex: search, $options: 'i' } },
//         { category: { $regex: search, $options: 'i' } }
//       ];
//     }
    
//     const sortOptions = {};
//     sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
//     const projects = await Project.find(query)
//       .populate('creatorId', 'name email profile')
//       .sort(sortOptions)
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const total = await Project.countDocuments(query);
    
//     // Add funding progress to each project
//     const enhancedProjects = projects.map(project => ({
//       ...project.toObject(),
//       fundingProgress: project.fundingGoal > 0 ? 
//         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
//       daysLeft: project.duration?.endDate ? 
//         Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
//     }));
    
//     console.log(`Found ${projects.length} approved projects`);
//     res.json({
//       success: true,
//       projects: enhancedProjects,
//       pagination: {
//         page: parseInt(page),
//         limit: parseInt(limit),
//         total,
//         pages: Math.ceil(total / limit)
//       }
//     });
//   } catch (error) {
//     console.error('Get approved projects error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @desc    Create new project
// // @route   POST /api/projects
// // @access  Private (Creators only)
// router.post('/', protect, async (req, res) => {
//   try {
//     console.log('Project creation attempt:', {
//       user: req.user ? req.user.email : 'Unknown',
//       role: req.user ? req.user.role : 'Unknown',
//       body: req.body
//     });
    
//     // Check if user is a creator
//     if (req.user.role !== 'creator') {
//       console.log('Project creation failed: User is not a creator');
//       return res.status(403).json({ 
//         success: false,
//         message: 'Only creators can create projects' 
//       });
//     }
    
//     const {
//       title,
//       description,
//       category,
//       fundingGoal,
//       minFunding,
//       maxFunding,
//       endDate,
//       images
//     } = req.body;
    
//     console.log('Project data:', { title, description, category, fundingGoal });
    
//     // Validate required fields
//     if (!title || !description || !category || !fundingGoal ) {
//       console.log('Project creation failed: Missing required fields');
//       return res.status(400).json({ 
//         success: false,
//         message: 'Please provide all required fields' 
//       });
//     }
    
//     // Validate endDate is in the future
//     if (new Date(endDate) <= new Date()) {
//       console.log('Project creation failed: End date is not in the future');
//       return res.status(400).json({ 
//         success: false,
//         message: 'End date must be in the future' 
//       });
//     }
    
//     // Calculate dates for duration
//     const startDate = new Date();
//     const fundingDeadline = new Date(startDate);
//     fundingDeadline.setDate(fundingDeadline.getDate() + 30); // Set funding deadline 30 days after start date
    
//     // Create project with proper structure
//     const project = new Project({
//       title,
//       description,
//       category, // Make sure this matches the enum values (capitalized)
//       fundingGoal,
//       minFunding: minFunding || fundingGoal * 0.5,
//       maxFunding: maxFunding || fundingGoal * 2,
//       creatorId: req.user._id, // Use creatorId instead of creator
//       duration: {
//         startDate,
//         endDate: new Date(endDate),
//         fundingDeadline
//       },
//       media: {
//         images: images || []
//       },
//       status: 'pending' // Start with pending status
//     });
    
//     console.log('Saving project to database...');
//     await project.save();
//     console.log('Project saved successfully:', project._id);
    
//     res.status(201).json({
//       success: true,
//       project
//     });
//   } catch (error) {
//     console.error('Create project error:', error);
    
//     // Handle validation errors
//     if (error.name === 'ValidationError') {
//       const messages = Object.values(error.errors).map(val => val.message);
//       console.log('Validation errors:', messages);
//       return res.status(400).json({
//         success: false,
//         message: 'Validation Error',
//         errors: messages
//       });
//     }
    
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @desc    Get single project
// // @route   GET /api/projects/:id
// // @access  Public
// router.get('/:id', async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id)
//       .populate('creatorId', 'name email profile');
    
//     if (!project) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Project not found' 
//       });
//     }
    
//     // Get investments for this project
//     const investments = await Investment.find({ 
//       project: project._id, 
//       status: 'completed' 
//     })
//     .populate('investor', 'name email profile')
//     .sort({ createdAt: -1 });
    
//     // Calculate project statistics
//     const totalInvestors = new Set(investments.map(inv => inv.investor._id.toString())).size;
//     const averageInvestment = investments.length > 0 ? 
//       investments.reduce((sum, inv) => sum + inv.amount, 0) / investments.length : 0;
    
//     const enhancedProject = {
//       ...project.toObject(),
//       fundingProgress: project.fundingGoal > 0 ? 
//         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
//       daysLeft: project.duration?.endDate ? 
//         Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0,
//       totalInvestors,
//       averageInvestment,
//       investments: investments.slice(0, 10), // Show only first 10 investments
//       totalInvestments: investments.length
//     };
    
//     res.json({
//       success: true,
//       project: enhancedProject
//     });
//   } catch (error) {
//     console.error('Get project error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @desc    Update project
// // @route   PUT /api/projects/:id
// // @access  Private (Project owner only)
// router.put('/:id', protect, async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id);
//     if (!project) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Project not found' 
//       });
//     }
    
//     // Check if user owns the project
//     if (project.creatorId.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ 
//         success: false,
//         message: 'Not authorized to update this project' 
//       });
//     }
    
//     // Check if project can be updated
//     if (project.status === 'completed' || project.status === 'failed') {
//       return res.status(400).json({ 
//         success: false,
//         message: 'Cannot update completed or failed projects' 
//       });
//     }
    
//     const {
//       title,
//       description,
//       category,
//       fundingGoal,
//       minFunding,
//       maxFunding,
//       endDate,
//       images
//     } = req.body;
    
//     // Update project fields
//     if (title) project.title = title;
//     if (description) project.description = description;
//     if (category) project.category = category;
//     if (fundingGoal) project.fundingGoal = fundingGoal;
//     if (minFunding) project.minFunding = minFunding;
//     if (maxFunding) project.maxFunding = maxFunding;
//     if (endDate) {
//       // Validate endDate is in the future
//       if (new Date(endDate) <= new Date()) {
//         return res.status(400).json({ 
//           success: false,
//           message: 'End date must be in the future' 
//         });
//       }
//       project.duration.endDate = endDate;
//     }
//     if (images) project.media.images = images;
    
//     await project.save();
    
//     res.json({
//       success: true,
//       project
//     });
//   } catch (error) {
//     console.error('Update project error:', error);
    
//     // Handle validation errors
//     if (error.name === 'ValidationError') {
//       const messages = Object.values(error.errors).map(val => val.message);
//       return res.status(400).json({
//         success: false,
//         message: 'Validation Error',
//         errors: messages
//       });
//     }
    
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @desc    Delete project
// // @route   DELETE /api/projects/:id
// // @access  Private (Project owner only)
// router.delete('/:id', protect, async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id);
//     if (!project) {
//       return res.status(404).json({ 
//         success: false,
//         message: 'Project not found' 
//       });
//     }
    
//     // Check if user owns the project
//     if (project.creatorId.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ 
//         success: false,
//         message: 'Not authorized to delete this project' 
//       });
//     }
    
//     // Check if project has investments
//     const investments = await Investment.find({ project: project._id });
//     if (investments.length > 0) {
//       return res.status(400).json({ 
//         success: false,
//         message: 'Cannot delete project with active investments' 
//       });
//     }
    
//     // Use deleteOne instead of remove
//     await Project.deleteOne({ _id: project._id });
    
//     res.json({
//       success: true,
//       message: 'Project deleted successfully'
//     });
//   } catch (error) {
//     console.error('Delete project error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // @desc    Get projects by category
// // @route   GET /api/projects/category/:category
// // @access  Public
// router.get('/category/:category', async (req, res) => {
//   try {
//     const { category } = req.params;
//     const { page = 1, limit = 10 } = req.query;
    
//     // Validate category
//     const validCategories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];
//     if (!validCategories.includes(category)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid category'
//       });
//     }
    
//     const projects = await Project.find({ 
//       category, 
//       status: { $in: ['pending', 'active'] }  // Include both pending and active
//     })
//     .populate('creatorId', 'name email profile')
//     .sort({ currentFunding: -1 })
//     .limit(limit * 1)
//     .skip((page - 1) * limit);
    
//     const total = await Project.countDocuments({ 
//       category, 
//       status: { $in: ['pending', 'active'] }  // Include both pending and active
//     });
    
//     const enhancedProjects = projects.map(project => ({
//       ...project.toObject(),
//       fundingProgress: project.fundingGoal > 0 ? 
//         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
//     }));
    
//     res.json({
//       success: true,
//       projects: enhancedProjects,
//       category,
//       pagination: {
//         page: parseInt(page),
//         limit: parseInt(limit),
//         total,
//         pages: Math.ceil(total / limit)
//       }
//     });
//   } catch (error) {
//     console.error('Get projects by category error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// module.exports = router;











































const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Investment = require('../models/Investment');
const User = require('../models/user');
const { protect } = require('../middleware/auth');

// @desc    Get featured projects
// @route   GET /api/projects/featured
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const projects = await Project.find({ 
      featured: true, 
      status: { $in: ['approved', 'active'] } 
    })
    .populate('creatorId', 'name email profile')
    .sort({ currentFunding: -1 })
    .limit(6);
    
    const enhancedProjects = projects.map(project => ({
      ...project.toObject(),
      fundingProgress: project.fundingGoal > 0 ? 
        Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
    }));
    
    res.json({
      success: true,
      projects: enhancedProjects
    });
  } catch (error) {
    console.error('Get featured projects error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
router.get('/', async (req, res) => {
  try {
    console.log('Get all projects request received');
    const { 
      page = 1, 
      limit = 10, 
      category, 
      status, 
      sortBy = 'createdAt', 
      sortOrder = 'desc',
      search 
    } = req.query;
    
    const query = {};
    
    if (category) query.category = category;
    if (status) {
      query.status = status;
    } else {
      query.status = { $in: ['pending', 'active'] };
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    const projects = await Project.find(query)
      .populate('creatorId', 'name email profile')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Project.countDocuments(query);
    
    const enhancedProjects = projects.map(project => ({
      ...project.toObject(),
      fundingProgress: project.fundingGoal > 0 ? 
        Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
      daysLeft: project.duration?.endDate ? 
        Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
    }));
    
    console.log(`Found ${projects.length} projects`);
    res.json({
      success: true,
      projects: enhancedProjects,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Get approved projects for investors
// @route   GET /api/projects/approved
// @access  Public
router.get('/approved', async (req, res) => {
  try {
    console.log('Get approved projects request received');
    const { 
      page = 1, 
      limit = 10, 
      category, 
      sortBy = 'createdAt', 
      sortOrder = 'desc',
      search 
    } = req.query;
    
    const query = { status: { $in: ['approved', 'active'] } };
    
    if (category) query.category = category;
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    const projects = await Project.find(query)
      .populate('creatorId', 'name email profile')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Project.countDocuments(query);
    
    const enhancedProjects = projects.map(project => ({
      ...project.toObject(),
      fundingProgress: project.fundingGoal > 0 ? 
        Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
      daysLeft: project.duration?.endDate ? 
        Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
    }));
    
    console.log(`Found ${projects.length} approved projects`);
    res.json({
      success: true,
      projects: enhancedProjects,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get approved projects error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Create new project
// @route   POST /api/projects
// @access  Private (Creators only)
router.post('/', protect, async (req, res) => {
  try {
    console.log('Project creation attempt:', {
      user: req.user ? req.user.email : 'Unknown',
      role: req.user ? req.user.role : 'Unknown',
      body: req.body
    });
    
    // Check if user is a creator
    if (req.user.role !== 'creator') {
      console.log('Project creation failed: User is not a creator');
      return res.status(403).json({ 
        success: false,
        message: 'Only creators can create projects' 
      });
    }
    
    const {
      title,
      description,
      category,
      fundingGoal,
      images
    } = req.body;
    
    console.log('Project data:', { title, description, category, fundingGoal });
    
    // Validate required fields
    const requiredFields = ['title', 'description', 'category', 'fundingGoal'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    if (missingFields.length) {
      console.log('Project creation failed: Missing required fields', missingFields);
      return res.status(400).json({ 
        success: false,
        message: 'Please provide all required fields',
        missing: missingFields
      });
    }
    
    // Validate fundingGoal is a valid number
    if (isNaN(fundingGoal) || Number(fundingGoal) < 100) {
      console.log('Project creation failed: Invalid funding goal');
      return res.status(400).json({ 
        success: false,
        message: 'Funding goal must be a number and at least $100'
      });
    }
    
    // Calculate dates for duration
    const startDate = new Date();
    const fundingDeadline = new Date(startDate);
    fundingDeadline.setDate(fundingDeadline.getDate() + 3); // 3 days admin approval window
    
    // Create project with proper structure
    const project = new Project({
      title,
      description,
      category,
      fundingGoal: Number(fundingGoal),
      creatorId: req.user._id,
      duration: {
        startDate,
        fundingDeadline
      },
      media: {
        images: images || []
      },
      status: 'pending'
    });
    
    console.log('Saving project to database...');
    await project.save();
    console.log('Project saved successfully:', project._id);
    
    res.status(201).json({
      success: true,
      project
    });
  } catch (error) {
    console.error('Create project error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      console.log('Validation errors:', messages);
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
});

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('creatorId', 'name email profile');
    
    if (!project) {
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }
    
    // Get investments for this project
    const investments = await Investment.find({ 
      project: project._id, 
      status: 'completed' 
    })
    .populate('investor', 'name email profile')
    .sort({ createdAt: -1 });
    
    // Calculate project statistics
    const totalInvestors = new Set(investments.map(inv => inv.investor._id.toString())).size;
    const averageInvestment = investments.length > 0 ? 
      investments.reduce((sum, inv) => sum + inv.amount, 0) / investments.length : 0;
    
    const enhancedProject = {
      ...project.toObject(),
      fundingProgress: project.fundingGoal > 0 ? 
        Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
      daysLeft: project.duration?.endDate ? 
        Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0,
      totalInvestors,
      averageInvestment,
      investments: investments.slice(0, 10),
      totalInvestments: investments.length
    };
    
    res.json({
      success: true,
      project: enhancedProject
    });
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private (Project owner only)
router.put('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }
    
    // Check if user owns the project
    if (project.creatorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to update this project' 
      });
    }
    
    // Check if project can be updated
    if (project.status === 'completed' || project.status === 'failed') {
      return res.status(400).json({ 
        success: false,
        message: 'Cannot update completed or failed projects' 
      });
    }
    
    const {
      title,
      description,
      category,
      fundingGoal,
      images
    } = req.body;
    
    // Update project fields
    if (title) project.title = title;
    if (description) project.description = description;
    if (category) project.category = category;
    if (fundingGoal) project.fundingGoal = Number(fundingGoal);
    if (images) project.media.images = images;
    
    await project.save();
    
    res.json({
      success: true,
      project
    });
  } catch (error) {
    console.error('Update project error:', error);
    
    // Handle validation errors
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
});

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private (Project owner only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }
    
    // Check if user owns the project
    if (project.creatorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to delete this project' 
      });
    }
    
    // Check if project has investments
    const investments = await Investment.find({ project: project._id });
    if (investments.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Cannot delete project with active investments' 
      });
    }
    
    await Project.deleteOne({ _id: project._id });
    
    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Get projects by category
// @route   GET /api/projects/category/:category
// @access  Public
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    // Validate category
    const validCategories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category'
      });
    }
    
    const projects = await Project.find({ 
      category, 
      status: { $in: ['pending', 'active'] } 
    })
    .populate('creatorId', 'name email profile')
    .sort({ currentFunding: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);
    
    const total = await Project.countDocuments({ 
      category, 
      status: { $in: ['pending', 'active'] } 
    });
    
    const enhancedProjects = projects.map(project => ({
      ...project.toObject(),
      fundingProgress: project.fundingGoal > 0 ? 
        Math.round((project.currentFunding / project.fundingGoal) * 100) : 0
    }));
    
    res.json({
      success: true,
      projects: enhancedProjects,
      category,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get projects by category error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;