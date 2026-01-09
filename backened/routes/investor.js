


// // // // // // // // const express = require('express');
// // // // // // // // const router = express.Router();
// // // // // // // // const Project = require('../models/Project');
// // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // const User = require('../models/user');
// // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // const ProfitDistribution = require('../models/ProfitDistribution');
// // // // // // // // const Notification = require('../models/Notification');
// // // // // // // // const { protect, authorize } = require('../middleware/auth');
// // // // // // // // const profitLossCalculator = require('../utils/profitLossCalculator');

// // // // // // // // // All routes require investor role
// // // // // // // // router.use(protect);
// // // // // // // // router.use(authorize('investor'));

// // // // // // // // // Helper function to calculate investment metrics
// // // // // // // // const calculateInvestmentMetrics = (investments) => {
// // // // // // // //   const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
// // // // // // // //   const totalReturns = investments.reduce((sum, inv) => sum + inv.actualReturn, 0);
// // // // // // // //   const totalProfit = investments.reduce((sum, inv) => sum + inv.profitReceived, 0);
// // // // // // // //   const totalLoss = investments.reduce((sum, inv) => sum + inv.lossIncurred, 0);
  
// // // // // // // //   const activeInvestments = investments.filter(inv => inv.status === 'completed');
// // // // // // // //   const profitableInvestments = investments.filter(inv => inv.profitReceived > 0);
// // // // // // // //   const lossInvestments = investments.filter(inv => inv.lossIncurred > 0);
  
// // // // // // // //   const averageROI = totalInvested > 0 ? ((totalReturns - totalInvested) / totalInvested) * 100 : 0;
// // // // // // // //   const successRate = investments.length > 0 ? (profitableInvestments.length / investments.length) * 100 : 0;
  
// // // // // // // //   return {
// // // // // // // //     totalInvested,
// // // // // // // //     totalReturns,
// // // // // // // //     totalProfit,
// // // // // // // //     totalLoss,
// // // // // // // //     netProfit: totalProfit - totalLoss,
// // // // // // // //     activeInvestments: activeInvestments.length,
// // // // // // // //     profitableInvestments: profitableInvestments.length,
// // // // // // // //     lossInvestments: lossInvestments.length,
// // // // // // // //     averageROI,
// // // // // // // //     successRate,
// // // // // // // //     currentPortfolioValue: totalReturns + (totalInvested - totalLoss)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // Helper function to assess project risk
// // // // // // // // const assessProjectRisk = (project) => {
// // // // // // // //   let riskScore = 0;
// // // // // // // //   let riskFactors = [];
  
// // // // // // // //   // Funding progress risk
// // // // // // // //   const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
// // // // // // // //   if (fundingProgress < 50) {
// // // // // // // //     riskScore += 30;
// // // // // // // //     riskFactors.push('Low funding progress');
// // // // // // // //   }
  
// // // // // // // //   // Timeline risk
// // // // // // // //   if (project.duration?.endDate && new Date(project.duration.endDate) < new Date()) {
// // // // // // // //     riskScore += 40;
// // // // // // // //     riskFactors.push('Project deadline passed');
// // // // // // // //   }
  
// // // // // // // //   // Creator experience risk
// // // // // // // //   const creatorProjects = 0; // Would need to query creator's other projects
// // // // // // // //   if (creatorProjects < 2) {
// // // // // // // //     riskScore += 20;
// // // // // // // //     riskFactors.push('Inexperienced creator');
// // // // // // // //   }
  
// // // // // // // //   // Milestone completion risk
// // // // // // // //   const milestones = project.milestones || [];
// // // // // // // //   const completedMilestones = milestones.filter(m => m.status === 'completed');
// // // // // // // //   if (milestones.length > 0 && completedMilestones.length / milestones.length < 0.5) {
// // // // // // // //     riskScore += 25;
// // // // // // // //     riskFactors.push('Poor milestone completion');
// // // // // // // //   }
  
// // // // // // // //   // Determine risk level
// // // // // // // //   let riskLevel = 'low';
// // // // // // // //   if (riskScore >= 60) riskLevel = 'high';
// // // // // // // //   else if (riskScore >= 30) riskLevel = 'medium';
  
// // // // // // // //   return {
// // // // // // // //     riskLevel,
// // // // // // // //     riskScore,
// // // // // // // //     riskFactors,
// // // // // // // //     confidence: Math.max(0, 100 - riskScore)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // @desc    Get investor dashboard
// // // // // // // // // @route   GET /api/investor/dashboard
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/dashboard', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     // Get investor details
// // // // // // // //     const investor = await User.findById(investorId).select('-password');
    
// // // // // // // //     // Get all investments by this investor
// // // // // // // //     const investments = await Investment.find({ investor: investorId })
// // // // // // // //       .populate('project', 'title description status fundingGoal currentFunding creator milestones riskAssessment')
// // // // // // // //       .populate('creator', 'name email')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Calculate investment metrics
// // // // // // // //     const metrics = calculateInvestmentMetrics(investments);
    
// // // // // // // //     // Get project details for invested projects
// // // // // // // //     const projectIds = investments.map(inv => inv.project._id);
// // // // // // // //     const projects = await Project.find({ _id: { $in: projectIds } })
// // // // // // // //       .populate('creator', 'name email profile');
    
// // // // // // // //     // Get recommended projects (not invested in, approved status)
// // // // // // // //     const investedProjectIds = investments.map(inv => inv.project._id.toString());
// // // // // // // //     const recommendedProjects = await Project.find({
// // // // // // // //       _id: { $nin: investedProjectIds },
// // // // // // // //       status: 'approved'
// // // // // // // //     })
// // // // // // // //     .populate('creator', 'name profile')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Assess risk for recommended projects
// // // // // // // //     const recommendedWithRisk = recommendedProjects.map(project => ({
// // // // // // // //       ...project.toObject(),
// // // // // // // //       riskAssessment: assessProjectRisk(project),
// // // // // // // //       fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0
// // // // // // // //     }));
    
// // // // // // // //     // Get recent transactions
// // // // // // // //     const recentTransactions = await Transaction.find({
// // // // // // // //       $or: [
// // // // // // // //         { fromUser: investorId },
// // // // // // // //         { toUser: investorId }
// // // // // // // //       ]
// // // // // // // //     })
// // // // // // // //     .populate('fromUser', 'name')
// // // // // // // //     .populate('toUser', 'name')
// // // // // // // //     .populate('project', 'title')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Get profit distributions
// // // // // // // //     const profitDistributions = await ProfitDistribution.find({
// // // // // // // //       'distributions.user': investorId
// // // // // // // //     })
// // // // // // // //     .populate('project', 'title')
// // // // // // // //     .sort({ createdAt: -1 });
    
// // // // // // // //     // Get unread notifications
// // // // // // // //     const unreadNotifications = await Notification.find({
// // // // // // // //       user: investorId,
// // // // // // // //       isRead: false
// // // // // // // //     }).sort({ createdAt: -1 });
    
// // // // // // // //     // Prepare investment portfolio
// // // // // // // //     const portfolio = investments.map(investment => {
// // // // // // // //       const project = investment.project;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // // // //       const milestones = project.milestones || [];
// // // // // // // //       const completedMilestones = milestones.filter(m => m.status === 'completed');
      
// // // // // // // //       // Calculate expected returns
// // // // // // // //       const expectedReturnAmount = investment.amount * (1 + (investment.expectedReturn / 100));
// // // // // // // //       const actualROI = investment.amount > 0 ? ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         id: investment._id,
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // // // // //           creator: project.creator,
// // // // // // // //           category: project.category,
// // // // // // // //           duration: project.duration
// // // // // // // //         },
// // // // // // // //         investment: {
// // // // // // // //           amount: investment.amount,
// // // // // // // //           investmentType: investment.investmentType,
// // // // // // // //           expectedReturn: investment.expectedReturn,
// // // // // // // //           expectedReturnAmount,
// // // // // // // //           actualReturn: investment.actualReturn,
// // // // // // // //           actualROI,
// // // // // // // //           profitReceived: investment.profitReceived,
// // // // // // // //           lossIncurred: investment.lossIncurred,
// // // // // // // //           status: investment.status,
// // // // // // // //           createdAt: investment.createdAt
// // // // // // // //         },
// // // // // // // //         riskAssessment,
// // // // // // // //         milestones: {
// // // // // // // //           total: milestones.length,
// // // // // // // //           completed: completedMilestones.length,
// // // // // // // //           completionRate: milestones.length > 0 ? (completedMilestones.length / milestones.length) * 100 : 0,
// // // // // // // //           nextMilestone: milestones.find(m => m.status === 'pending')
// // // // // // // //         },
// // // // // // // //         performance: {
// // // // // // // //           isProfitable: investment.profitReceived > 0,
// // // // // // // //           hasLoss: investment.lossIncurred > 0,
// // // // // // // //           netReturn: investment.actualReturn - investment.amount,
// // // // // // // //           returnPercentage: actualROI
// // // // // // // //         }
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     // Calculate portfolio diversification
// // // // // // // //     const diversification = {
// // // // // // // //       byCategory: {},
// // // // // // // //       byRiskLevel: { low: 0, medium: 0, high: 0 },
// // // // // // // //       byStatus: {}
// // // // // // // //     };
    
// // // // // // // //     portfolio.forEach(item => {
// // // // // // // //       const category = item.project.category || 'other';
// // // // // // // //       const riskLevel = item.riskAssessment.riskLevel;
// // // // // // // //       const status = item.investment.status;
      
// // // // // // // //       diversification.byCategory[category] = (diversification.byCategory[category] || 0) + item.investment.amount;
// // // // // // // //       diversification.byRiskLevel[riskLevel] += item.investment.amount;
// // // // // // // //       diversification.byStatus[status] = (diversification.byStatus[status] || 0) + item.investment.amount;
// // // // // // // //     });
    
// // // // // // // //     // Get market insights
// // // // // // // //     const marketInsights = {
// // // // // // // //       trendingCategories: ['Technology', 'Healthcare', 'Education'], // Would calculate from actual data
// // // // // // // //       averageROI: 15.5, // Would calculate from platform data
// // // // // // // //       successRate: 68.2, // Would calculate from platform data
// // // // // // // //       recommendedInvestment: metrics.totalInvested > 0 ? metrics.totalInvested * 0.1 : 1000 // 10% of current portfolio
// // // // // // // //     };
    
// // // // // // // //     const dashboardData = {
// // // // // // // //       user: {
// // // // // // // //         id: investor._id,
// // // // // // // //         name: investor.name,
// // // // // // // //         email: investor.email,
// // // // // // // //         role: investor.role,
// // // // // // // //         profile: investor.profile,
// // // // // // // //         financial: investor.financial
// // // // // // // //       },
// // // // // // // //       metrics,
// // // // // // // //       portfolio,
// // // // // // // //       recommendedProjects: recommendedWithRisk,
// // // // // // // //       recentTransactions,
// // // // // // // //       profitDistributions,
// // // // // // // //       unreadNotifications: unreadNotifications.length,
// // // // // // // //       diversification,
// // // // // // // //       marketInsights,
// // // // // // // //       alerts: {
// // // // // // // //         lowRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'low').length,
// // // // // // // //         highRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'high').length,
// // // // // // // //         projectsNeedingAttention: portfolio.filter(p => p.project.status === 'failed' || p.investment.status === 'lost').length,
// // // // // // // //         profitableProjects: portfolio.filter(p => p.investment.profitReceived > 0).length
// // // // // // // //       },
// // // // // // // //       quickStats: {
// // // // // // // //         totalProjects: portfolio.length,
// // // // // // // //         activeProjects: portfolio.filter(p => ['active', 'funding'].includes(p.project.status)).length,
// // // // // // // //         completedProjects: portfolio.filter(p => p.project.status === 'completed').length,
// // // // // // // //         averageInvestment: portfolio.length > 0 ? metrics.totalInvested / portfolio.length : 0
// // // // // // // //       }
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: dashboardData
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investor dashboard error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error' 
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Make new investment
// // // // // // // // // @route   POST /api/investor/invest
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.post('/invest', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
// // // // // // // //     // Check if project exists and is approved
// // // // // // // //     const project = await Project.findById(projectId);
// // // // // // // //     if (!project || project.status !== 'approved') {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Project not available for investment' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Check if investor has already invested in this project
// // // // // // // //     const existingInvestment = await Investment.findOne({
// // // // // // // //       project: projectId,
// // // // // // // //       investor: investorId
// // // // // // // //     });
    
// // // // // // // //     if (existingInvestment) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Already invested in this project' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Create investment
// // // // // // // //     const investment = new Investment({
// // // // // // // //       project: projectId,
// // // // // // // //       investor: investorId,
// // // // // // // //       amount,
// // // // // // // //       investmentType,
// // // // // // // //       expectedReturn: expectedReturn || 20, // Default 20% expected return
// // // // // // // //       status: 'completed'
// // // // // // // //     });
    
// // // // // // // //     await investment.save();
    
// // // // // // // //     // Update project funding
// // // // // // // //     project.currentFunding += amount;
// // // // // // // //     project.backersCount += 1;
// // // // // // // //     await project.save();
    
// // // // // // // //     // Create transaction record
// // // // // // // //     const transaction = new Transaction({
// // // // // // // //       type: 'investment',
// // // // // // // //       amount,
// // // // // // // //       fromUser: investorId,
// // // // // // // //       toUser: project.creator,
// // // // // // // //       project: projectId,
// // // // // // // //       investment: investment._id,
// // // // // // // //       status: 'completed',
// // // // // // // //       description: `Investment in project: ${project.title}`
// // // // // // // //     });
    
// // // // // // // //     await transaction.save();
    
// // // // // // // //     // Update investor's financial info
// // // // // // // //     const investor = await User.findById(investorId);
// // // // // // // //     investor.financial.totalInvested += amount;
// // // // // // // //     await investor.save();
    
// // // // // // // //     // Create notification for creator
// // // // // // // //     await Notification.create({
// // // // // // // //       user: project.creator,
// // // // // // // //       type: 'investment_received',
// // // // // // // //       title: 'New Investment Received',
// // // // // // // //       message: `New investment of $${amount} received for project: ${project.title}`,
// // // // // // // //       data: { projectId, investmentId: investment._id, amount }
// // // // // // // //     });
    
// // // // // // // //     res.status(201).json({ 
// // // // // // // //       success: true,
// // // // // // // //       message: 'Investment successful',
// // // // // // // //       investment 
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investment error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error' 
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Get investor's investments
// // // // // // // // // @route   GET /api/investor/investments
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/investments', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { status } = req.query;
    
// // // // // // // //     const query = { investor: investorId };
// // // // // // // //     if (status) {
// // // // // // // //       query.status = status;
// // // // // // // //     }
    
// // // // // // // //     const investments = await Investment.find(query)
// // // // // // // //       .populate('project', 'title description status fundingGoal currentFunding creator')
// // // // // // // //       .populate('creator', 'name email')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     const enhancedInvestments = investments.map(investment => {
// // // // // // // //       const project = investment.project;
// // // // // // // //       const roi = investment.amount > 0 ? 
// // // // // // // //         ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         ...investment.toObject(),
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           creator: project.creator
// // // // // // // //         },
// // // // // // // //         roi,
// // // // // // // //         isProfitable: investment.profitReceived > 0,
// // // // // // // //         netReturn: investment.actualReturn - investment.amount
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       investments: enhancedInvestments
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Get investments error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error' 
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Get investment analytics
// // // // // // // // // @route   GET /api/investor/analytics
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/analytics', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     const investments = await Investment.find({ investor: investorId })
// // // // // // // //       .populate('project', 'title category status createdAt')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Monthly investment trends
// // // // // // // //     const monthlyTrends = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const month = new Date(inv.createdAt).toISOString().substring(0, 7);
// // // // // // // //       if (!monthlyTrends[month]) {
// // // // // // // //         monthlyTrends[month] = { invested: 0, returns: 0 };
// // // // // // // //       }
// // // // // // // //       monthlyTrends[month].invested += inv.amount;
// // // // // // // //       monthlyTrends[month].returns += inv.actualReturn;
// // // // // // // //     });
    
// // // // // // // //     // Category-wise performance
// // // // // // // //     const categoryPerformance = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const category = inv.project.category || 'other';
// // // // // // // //       if (!categoryPerformance[category]) {
// // // // // // // //         categoryPerformance[category] = {
// // // // // // // //           invested: 0,
// // // // // // // //           returns: 0,
// // // // // // // //           count: 0
// // // // // // // //         };
// // // // // // // //       }
// // // // // // // //       categoryPerformance[category].invested += inv.amount;
// // // // // // // //       categoryPerformance[category].returns += inv.actualReturn;
// // // // // // // //       categoryPerformance[category].count += 1;
// // // // // // // //     });
    
// // // // // // // //     // Calculate ROI for each category
// // // // // // // //     Object.keys(categoryPerformance).forEach(category => {
// // // // // // // //       const perf = categoryPerformance[category];
// // // // // // // //       perf.roi = perf.invested > 0 ? ((perf.returns - perf.invested) / perf.invested) * 100 : 0;
// // // // // // // //     });
    
// // // // // // // //     // Risk vs Return analysis
// // // // // // // //     const riskReturnAnalysis = investments.map(inv => {
// // // // // // // //       const project = inv.project;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // // // //       const roi = inv.amount > 0 ? ((inv.actualReturn - inv.amount) / inv.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         projectName: project.title,
// // // // // // // //         riskLevel: riskAssessment.riskLevel,
// // // // // // // //         riskScore: riskAssessment.riskScore,
// // // // // // // //         roi,
// // // // // // // //         amount: inv.amount,
// // // // // // // //         category: project.category
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     const analytics = {
// // // // // // // //       monthlyTrends,
// // // // // // // //       categoryPerformance,
// // // // // // // //       riskReturnAnalysis,
// // // // // // // //       totalInvestments: investments.length,
// // // // // // // //       totalAmount: investments.reduce((sum, inv) => sum + inv.amount, 0),
// // // // // // // //       averageROI: investments.length > 0 ? 
// // // // // // // //         investments.reduce((sum, inv) => sum + ((inv.actualReturn - inv.amount) / inv.amount) * 100, 0) / investments.length : 0
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: analytics
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Analytics error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error' 
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // module.exports = router;


// // // // // // // // const express = require('express');
// // // // // // // // const router = express.Router();
// // // // // // // // const Project = require('../models/Project');
// // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // const User = require('../models/user');
// // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // const Notification = require('../models/Notification');
// // // // // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // // // // All routes require investor role
// // // // // // // // router.use(protect);
// // // // // // // // router.use(authorize('investor'));

// // // // // // // // // Helper function to calculate investment metrics
// // // // // // // // const calculateInvestmentMetrics = (investments) => {
// // // // // // // //   const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
// // // // // // // //   const totalReturns = investments.reduce((sum, inv) => sum + (inv.actualReturn || 0), 0);
// // // // // // // //   const totalProfit = investments.reduce((sum, inv) => sum + (inv.profitReceived || 0), 0);
// // // // // // // //   const totalLoss = investments.reduce((sum, inv) => sum + (inv.lossIncurred || 0), 0);
  
// // // // // // // //   const activeInvestments = investments.filter(inv => inv.status === 'completed');
// // // // // // // //   const profitableInvestments = investments.filter(inv => (inv.profitReceived || 0) > 0);
// // // // // // // //   const lossInvestments = investments.filter(inv => (inv.lossIncurred || 0) > 0);
  
// // // // // // // //   const averageROI = totalInvested > 0 ? ((totalReturns - totalInvested) / totalInvested) * 100 : 0;
// // // // // // // //   const successRate = investments.length > 0 ? (profitableInvestments.length / investments.length) * 100 : 0;
  
// // // // // // // //   return {
// // // // // // // //     totalInvested,
// // // // // // // //     totalReturns,
// // // // // // // //     totalProfit,
// // // // // // // //     totalLoss,
// // // // // // // //     netProfit: totalProfit - totalLoss,
// // // // // // // //     activeInvestments: activeInvestments.length,
// // // // // // // //     profitableInvestments: profitableInvestments.length,
// // // // // // // //     lossInvestments: lossInvestments.length,
// // // // // // // //     averageROI,
// // // // // // // //     successRate,
// // // // // // // //     currentPortfolioValue: totalReturns + (totalInvested - totalLoss)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // Helper function to assess project risk
// // // // // // // // const assessProjectRisk = (project) => {
// // // // // // // //   let riskScore = 0;
// // // // // // // //   let riskFactors = [];
  
// // // // // // // //   // Funding progress risk
// // // // // // // //   const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
// // // // // // // //   if (fundingProgress < 50) {
// // // // // // // //     riskScore += 30;
// // // // // // // //     riskFactors.push('Low funding progress');
// // // // // // // //   }
  
// // // // // // // //   // Timeline risk
// // // // // // // //   if (project.endDate && new Date(project.endDate) < new Date()) {
// // // // // // // //     riskScore += 40;
// // // // // // // //     riskFactors.push('Project deadline passed');
// // // // // // // //   }
  
// // // // // // // //   // Determine risk level
// // // // // // // //   let riskLevel = 'low';
// // // // // // // //   if (riskScore >= 60) riskLevel = 'high';
// // // // // // // //   else if (riskScore >= 30) riskLevel = 'medium';
  
// // // // // // // //   return {
// // // // // // // //     riskLevel,
// // // // // // // //     riskScore,
// // // // // // // //     riskFactors,
// // // // // // // //     confidence: Math.max(0, 100 - riskScore)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // @desc    Get investor dashboard
// // // // // // // // // @route   GET /api/investor/dashboard
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/dashboard', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     // Get investor details
// // // // // // // //     const investor = await User.findById(investorId).select('-password');
    
// // // // // // // //     // Get all investments by this investor
// // // // // // // //     const investments = await Investment.find({ investor: investorId })
// // // // // // // //       .populate('project', 'title description status fundingGoal currentFunding creator endDate category')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Calculate investment metrics
// // // // // // // //     const metrics = calculateInvestmentMetrics(investments);
    
// // // // // // // //     // Get project IDs for invested projects
// // // // // // // //     const projectIds = investments.map(inv => inv.project._id);
    
// // // // // // // //     // Get recommended projects (not invested in, active status)
// // // // // // // //     const investedProjectIds = investments.map(inv => inv.project._id.toString());
// // // // // // // //     const recommendedProjects = await Project.find({
// // // // // // // //       _id: { $nin: investedProjectIds },
// // // // // // // //       status: 'active'
// // // // // // // //     })
// // // // // // // //     .populate('creator', 'name profile')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Assess risk for recommended projects
// // // // // // // //     const recommendedWithRisk = recommendedProjects.map(project => ({
// // // // // // // //       ...project.toObject(),
// // // // // // // //       riskAssessment: assessProjectRisk(project),
// // // // // // // //       fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0
// // // // // // // //     }));
    
// // // // // // // //     // Get recent transactions
// // // // // // // //     const recentTransactions = await Transaction.find({
// // // // // // // //       $or: [
// // // // // // // //         { fromUser: investorId },
// // // // // // // //         { toUser: investorId }
// // // // // // // //       ]
// // // // // // // //     })
// // // // // // // //     .populate('fromUser', 'name')
// // // // // // // //     .populate('toUser', 'name')
// // // // // // // //     .populate('project', 'title')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Get unread notifications
// // // // // // // //     const unreadNotifications = await Notification.find({
// // // // // // // //       user: investorId,
// // // // // // // //       isRead: false
// // // // // // // //     }).sort({ createdAt: -1 });
    
// // // // // // // //     // Prepare investment portfolio
// // // // // // // //     const portfolio = investments.map(investment => {
// // // // // // // //       const project = investment.project;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
      
// // // // // // // //       // Calculate expected returns
// // // // // // // //       const expectedReturnAmount = investment.amount * (1 + (investment.expectedReturn / 100));
// // // // // // // //       const actualROI = investment.amount > 0 ? ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         id: investment._id,
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // // // // //           creator: project.creator,
// // // // // // // //           category: project.category,
// // // // // // // //           endDate: project.endDate
// // // // // // // //         },
// // // // // // // //         investment: {
// // // // // // // //           amount: investment.amount,
// // // // // // // //           investmentType: investment.investmentType,
// // // // // // // //           expectedReturn: investment.expectedReturn,
// // // // // // // //           expectedReturnAmount,
// // // // // // // //           actualReturn: investment.actualReturn,
// // // // // // // //           actualROI,
// // // // // // // //           profitReceived: investment.profitReceived,
// // // // // // // //           lossIncurred: investment.lossIncurred,
// // // // // // // //           status: investment.status,
// // // // // // // //           createdAt: investment.createdAt
// // // // // // // //         },
// // // // // // // //         riskAssessment,
// // // // // // // //         performance: {
// // // // // // // //           isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // // //           hasLoss: (investment.lossIncurred || 0) > 0,
// // // // // // // //           netReturn: investment.actualReturn - investment.amount,
// // // // // // // //           returnPercentage: actualROI
// // // // // // // //         }
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     // Calculate portfolio diversification
// // // // // // // //     const diversification = {
// // // // // // // //       byCategory: {},
// // // // // // // //       byRiskLevel: { low: 0, medium: 0, high: 0 },
// // // // // // // //       byStatus: {}
// // // // // // // //     };
    
// // // // // // // //     portfolio.forEach(item => {
// // // // // // // //       const category = item.project.category || 'other';
// // // // // // // //       const riskLevel = item.riskAssessment.riskLevel;
// // // // // // // //       const status = item.investment.status;
      
// // // // // // // //       diversification.byCategory[category] = (diversification.byCategory[category] || 0) + item.investment.amount;
// // // // // // // //       diversification.byRiskLevel[riskLevel] += item.investment.amount;
// // // // // // // //       diversification.byStatus[status] = (diversification.byStatus[status] || 0) + item.investment.amount;
// // // // // // // //     });
    
// // // // // // // //     // Get market insights
// // // // // // // //     const marketInsights = {
// // // // // // // //       trendingCategories: ['Technology', 'Healthcare', 'Education'],
// // // // // // // //       averageROI: 15.5,
// // // // // // // //       successRate: 68.2,
// // // // // // // //       recommendedInvestment: metrics.totalInvested > 0 ? metrics.totalInvested * 0.1 : 1000
// // // // // // // //     };
    
// // // // // // // //     const dashboardData = {
// // // // // // // //       user: {
// // // // // // // //         id: investor._id,
// // // // // // // //         name: investor.name,
// // // // // // // //         email: investor.email,
// // // // // // // //         role: investor.role,
// // // // // // // //         profile: investor.profile
// // // // // // // //       },
// // // // // // // //       metrics,
// // // // // // // //       portfolio,
// // // // // // // //       recommendedProjects: recommendedWithRisk,
// // // // // // // //       recentTransactions,
// // // // // // // //       unreadNotifications: unreadNotifications.length,
// // // // // // // //       diversification,
// // // // // // // //       marketInsights,
// // // // // // // //       alerts: {
// // // // // // // //         lowRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'low').length,
// // // // // // // //         highRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'high').length,
// // // // // // // //         projectsNeedingAttention: portfolio.filter(p => p.project.status === 'failed' || p.investment.status === 'lost').length,
// // // // // // // //         profitableProjects: portfolio.filter(p => p.investment.profitReceived > 0).length
// // // // // // // //       },
// // // // // // // //       quickStats: {
// // // // // // // //         totalProjects: portfolio.length,
// // // // // // // //         activeProjects: portfolio.filter(p => ['active'].includes(p.project.status)).length,
// // // // // // // //         completedProjects: portfolio.filter(p => p.project.status === 'completed').length,
// // // // // // // //         averageInvestment: portfolio.length > 0 ? metrics.totalInvested / portfolio.length : 0
// // // // // // // //       }
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: dashboardData
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investor dashboard error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Make new investment
// // // // // // // // // @route   POST /api/investor/invest
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.post('/invest', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
// // // // // // // //     // Check if project exists and is available for investment
// // // // // // // //     const project = await Project.findById(projectId);
// // // // // // // //     if (!project) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Project not found' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Check if project is available for investment (allow both pending and active)
// // // // // // // //     if (!['pending', 'active'].includes(project.status)) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Project not available for investment' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Check if investor has already invested in this project
// // // // // // // //     const existingInvestment = await Investment.findOne({
// // // // // // // //       project: projectId,
// // // // // // // //       investor: investorId
// // // // // // // //     });
    
// // // // // // // //     if (existingInvestment) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Already invested in this project' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Create investment
// // // // // // // //     const investment = new Investment({
// // // // // // // //       project: projectId,
// // // // // // // //       investor: investorId,
// // // // // // // //       amount,
// // // // // // // //       investmentType,
// // // // // // // //       expectedReturn: expectedReturn || 20, // Default 20% expected return
// // // // // // // //       status: 'completed'
// // // // // // // //     });
    
// // // // // // // //     await investment.save();
    
// // // // // // // //     // Update project funding
// // // // // // // //     project.currentFunding += amount;
// // // // // // // //     project.backers += 1;
// // // // // // // //     project.backersCount += 1;
    
// // // // // // // //     // If project was pending and now has funding, change status to active
// // // // // // // //     if (project.status === 'pending' && project.currentFunding > 0) {
// // // // // // // //       project.status = 'active';
// // // // // // // //     }
    
// // // // // // // //     await project.save();
    
// // // // // // // //     // Create transaction record
// // // // // // // //     const transaction = new Transaction({
// // // // // // // //       type: 'investment',
// // // // // // // //       amount,
// // // // // // // //       fromUser: investorId,
// // // // // // // //       toUser: project.creatorId,
// // // // // // // //       project: projectId,
// // // // // // // //       status: 'completed',
// // // // // // // //       description: `Investment in project: ${project.title}`
// // // // // // // //     });
    
// // // // // // // //     await transaction.save();
    
// // // // // // // //     // Create notification for creator
// // // // // // // //     await Notification.create({
// // // // // // // //       user: project.creatorId,
// // // // // // // //       type: 'investment_received',
// // // // // // // //       title: 'New Investment Received',
// // // // // // // //       message: `New investment of $${amount} received for project: ${project.title}`,
// // // // // // // //       data: { projectId, investmentId: investment._id, amount }
// // // // // // // //     });
    
// // // // // // // //     res.status(201).json({ 
// // // // // // // //       success: true,
// // // // // // // //       message: 'Investment successful',
// // // // // // // //       investment 
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investment error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });
// // // // // // // // // @desc    Get investor's investments
// // // // // // // // // @route   GET /api/investor/investments
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/investments', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { status } = req.query;
    
// // // // // // // //     const query = { investor: investorId };
// // // // // // // //     if (status) {
// // // // // // // //       query.status = status;
// // // // // // // //     }
    
// // // // // // // //     const investments = await Investment.find(query)
// // // // // // // //       .populate('project', 'title description status fundingGoal currentFunding creator endDate category')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     const enhancedInvestments = investments.map(investment => {
// // // // // // // //       const project = investment.project;
// // // // // // // //       const roi = investment.amount > 0 ? 
// // // // // // // //         ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         ...investment.toObject(),
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           creator: project.creator,
// // // // // // // //           endDate: project.endDate,
// // // // // // // //           category: project.category
// // // // // // // //         },
// // // // // // // //         roi,
// // // // // // // //         isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // // //         netReturn: investment.actualReturn - investment.amount
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       investments: enhancedInvestments
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Get investments error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Get investment analytics
// // // // // // // // // @route   GET /api/investor/analytics
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/analytics', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     const investments = await Investment.find({ investor: investorId })
// // // // // // // //       .populate('project', 'title category status createdAt')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Monthly investment trends
// // // // // // // //     const monthlyTrends = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const month = new Date(inv.createdAt).toISOString().substring(0, 7);
// // // // // // // //       if (!monthlyTrends[month]) {
// // // // // // // //         monthlyTrends[month] = { invested: 0, returns: 0 };
// // // // // // // //       }
// // // // // // // //       monthlyTrends[month].invested += inv.amount;
// // // // // // // //       monthlyTrends[month].returns += inv.actualReturn || 0;
// // // // // // // //     });
    
// // // // // // // //     // Category-wise performance
// // // // // // // //     const categoryPerformance = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const category = inv.project.category || 'other';
// // // // // // // //       if (!categoryPerformance[category]) {
// // // // // // // //         categoryPerformance[category] = {
// // // // // // // //           invested: 0,
// // // // // // // //           returns: 0,
// // // // // // // //           count: 0
// // // // // // // //         };
// // // // // // // //       }
// // // // // // // //       categoryPerformance[category].invested += inv.amount;
// // // // // // // //       categoryPerformance[category].returns += inv.actualReturn || 0;
// // // // // // // //       categoryPerformance[category].count += 1;
// // // // // // // //     });
    
// // // // // // // //     // Calculate ROI for each category
// // // // // // // //     Object.keys(categoryPerformance).forEach(category => {
// // // // // // // //       const perf = categoryPerformance[category];
// // // // // // // //       perf.roi = perf.invested > 0 ? ((perf.returns - perf.invested) / perf.invested) * 100 : 0;
// // // // // // // //     });
    
// // // // // // // //     // Risk vs Return analysis
// // // // // // // //     const riskReturnAnalysis = investments.map(inv => {
// // // // // // // //       const project = inv.project;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // // // //       const roi = inv.amount > 0 ? ((inv.actualReturn - inv.amount) / inv.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         projectName: project.title,
// // // // // // // //         riskLevel: riskAssessment.riskLevel,
// // // // // // // //         riskScore: riskAssessment.riskScore,
// // // // // // // //         roi,
// // // // // // // //         amount: inv.amount,
// // // // // // // //         category: project.category
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     const analytics = {
// // // // // // // //       monthlyTrends,
// // // // // // // //       categoryPerformance,
// // // // // // // //       riskReturnAnalysis,
// // // // // // // //       totalInvestments: investments.length,
// // // // // // // //       totalAmount: investments.reduce((sum, inv) => sum + inv.amount, 0),
// // // // // // // //       averageROI: investments.length > 0 ? 
// // // // // // // //         investments.reduce((sum, inv) => sum + ((inv.actualReturn - inv.amount) / inv.amount) * 100, 0) / investments.length : 0
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: analytics
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Analytics error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // module.exports = router;




// // // // // // // // const express = require('express');
// // // // // // // // const router = express.Router();
// // // // // // // // const Project = require('../models/Project');
// // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // const User = require('../models/user');
// // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // const Notification = require('../models/Notification');
// // // // // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // // // // All routes require investor role
// // // // // // // // router.use(protect);
// // // // // // // // router.use(authorize('investor'));

// // // // // // // // // Helper function to calculate investment metrics
// // // // // // // // const calculateInvestmentMetrics = (investments) => {
// // // // // // // //   const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
// // // // // // // //   const totalReturns = investments.reduce((sum, inv) => sum + (inv.actualReturn || 0), 0);
// // // // // // // //   const totalProfit = investments.reduce((sum, inv) => sum + (inv.profitReceived || 0), 0);
// // // // // // // //   const totalLoss = investments.reduce((sum, inv) => sum + (inv.lossIncurred || 0), 0);
  
// // // // // // // //   const activeInvestments = investments.filter(inv => inv.status === 'completed');
// // // // // // // //   const profitableInvestments = investments.filter(inv => (inv.profitReceived || 0) > 0);
// // // // // // // //   const lossInvestments = investments.filter(inv => (inv.lossIncurred || 0) > 0);
  
// // // // // // // //   const averageROI = totalInvested > 0 ? ((totalReturns - totalInvested) / totalInvested) * 100 : 0;
// // // // // // // //   const successRate = investments.length > 0 ? (profitableInvestments.length / investments.length) * 100 : 0;
  
// // // // // // // //   return {
// // // // // // // //     totalInvested,
// // // // // // // //     totalReturns,
// // // // // // // //     totalProfit,
// // // // // // // //     totalLoss,
// // // // // // // //     netProfit: totalProfit - totalLoss,
// // // // // // // //     activeInvestments: activeInvestments.length,
// // // // // // // //     profitableInvestments: profitableInvestments.length,
// // // // // // // //     lossInvestments: lossInvestments.length,
// // // // // // // //     averageROI,
// // // // // // // //     successRate,
// // // // // // // //     currentPortfolioValue: totalReturns + (totalInvested - totalLoss)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // Helper function to assess project risk
// // // // // // // // const assessProjectRisk = (project) => {
// // // // // // // //   let riskScore = 0;
// // // // // // // //   let riskFactors = [];
  
// // // // // // // //   // Funding progress risk
// // // // // // // //   const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
// // // // // // // //   if (fundingProgress < 50) {
// // // // // // // //     riskScore += 30;
// // // // // // // //     riskFactors.push('Low funding progress');
// // // // // // // //   }
  
// // // // // // // //   // Timeline risk
// // // // // // // //   if (project.duration?.endDate && new Date(project.duration.endDate) < new Date()) {
// // // // // // // //     riskScore += 40;
// // // // // // // //     riskFactors.push('Project deadline passed');
// // // // // // // //   }
  
// // // // // // // //   // Determine risk level
// // // // // // // //   let riskLevel = 'low';
// // // // // // // //   if (riskScore >= 60) riskLevel = 'high';
// // // // // // // //   else if (riskScore >= 30) riskLevel = 'medium';
  
// // // // // // // //   return {
// // // // // // // //     riskLevel,
// // // // // // // //     riskScore,
// // // // // // // //     riskFactors,
// // // // // // // //     confidence: Math.max(0, 100 - riskScore)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // @desc    Get investor dashboard
// // // // // // // // // @route   GET /api/investor/dashboard
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/dashboard', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     // Get investor details
// // // // // // // //     const investor = await User.findById(investorId).select('-password');
    
// // // // // // // //     // Get all investments by this investor
// // // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // // //       .populate('project', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Calculate investment metrics
// // // // // // // //     const metrics = calculateInvestmentMetrics(investments);
    
// // // // // // // //     // Get project IDs for invested projects
// // // // // // // //     const projectIds = investments.map(inv => inv.project._id);
    
// // // // // // // //     // Get recommended projects (not invested in, active status)
// // // // // // // //     const investedProjectIds = investments.map(inv => inv.project._id.toString());
// // // // // // // //     const recommendedProjects = await Project.find({
// // // // // // // //       _id: { $nin: investedProjectIds },
// // // // // // // //       status: 'active'
// // // // // // // //     })
// // // // // // // //     .populate('creatorId', 'name profile')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Assess risk for recommended projects
// // // // // // // //     const recommendedWithRisk = recommendedProjects.map(project => ({
// // // // // // // //       ...project.toObject(),
// // // // // // // //       riskAssessment: assessProjectRisk(project),
// // // // // // // //       fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0
// // // // // // // //     }));
    
// // // // // // // //     // Get recent transactions
// // // // // // // //     const recentTransactions = await Transaction.find({
// // // // // // // //       $or: [
// // // // // // // //         { fromUser: investorId },
// // // // // // // //         { toUser: investorId }
// // // // // // // //       ]
// // // // // // // //     })
// // // // // // // //     .populate('fromUser', 'name')
// // // // // // // //     .populate('toUser', 'name')
// // // // // // // //     .populate('project', 'title')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Get unread notifications
// // // // // // // //     const unreadNotifications = await Notification.find({
// // // // // // // //       user: investorId,
// // // // // // // //       isRead: false
// // // // // // // //     }).sort({ createdAt: -1 });
    
// // // // // // // //     // Prepare investment portfolio
// // // // // // // //     const portfolio = investments.map(investment => {
// // // // // // // //       const project = investment.project;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
      
// // // // // // // //       // Calculate expected returns
// // // // // // // //       const expectedReturnAmount = investment.amount * (1 + (investment.expectedReturn / 100));
// // // // // // // //       const actualROI = investment.amount > 0 ? ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         id: investment._id,
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // // // // //           creatorId: project.creatorId,
// // // // // // // //           category: project.category,
// // // // // // // //           endDate: project.duration?.endDate
// // // // // // // //         },
// // // // // // // //         investment: {
// // // // // // // //           amount: investment.amount,
// // // // // // // //           investmentType: investment.investmentType,
// // // // // // // //           expectedReturn: investment.expectedReturn,
// // // // // // // //           expectedReturnAmount,
// // // // // // // //           actualReturn: investment.actualReturn,
// // // // // // // //           actualROI,
// // // // // // // //           profitReceived: investment.profitReceived,
// // // // // // // //           lossIncurred: investment.lossIncurred,
// // // // // // // //           status: investment.status,
// // // // // // // //           createdAt: investment.createdAt
// // // // // // // //         },
// // // // // // // //         riskAssessment,
// // // // // // // //         performance: {
// // // // // // // //           isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // // //           hasLoss: (investment.lossIncurred || 0) > 0,
// // // // // // // //           netReturn: investment.actualReturn - investment.amount,
// // // // // // // //           returnPercentage: actualROI
// // // // // // // //         }
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     // Calculate portfolio diversification
// // // // // // // //     const diversification = {
// // // // // // // //       byCategory: {},
// // // // // // // //       byRiskLevel: { low: 0, medium: 0, high: 0 },
// // // // // // // //       byStatus: {}
// // // // // // // //     };
    
// // // // // // // //     portfolio.forEach(item => {
// // // // // // // //       const category = item.project.category || 'other';
// // // // // // // //       const riskLevel = item.riskAssessment.riskLevel;
// // // // // // // //       const status = item.investment.status;
      
// // // // // // // //       diversification.byCategory[category] = (diversification.byCategory[category] || 0) + item.investment.amount;
// // // // // // // //       diversification.byRiskLevel[riskLevel] += item.investment.amount;
// // // // // // // //       diversification.byStatus[status] = (diversification.byStatus[status] || 0) + item.investment.amount;
// // // // // // // //     });
    
// // // // // // // //     // Get market insights
// // // // // // // //     const marketInsights = {
// // // // // // // //       trendingCategories: ['Technology', 'Healthcare', 'Education'],
// // // // // // // //       averageROI: 15.5,
// // // // // // // //       successRate: 68.2,
// // // // // // // //       recommendedInvestment: metrics.totalInvested > 0 ? metrics.totalInvested * 0.1 : 1000
// // // // // // // //     };
    
// // // // // // // //     const dashboardData = {
// // // // // // // //       user: {
// // // // // // // //         id: investor._id,
// // // // // // // //         name: investor.name,
// // // // // // // //         email: investor.email,
// // // // // // // //         role: investor.role,
// // // // // // // //         profile: investor.profile
// // // // // // // //       },
// // // // // // // //       metrics,
// // // // // // // //       portfolio,
// // // // // // // //       recommendedProjects: recommendedWithRisk,
// // // // // // // //       recentTransactions,
// // // // // // // //       unreadNotifications: unreadNotifications.length,
// // // // // // // //       diversification,
// // // // // // // //       marketInsights,
// // // // // // // //       alerts: {
// // // // // // // //         lowRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'low').length,
// // // // // // // //         highRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'high').length,
// // // // // // // //         projectsNeedingAttention: portfolio.filter(p => p.project.status === 'failed' || p.investment.status === 'lost').length,
// // // // // // // //         profitableProjects: portfolio.filter(p => p.investment.profitReceived > 0).length
// // // // // // // //       },
// // // // // // // //       quickStats: {
// // // // // // // //         totalProjects: portfolio.length,
// // // // // // // //         activeProjects: portfolio.filter(p => ['active'].includes(p.project.status)).length,
// // // // // // // //         completedProjects: portfolio.filter(p => p.project.status === 'completed').length,
// // // // // // // //         averageInvestment: portfolio.length > 0 ? metrics.totalInvested / portfolio.length : 0
// // // // // // // //       }
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: dashboardData
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investor dashboard error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Make new investment
// // // // // // // // // @route   POST /api/investor/invest
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.post('/invest', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
// // // // // // // //     // Check if project exists and is available for investment
// // // // // // // //     const project = await Project.findById(projectId);
// // // // // // // //     if (!project) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Project not found' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Check if project is available for investment (allow both pending and active)
// // // // // // // //     if (!['pending', 'active'].includes(project.status)) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Project not available for investment' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Check if investor has already invested in this project
// // // // // // // //     const existingInvestment = await Investment.findOne({
// // // // // // // //       projectId: projectId,
// // // // // // // //       investorId: investorId
// // // // // // // //     });
    
// // // // // // // //     if (existingInvestment) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Already invested in this project' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Create investment with correct field names
// // // // // // // //     const investment = new Investment({
// // // // // // // //       projectId: projectId,  // Use projectId instead of project
// // // // // // // //       investorId: investorId,  // Use investorId instead of investor
// // // // // // // //       amount,
// // // // // // // //       investmentType,
// // // // // // // //       expectedReturn: expectedReturn || 20, // Default 20% expected return
// // // // // // // //       status: 'completed'
// // // // // // // //     });
    
// // // // // // // //     await investment.save();
    
// // // // // // // //     // Update project funding
// // // // // // // //     project.currentFunding += amount;
// // // // // // // //     project.backers += 1;
// // // // // // // //     project.backersCount += 1;
    
// // // // // // // //     // If project was pending and now has funding, change status to active
// // // // // // // //     if (project.status === 'pending' && project.currentFunding > 0) {
// // // // // // // //       project.status = 'active';
// // // // // // // //     }
    
// // // // // // // //     await project.save();
    
// // // // // // // //     // Create transaction record
// // // // // // // //     const transaction = new Transaction({
// // // // // // // //       type: 'investment',
// // // // // // // //       amount,
// // // // // // // //       fromUser: investorId,
// // // // // // // //       toUser: project.creatorId,
// // // // // // // //       project: projectId,
// // // // // // // //       status: 'completed',
// // // // // // // //       description: `Investment in project: ${project.title}`
// // // // // // // //     });
    
// // // // // // // //     await transaction.save();
    
// // // // // // // //     // Create notification for creator
// // // // // // // //     await Notification.create({
// // // // // // // //       user: project.creatorId,
// // // // // // // //       type: 'investment_received',
// // // // // // // //       title: 'New Investment Received',
// // // // // // // //       message: `New investment of $${amount} received for project: ${project.title}`,
// // // // // // // //       data: { projectId, investmentId: investment._id, amount }
// // // // // // // //     });
    
// // // // // // // //     res.status(201).json({ 
// // // // // // // //       success: true,
// // // // // // // //       message: 'Investment successful',
// // // // // // // //       investment 
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investment error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Get investor's investments
// // // // // // // // // @route   GET /api/investor/investments
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/investments', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { status } = req.query;
    
// // // // // // // //     const query = { investorId: investorId };
// // // // // // // //     if (status) {
// // // // // // // //       query.status = status;
// // // // // // // //     }
    
// // // // // // // //     const investments = await Investment.find(query)
// // // // // // // //       .populate('project', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     const enhancedInvestments = investments.map(investment => {
// // // // // // // //       const project = investment.project;
// // // // // // // //       const roi = investment.amount > 0 ? 
// // // // // // // //         ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         ...investment.toObject(),
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           creatorId: project.creatorId,
// // // // // // // //           endDate: project.duration?.endDate,
// // // // // // // //           category: project.category
// // // // // // // //         },
// // // // // // // //         roi,
// // // // // // // //         isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // // //         netReturn: investment.actualReturn - investment.amount
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       investments: enhancedInvestments
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Get investments error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Get investment analytics
// // // // // // // // // @route   GET /api/investor/analytics
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/analytics', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // // //       .populate('project', 'title category status createdAt')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Monthly investment trends
// // // // // // // //     const monthlyTrends = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const month = new Date(inv.createdAt).toISOString().substring(0, 7);
// // // // // // // //       if (!monthlyTrends[month]) {
// // // // // // // //         monthlyTrends[month] = { invested: 0, returns: 0 };
// // // // // // // //       }
// // // // // // // //       monthlyTrends[month].invested += inv.amount;
// // // // // // // //       monthlyTrends[month].returns += inv.actualReturn || 0;
// // // // // // // //     });
    
// // // // // // // //     // Category-wise performance
// // // // // // // //     const categoryPerformance = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const category = inv.project.category || 'other';
// // // // // // // //       if (!categoryPerformance[category]) {
// // // // // // // //         categoryPerformance[category] = {
// // // // // // // //           invested: 0,
// // // // // // // //           returns: 0,
// // // // // // // //           count: 0
// // // // // // // //         };
// // // // // // // //       }
// // // // // // // //       categoryPerformance[category].invested += inv.amount;
// // // // // // // //       categoryPerformance[category].returns += inv.actualReturn || 0;
// // // // // // // //       categoryPerformance[category].count += 1;
// // // // // // // //     });
    
// // // // // // // //     // Calculate ROI for each category
// // // // // // // //     Object.keys(categoryPerformance).forEach(category => {
// // // // // // // //       const perf = categoryPerformance[category];
// // // // // // // //       perf.roi = perf.invested > 0 ? ((perf.returns - perf.invested) / perf.invested) * 100 : 0;
// // // // // // // //     });
    
// // // // // // // //     // Risk vs Return analysis
// // // // // // // //     const riskReturnAnalysis = investments.map(inv => {
// // // // // // // //       const project = inv.project;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // // // //       const roi = inv.amount > 0 ? ((inv.actualReturn - inv.amount) / inv.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         projectName: project.title,
// // // // // // // //         riskLevel: riskAssessment.riskLevel,
// // // // // // // //         riskScore: riskAssessment.riskScore,
// // // // // // // //         roi,
// // // // // // // //         amount: inv.amount,
// // // // // // // //         category: project.category
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     const analytics = {
// // // // // // // //       monthlyTrends,
// // // // // // // //       categoryPerformance,
// // // // // // // //       riskReturnAnalysis,
// // // // // // // //       totalInvestments: investments.length,
// // // // // // // //       totalAmount: investments.reduce((sum, inv) => sum + inv.amount, 0),
// // // // // // // //       averageROI: investments.length > 0 ? 
// // // // // // // //         investments.reduce((sum, inv) => sum + ((inv.actualReturn - inv.amount) / inv.amount) * 100, 0) / investments.length : 0
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: analytics
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Analytics error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // module.exports = router;

// // // // // // // // const express = require('express');
// // // // // // // // const router = express.Router();
// // // // // // // // const Project = require('../models/Project');
// // // // // // // // const Investment = require('../models/Investment');
// // // // // // // // const User = require('../models/user');
// // // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // // const Notification = require('../models/Notification');
// // // // // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // // // // All routes require investor role
// // // // // // // // router.use(protect);
// // // // // // // // router.use(authorize('investor'));

// // // // // // // // // Helper function to calculate investment metrics
// // // // // // // // const calculateInvestmentMetrics = (investments) => {
// // // // // // // //   const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
// // // // // // // //   const totalReturns = investments.reduce((sum, inv) => sum + (inv.actualReturn || 0), 0);
// // // // // // // //   const totalProfit = investments.reduce((sum, inv) => sum + (inv.profitReceived || 0), 0);
// // // // // // // //   const totalLoss = investments.reduce((sum, inv) => sum + (inv.lossIncurred || 0), 0);
  
// // // // // // // //   const activeInvestments = investments.filter(inv => inv.status === 'completed');
// // // // // // // //   const profitableInvestments = investments.filter(inv => (inv.profitReceived || 0) > 0);
// // // // // // // //   const lossInvestments = investments.filter(inv => (inv.lossIncurred || 0) > 0);
  
// // // // // // // //   const averageROI = totalInvested > 0 ? ((totalReturns - totalInvested) / totalInvested) * 100 : 0;
// // // // // // // //   const successRate = investments.length > 0 ? (profitableInvestments.length / investments.length) * 100 : 0;
  
// // // // // // // //   return {
// // // // // // // //     totalInvested,
// // // // // // // //     totalReturns,
// // // // // // // //     totalProfit,
// // // // // // // //     totalLoss,
// // // // // // // //     netProfit: totalProfit - totalLoss,
// // // // // // // //     activeInvestments: activeInvestments.length,
// // // // // // // //     profitableInvestments: profitableInvestments.length,
// // // // // // // //     lossInvestments: lossInvestments.length,
// // // // // // // //     averageROI,
// // // // // // // //     successRate,
// // // // // // // //     currentPortfolioValue: totalReturns + (totalInvested - totalLoss)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // Helper function to assess project risk
// // // // // // // // const assessProjectRisk = (project) => {
// // // // // // // //   let riskScore = 0;
// // // // // // // //   let riskFactors = [];
  
// // // // // // // //   // Funding progress risk
// // // // // // // //   const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
// // // // // // // //   if (fundingProgress < 50) {
// // // // // // // //     riskScore += 30;
// // // // // // // //     riskFactors.push('Low funding progress');
// // // // // // // //   }
  
// // // // // // // //   // Timeline risk
// // // // // // // //   if (project.endDate && new Date(project.endDate) < new Date()) {
// // // // // // // //     riskScore += 40;
// // // // // // // //     riskFactors.push('Project deadline passed');
// // // // // // // //   }
  
// // // // // // // //   // Determine risk level
// // // // // // // //   let riskLevel = 'low';
// // // // // // // //   if (riskScore >= 60) riskLevel = 'high';
// // // // // // // //   else if (riskScore >= 30) riskLevel = 'medium';
  
// // // // // // // //   return {
// // // // // // // //     riskLevel,
// // // // // // // //     riskScore,
// // // // // // // //     riskFactors,
// // // // // // // //     confidence: Math.max(0, 100 - riskScore)
// // // // // // // //   };
// // // // // // // // };

// // // // // // // // // @desc    Get investor dashboard
// // // // // // // // // @route   GET /api/investor/dashboard
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/dashboard', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     // Get investor details
// // // // // // // //     const investor = await User.findById(investorId).select('-password');
    
// // // // // // // //     // Get all investments by this investor
// // // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Calculate investment metrics
// // // // // // // //     const metrics = calculateInvestmentMetrics(investments);
    
// // // // // // // //     // Get project IDs for invested projects
// // // // // // // //     const projectIds = investments.map(inv => inv.projectId._id);
    
// // // // // // // //     // Get recommended projects (not invested in, active status)
// // // // // // // //     const investedProjectIds = investments.map(inv => inv.projectId._id.toString());
// // // // // // // //     const recommendedProjects = await Project.find({
// // // // // // // //       _id: { $nin: investedProjectIds },
// // // // // // // //       status: 'active'
// // // // // // // //     })
// // // // // // // //     .populate('creatorId', 'name profile')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Assess risk for recommended projects
// // // // // // // //     const recommendedWithRisk = recommendedProjects.map(project => ({
// // // // // // // //       ...project.toObject(),
// // // // // // // //       riskAssessment: assessProjectRisk(project),
// // // // // // // //       fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0
// // // // // // // //     }));
    
// // // // // // // //     // Get recent transactions
// // // // // // // //     const recentTransactions = await Transaction.find({
// // // // // // // //       $or: [
// // // // // // // //         { fromUser: investorId },
// // // // // // // //         { toUser: investorId }
// // // // // // // //       ]
// // // // // // // //     })
// // // // // // // //     .populate('fromUser', 'name')
// // // // // // // //     .populate('toUser', 'name')
// // // // // // // //     .populate('project', 'title')
// // // // // // // //     .sort({ createdAt: -1 })
// // // // // // // //     .limit(10);
    
// // // // // // // //     // Get unread notifications
// // // // // // // //     const unreadNotifications = await Notification.find({
// // // // // // // //       user: investorId,
// // // // // // // //       isRead: false
// // // // // // // //     }).sort({ createdAt: -1 });
    
// // // // // // // //     // Prepare investment portfolio
// // // // // // // //     const portfolio = investments.map(investment => {
// // // // // // // //       const project = investment.projectId;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
      
// // // // // // // //       // Calculate expected returns
// // // // // // // //       const expectedReturnAmount = investment.amount * (1 + (investment.expectedReturn / 100));
// // // // // // // //       const actualROI = investment.amount > 0 ? ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         id: investment._id,
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // // // // //           creatorId: project.creatorId,
// // // // // // // //           category: project.category,
// // // // // // // //           endDate: project.endDate
// // // // // // // //         },
// // // // // // // //         investment: {
// // // // // // // //           amount: investment.amount,
// // // // // // // //           investmentType: investment.investmentType,
// // // // // // // //           expectedReturn: investment.expectedReturn,
// // // // // // // //           expectedReturnAmount,
// // // // // // // //           actualReturn: investment.actualReturn,
// // // // // // // //           actualROI,
// // // // // // // //           profitReceived: investment.profitReceived,
// // // // // // // //           lossIncurred: investment.lossIncurred,
// // // // // // // //           status: investment.status,
// // // // // // // //           createdAt: investment.createdAt
// // // // // // // //         },
// // // // // // // //         riskAssessment,
// // // // // // // //         performance: {
// // // // // // // //           isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // // //           hasLoss: (investment.lossIncurred || 0) > 0,
// // // // // // // //           netReturn: investment.actualReturn - investment.amount,
// // // // // // // //           returnPercentage: actualROI
// // // // // // // //         }
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     // Calculate portfolio diversification
// // // // // // // //     const diversification = {
// // // // // // // //       byCategory: {},
// // // // // // // //       byRiskLevel: { low: 0, medium: 0, high: 0 },
// // // // // // // //       byStatus: {}
// // // // // // // //     };
    
// // // // // // // //     portfolio.forEach(item => {
// // // // // // // //       const category = item.project.category || 'other';
// // // // // // // //       const riskLevel = item.riskAssessment.riskLevel;
// // // // // // // //       const status = item.investment.status;
      
// // // // // // // //       diversification.byCategory[category] = (diversification.byCategory[category] || 0) + item.investment.amount;
// // // // // // // //       diversification.byRiskLevel[riskLevel] += item.investment.amount;
// // // // // // // //       diversification.byStatus[status] = (diversification.byStatus[status] || 0) + item.investment.amount;
// // // // // // // //     });
    
// // // // // // // //     // Get market insights
// // // // // // // //     const marketInsights = {
// // // // // // // //       trendingCategories: ['Technology', 'Healthcare', 'Education'],
// // // // // // // //       averageROI: 15.5,
// // // // // // // //       successRate: 68.2,
// // // // // // // //       recommendedInvestment: metrics.totalInvested > 0 ? metrics.totalInvested * 0.1 : 1000
// // // // // // // //     };
    
// // // // // // // //     const dashboardData = {
// // // // // // // //       user: {
// // // // // // // //         id: investor._id,
// // // // // // // //         name: investor.name,
// // // // // // // //         email: investor.email,
// // // // // // // //         role: investor.role,
// // // // // // // //         profile: investor.profile
// // // // // // // //       },
// // // // // // // //       metrics,
// // // // // // // //       portfolio,
// // // // // // // //       recommendedProjects: recommendedWithRisk,
// // // // // // // //       recentTransactions,
// // // // // // // //       unreadNotifications: unreadNotifications.length,
// // // // // // // //       diversification,
// // // // // // // //       marketInsights,
// // // // // // // //       alerts: {
// // // // // // // //         lowRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'low').length,
// // // // // // // //         highRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'high').length,
// // // // // // // //         projectsNeedingAttention: portfolio.filter(p => p.project.status === 'failed' || p.investment.status === 'lost').length,
// // // // // // // //         profitableProjects: portfolio.filter(p => p.investment.profitReceived > 0).length
// // // // // // // //       },
// // // // // // // //       quickStats: {
// // // // // // // //         totalProjects: portfolio.length,
// // // // // // // //         activeProjects: portfolio.filter(p => ['active'].includes(p.project.status)).length,
// // // // // // // //         completedProjects: portfolio.filter(p => p.project.status === 'completed').length,
// // // // // // // //         averageInvestment: portfolio.length > 0 ? metrics.totalInvested / portfolio.length : 0
// // // // // // // //       }
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: dashboardData
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investor dashboard error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Make new investment
// // // // // // // // // @route   POST /api/investor/invest
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.post('/invest', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { projectId, amount, investmentType, expectedReturn, transactionId } = req.body;
    
// // // // // // // //     console.log('Investment request body:', req.body);
    
// // // // // // // //     // Check if project exists and is available for investment
// // // // // // // //     const project = await Project.findById(projectId);
// // // // // // // //     if (!project) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Project not found' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Check if project is available for investment (allow both pending and active)
// // // // // // // //     if (!['pending', 'active'].includes(project.status)) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Project not available for investment' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Check if investor has already invested in this project
// // // // // // // //     const existingInvestment = await Investment.findOne({
// // // // // // // //       projectId: projectId,
// // // // // // // //       investorId: investorId
// // // // // // // //     });
    
// // // // // // // //     if (existingInvestment) {
// // // // // // // //       return res.status(400).json({ 
// // // // // // // //         success: false,
// // // // // // // //         message: 'Already invested in this project' 
// // // // // // // //       });
// // // // // // // //     }
    
// // // // // // // //     // Generate transaction ID if not provided
// // // // // // // //     let generatedTransactionId = transactionId || `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
// // // // // // // //     console.log('Generated transaction ID:', generatedTransactionId);
    
// // // // // // // //     // Create investment with correct field names
// // // // // // // //     const investmentData = {
// // // // // // // //       projectId: projectId,
// // // // // // // //       investorId: investorId,
// // // // // // // //       transactionId: generatedTransactionId,
// // // // // // // //       amount: amount,
// // // // // // // //       investmentType: investmentType,
// // // // // // // //       expectedReturn: expectedReturn || 20, // Default 20% expected return
// // // // // // // //       status: 'completed'
// // // // // // // //     };
    
// // // // // // // //     console.log('Investment data to save:', investmentData);
    
// // // // // // // //     const investment = new Investment(investmentData);
    
// // // // // // // //     await investment.save();
// // // // // // // //     console.log('Investment saved successfully:', investment);
    
// // // // // // // //     // Update project funding
// // // // // // // //     project.currentFunding += amount;
// // // // // // // //     project.backers += 1;
// // // // // // // //     project.backersCount += 1;
    
// // // // // // // //     // If project was pending and now has funding, change status to active
// // // // // // // //     if (project.status === 'pending' && project.currentFunding > 0) {
// // // // // // // //       project.status = 'active';
// // // // // // // //     }
    
// // // // // // // //     await project.save();
    
// // // // // // // //     // Create transaction record - FIXED: Added transactionId
// // // // // // // //     const transaction = new Transaction({
// // // // // // // //       type: 'investment',
// // // // // // // //       amount,
// // // // // // // //       fromUser: investorId,
// // // // // // // //       toUser: project.creatorId,
// // // // // // // //       project: projectId,
// // // // // // // //       status: 'completed',
// // // // // // // //       description: `Investment in project: ${project.title}`,
// // // // // // // //       transactionId: generatedTransactionId  // ← THIS LINE WAS MISSING
// // // // // // // //     });
    
// // // // // // // //     await transaction.save();
    
// // // // // // // //     // Create notification for creator
// // // // // // // //     await Notification.create({
// // // // // // // //       user: project.creatorId,
// // // // // // // //       type: 'investment_received',
// // // // // // // //       title: 'New Investment Received',
// // // // // // // //       message: `New investment of $${amount} received for project: ${project.title}`,
// // // // // // // //       data: { projectId, investmentId: investment._id, amount }
// // // // // // // //     });
    
// // // // // // // //     res.status(201).json({ 
// // // // // // // //       success: true,
// // // // // // // //       message: 'Investment successful',
// // // // // // // //       investment 
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Investment error:', error);
    
// // // // // // // //     // Provide more detailed error response
// // // // // // // //     const errorResponse = {
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     };
    
// // // // // // // //     // Add validation errors if available
// // // // // // // //     if (error.errors) {
// // // // // // // //       errorResponse.validationErrors = Object.keys(error.errors).map(field => ({
// // // // // // // //         field,
// // // // // // // //         message: error.errors[field].message
// // // // // // // //       }));
// // // // // // // //     }
    
// // // // // // // //     res.status(500).json(errorResponse);
// // // // // // // //   }
// // // // // // // // });
// // // // // // // // // @desc    Get investor's investments
// // // // // // // // // @route   GET /api/investor/investments
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/investments', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
// // // // // // // //     const { status } = req.query;
    
// // // // // // // //     const query = { investorId: investorId };
// // // // // // // //     if (status) {
// // // // // // // //       query.status = status;
// // // // // // // //     }
    
// // // // // // // //     const investments = await Investment.find(query)
// // // // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     const enhancedInvestments = investments.map(investment => {
// // // // // // // //       const project = investment.projectId;
// // // // // // // //       const roi = investment.amount > 0 ? 
// // // // // // // //         ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         ...investment.toObject(),
// // // // // // // //         project: {
// // // // // // // //           id: project._id,
// // // // // // // //           title: project.title,
// // // // // // // //           description: project.description,
// // // // // // // //           status: project.status,
// // // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // // //           currentFunding: project.currentFunding,
// // // // // // // //           creatorId: project.creatorId,
// // // // // // // //           endDate: project.endDate,
// // // // // // // //           category: project.category
// // // // // // // //         },
// // // // // // // //         roi,
// // // // // // // //         isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // // //         netReturn: investment.actualReturn - investment.amount
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       investments: enhancedInvestments
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Get investments error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // @desc    Get investment analytics
// // // // // // // // // @route   GET /api/investor/analytics
// // // // // // // // // @access  Private (Investor only)
// // // // // // // // router.get('/analytics', async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const investorId = req.user._id;
    
// // // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // // //       .populate('projectId', 'title category status createdAt endDate')
// // // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // // //     // Monthly investment trends
// // // // // // // //     const monthlyTrends = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const month = new Date(inv.createdAt).toISOString().substring(0, 7);
// // // // // // // //       if (!monthlyTrends[month]) {
// // // // // // // //         monthlyTrends[month] = { invested: 0, returns: 0 };
// // // // // // // //       }
// // // // // // // //       monthlyTrends[month].invested += inv.amount;
// // // // // // // //       monthlyTrends[month].returns += inv.actualReturn || 0;
// // // // // // // //     });
    
// // // // // // // //     // Category-wise performance
// // // // // // // //     const categoryPerformance = {};
// // // // // // // //     investments.forEach(inv => {
// // // // // // // //       const category = inv.projectId.category || 'other';
// // // // // // // //       if (!categoryPerformance[category]) {
// // // // // // // //         categoryPerformance[category] = {
// // // // // // // //           invested: 0,
// // // // // // // //           returns: 0,
// // // // // // // //           count: 0
// // // // // // // //         };
// // // // // // // //       }
// // // // // // // //       categoryPerformance[category].invested += inv.amount;
// // // // // // // //       categoryPerformance[category].returns += inv.actualReturn || 0;
// // // // // // // //       categoryPerformance[category].count += 1;
// // // // // // // //     });
    
// // // // // // // //     // Calculate ROI for each category
// // // // // // // //     Object.keys(categoryPerformance).forEach(category => {
// // // // // // // //       const perf = categoryPerformance[category];
// // // // // // // //       perf.roi = perf.invested > 0 ? ((perf.returns - perf.invested) / perf.invested) * 100 : 0;
// // // // // // // //     });
    
// // // // // // // //     // Risk vs Return analysis
// // // // // // // //     const riskReturnAnalysis = investments.map(inv => {
// // // // // // // //       const project = inv.projectId;
// // // // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // // // //       const roi = inv.amount > 0 ? ((inv.actualReturn - inv.amount) / inv.amount) * 100 : 0;
      
// // // // // // // //       return {
// // // // // // // //         projectName: project.title,
// // // // // // // //         riskLevel: riskAssessment.riskLevel,
// // // // // // // //         riskScore: riskAssessment.riskScore,
// // // // // // // //         roi,
// // // // // // // //         amount: inv.amount,
// // // // // // // //         category: project.category
// // // // // // // //       };
// // // // // // // //     });
    
// // // // // // // //     const analytics = {
// // // // // // // //       monthlyTrends,
// // // // // // // //       categoryPerformance,
// // // // // // // //       riskReturnAnalysis,
// // // // // // // //       totalInvestments: investments.length,
// // // // // // // //       totalAmount: investments.reduce((sum, inv) => sum + inv.amount, 0),
// // // // // // // //       averageROI: investments.length > 0 ? 
// // // // // // // //         investments.reduce((sum, inv) => sum + ((inv.actualReturn - inv.amount) / inv.amount) * 100, 0) / investments.length : 0
// // // // // // // //     };
    
// // // // // // // //     res.json({
// // // // // // // //       success: true,
// // // // // // // //       data: analytics
// // // // // // // //     });
    
// // // // // // // //   } catch (error) {
// // // // // // // //     console.error('Analytics error:', error);
// // // // // // // //     res.status(500).json({ 
// // // // // // // //       success: false,
// // // // // // // //       message: 'Server error',
// // // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // // //     });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // module.exports = router;



// // // // // // // const express = require('express');
// // // // // // // const router = express.Router();
// // // // // // // const Project = require('../models/Project');
// // // // // // // const Investment = require('../models/Investment');
// // // // // // // const User = require('../models/user');
// // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // const Notification = require('../models/Notification');
// // // // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // // // All routes require investor role
// // // // // // // router.use(protect);
// // // // // // // router.use(authorize('investor'));

// // // // // // // // Helper function to calculate investment metrics
// // // // // // // const calculateInvestmentMetrics = (investments) => {
// // // // // // //   const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
// // // // // // //   const totalReturns = investments.reduce((sum, inv) => sum + (inv.actualReturn || 0), 0);
// // // // // // //   const totalProfit = investments.reduce((sum, inv) => sum + (inv.profitReceived || 0), 0);
// // // // // // //   const totalLoss = investments.reduce((sum, inv) => sum + (inv.lossIncurred || 0), 0);
  
// // // // // // //   const activeInvestments = investments.filter(inv => inv.status === 'completed');
// // // // // // //   const profitableInvestments = investments.filter(inv => (inv.profitReceived || 0) > 0);
// // // // // // //   const lossInvestments = investments.filter(inv => (inv.lossIncurred || 0) > 0);
  
// // // // // // //   const averageROI = totalInvested > 0 ? ((totalReturns - totalInvested) / totalInvested) * 100 : 0;
// // // // // // //   const successRate = investments.length > 0 ? (profitableInvestments.length / investments.length) * 100 : 0;
  
// // // // // // //   return {
// // // // // // //     totalInvested,
// // // // // // //     totalReturns,
// // // // // // //     totalProfit,
// // // // // // //     totalLoss,
// // // // // // //     netProfit: totalProfit - totalLoss,
// // // // // // //     activeInvestments: activeInvestments.length,
// // // // // // //     profitableInvestments: profitableInvestments.length,
// // // // // // //     lossInvestments: lossInvestments.length,
// // // // // // //     averageROI,
// // // // // // //     successRate,
// // // // // // //     currentPortfolioValue: totalReturns + (totalInvested - totalLoss)
// // // // // // //   };
// // // // // // // };

// // // // // // // // Helper function to assess project risk
// // // // // // // const assessProjectRisk = (project) => {
// // // // // // //   let riskScore = 0;
// // // // // // //   let riskFactors = [];
  
// // // // // // //   // Funding progress risk
// // // // // // //   const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
// // // // // // //   if (fundingProgress < 50) {
// // // // // // //     riskScore += 30;
// // // // // // //     riskFactors.push('Low funding progress');
// // // // // // //   }
  
// // // // // // //   // Timeline risk
// // // // // // //   if (project.endDate && new Date(project.endDate) < new Date()) {
// // // // // // //     riskScore += 40;
// // // // // // //     riskFactors.push('Project deadline passed');
// // // // // // //   }
  
// // // // // // //   // Determine risk level
// // // // // // //   let riskLevel = 'low';
// // // // // // //   if (riskScore >= 60) riskLevel = 'high';
// // // // // // //   else if (riskScore >= 30) riskLevel = 'medium';
  
// // // // // // //   return {
// // // // // // //     riskLevel,
// // // // // // //     riskScore,
// // // // // // //     riskFactors,
// // // // // // //     confidence: Math.max(0, 100 - riskScore)
// // // // // // //   };
// // // // // // // };

// // // // // // // // @desc    Get investor dashboard
// // // // // // // // @route   GET /api/investor/dashboard
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.get('/dashboard', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
    
// // // // // // //     // Get investor details
// // // // // // //     const investor = await User.findById(investorId).select('-password');
    
// // // // // // //     // Get all investments by this investor
// // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // //     // Calculate investment metrics
// // // // // // //     const metrics = calculateInvestmentMetrics(investments);
    
// // // // // // //     // Get project IDs for invested projects
// // // // // // //     const projectIds = investments.map(inv => inv.projectId._id);
    
// // // // // // //     // Get recommended projects (not invested in, active status)
// // // // // // //     const investedProjectIds = investments.map(inv => inv.projectId._id.toString());
// // // // // // //     const recommendedProjects = await Project.find({
// // // // // // //       _id: { $nin: investedProjectIds },
// // // // // // //       status: 'active'
// // // // // // //     })
// // // // // // //     .populate('creatorId', 'name profile')
// // // // // // //     .sort({ createdAt: -1 })
// // // // // // //     .limit(10);
    
// // // // // // //     // Assess risk for recommended projects
// // // // // // //     const recommendedWithRisk = recommendedProjects.map(project => ({
// // // // // // //       ...project.toObject(),
// // // // // // //       riskAssessment: assessProjectRisk(project),
// // // // // // //       fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0
// // // // // // //     }));
    
// // // // // // //     // Get recent transactions
// // // // // // //     const recentTransactions = await Transaction.find({
// // // // // // //       $or: [
// // // // // // //         { fromUserId: investorId },
// // // // // // //         { toUserId: investorId }
// // // // // // //       ]
// // // // // // //     })
// // // // // // //     .populate('fromUserId', 'name')
// // // // // // //     .populate('toUserId', 'name')
// // // // // // //     .populate('projectId', 'title')
// // // // // // //     .sort({ createdAt: -1 })
// // // // // // //     .limit(10);
    
// // // // // // //     // Get unread notifications
// // // // // // //     const unreadNotifications = await Notification.find({
// // // // // // //       user: investorId,
// // // // // // //       isRead: false
// // // // // // //     }).sort({ createdAt: -1 });
    
// // // // // // //     // Prepare investment portfolio
// // // // // // //     const portfolio = investments.map(investment => {
// // // // // // //       const project = investment.projectId;
// // // // // // //       const riskAssessment = assessProjectRisk(project);
      
// // // // // // //       // Calculate expected returns
// // // // // // //       const expectedReturnAmount = investment.amount * (1 + (investment.expectedReturn / 100));
// // // // // // //       const actualROI = investment.amount > 0 ? ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // //       return {
// // // // // // //         id: investment._id,
// // // // // // //         project: {
// // // // // // //           id: project._id,
// // // // // // //           title: project.title,
// // // // // // //           description: project.description,
// // // // // // //           status: project.status,
// // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // //           currentFunding: project.currentFunding,
// // // // // // //           fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // // // //           creatorId: project.creatorId,
// // // // // // //           category: project.category,
// // // // // // //           endDate: project.endDate
// // // // // // //         },
// // // // // // //         investment: {
// // // // // // //           amount: investment.amount,
// // // // // // //           investmentType: investment.investmentType,
// // // // // // //           expectedReturn: investment.expectedReturn,
// // // // // // //           expectedReturnAmount,
// // // // // // //           actualReturn: investment.actualReturn,
// // // // // // //           actualROI,
// // // // // // //           profitReceived: investment.profitReceived,
// // // // // // //           lossIncurred: investment.lossIncurred,
// // // // // // //           status: investment.status,
// // // // // // //           createdAt: investment.createdAt
// // // // // // //         },
// // // // // // //         riskAssessment,
// // // // // // //         performance: {
// // // // // // //           isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // //           hasLoss: (investment.lossIncurred || 0) > 0,
// // // // // // //           netReturn: investment.actualReturn - investment.amount,
// // // // // // //           returnPercentage: actualROI
// // // // // // //         }
// // // // // // //       };
// // // // // // //     });
    
// // // // // // //     // Calculate portfolio diversification
// // // // // // //     const diversification = {
// // // // // // //       byCategory: {},
// // // // // // //       byRiskLevel: { low: 0, medium: 0, high: 0 },
// // // // // // //       byStatus: {}
// // // // // // //     };
    
// // // // // // //     portfolio.forEach(item => {
// // // // // // //       const category = item.project.category || 'other';
// // // // // // //       const riskLevel = item.riskAssessment.riskLevel;
// // // // // // //       const status = item.investment.status;
      
// // // // // // //       diversification.byCategory[category] = (diversification.byCategory[category] || 0) + item.investment.amount;
// // // // // // //       diversification.byRiskLevel[riskLevel] += item.investment.amount;
// // // // // // //       diversification.byStatus[status] = (diversification.byStatus[status] || 0) + item.investment.amount;
// // // // // // //     });
    
// // // // // // //     // Get market insights
// // // // // // //     const marketInsights = {
// // // // // // //       trendingCategories: ['Technology', 'Healthcare', 'Education'],
// // // // // // //       averageROI: 15.5,
// // // // // // //       successRate: 68.2,
// // // // // // //       recommendedInvestment: metrics.totalInvested > 0 ? metrics.totalInvested * 0.1 : 1000
// // // // // // //     };
    
// // // // // // //     const dashboardData = {
// // // // // // //       user: {
// // // // // // //         id: investor._id,
// // // // // // //         name: investor.name,
// // // // // // //         email: investor.email,
// // // // // // //         role: investor.role,
// // // // // // //         profile: investor.profile
// // // // // // //       },
// // // // // // //       metrics,
// // // // // // //       portfolio,
// // // // // // //       recommendedProjects: recommendedWithRisk,
// // // // // // //       recentTransactions,
// // // // // // //       unreadNotifications: unreadNotifications.length,
// // // // // // //       diversification,
// // // // // // //       marketInsights,
// // // // // // //       alerts: {
// // // // // // //         lowRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'low').length,
// // // // // // //         highRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'high').length,
// // // // // // //         projectsNeedingAttention: portfolio.filter(p => p.project.status === 'failed' || p.investment.status === 'lost').length,
// // // // // // //         profitableProjects: portfolio.filter(p => p.investment.profitReceived > 0).length
// // // // // // //       },
// // // // // // //       quickStats: {
// // // // // // //         totalProjects: portfolio.length,
// // // // // // //         activeProjects: portfolio.filter(p => ['active'].includes(p.project.status)).length,
// // // // // // //         completedProjects: portfolio.filter(p => p.project.status === 'completed').length,
// // // // // // //         averageInvestment: portfolio.length > 0 ? metrics.totalInvested / portfolio.length : 0
// // // // // // //       }
// // // // // // //     };
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: dashboardData
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Investor dashboard error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @desc    Make new investment
// // // // // // // // @route   POST /api/investor/invest
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.post('/invest', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
// // // // // // //     const { projectId, amount, investmentType, expectedReturn, transactionId } = req.body;
    
// // // // // // //     console.log('Investment request body:', req.body);
    
// // // // // // //     // Check if project exists and is available for investment
// // // // // // //     const project = await Project.findById(projectId);
// // // // // // //     if (!project) {
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Project not found' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Check if project is available for investment (allow both pending and active)
// // // // // // //     if (!['pending', 'active'].includes(project.status)) {
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Project not available for investment' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Check if investor has already invested in this project
// // // // // // //     const existingInvestment = await Investment.findOne({
// // // // // // //       projectId: projectId,
// // // // // // //       investorId: investorId
// // // // // // //     });
    
// // // // // // //     if (existingInvestment) {
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Already invested in this project' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Generate transaction ID if not provided
// // // // // // //     let generatedTransactionId = transactionId || `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
// // // // // // //     console.log('Generated transaction ID:', generatedTransactionId);
    
// // // // // // //     // Create investment with correct field names
// // // // // // //     const investmentData = {
// // // // // // //       projectId: projectId,
// // // // // // //       investorId: investorId,
// // // // // // //       transactionId: generatedTransactionId,
// // // // // // //       amount: amount,
// // // // // // //       investmentType: investmentType,
// // // // // // //       expectedReturn: expectedReturn || 20, // Default 20% expected return
// // // // // // //       status: 'completed'
// // // // // // //     };
    
// // // // // // //     console.log('Investment data to save:', investmentData);
    
// // // // // // //     const investment = new Investment(investmentData);
    
// // // // // // //     await investment.save();
// // // // // // //     console.log('Investment saved successfully:', investment);
    
// // // // // // //     // Update project funding
// // // // // // //     project.currentFunding += amount;
// // // // // // //     project.backers += 1;
// // // // // // //     project.backersCount += 1;
    
// // // // // // //     // If project was pending and now has funding, change status to active
// // // // // // //     if (project.status === 'pending' && project.currentFunding > 0) {
// // // // // // //       project.status = 'active';
// // // // // // //     }
    
// // // // // // //     await project.save();
    
// // // // // // //     // Create transaction record with correct field names
// // // // // // //     const transaction = new Transaction({
// // // // // // //       type: 'investment',
// // // // // // //       amount: amount,
// // // // // // //       fromUserId: investorId,  // Fixed field name
// // // // // // //       toUserId: project.creatorId,  // Fixed field name
// // // // // // //       projectId: projectId,  // Fixed field name
// // // // // // //       investmentId: investment._id,  // Added investmentId
// // // // // // //       status: 'completed',
// // // // // // //       description: `Investment in project: ${project.title}`,
// // // // // // //       transactionId: generatedTransactionId,  // Use the same transactionId as investment
// // // // // // //       paymentMethod: 'bank_transfer'  // Added required field
// // // // // // //     });
    
// // // // // // //     await transaction.save();
// // // // // // //     console.log('Transaction saved successfully:', transaction);
    
// // // // // // //     // Create notification for creator
// // // // // // //     await Notification.create({
// // // // // // //       userId: project.creatorId,
// // // // // // //       type: 'investment_received',
// // // // // // //       title: 'New Investment Received',
// // // // // // //       message: `New investment of $${amount} received for project: ${project.title}`,
// // // // // // //       data: { projectId, investmentId: investment._id, amount }
// // // // // // //     });
    
// // // // // // //     res.status(201).json({ 
// // // // // // //       success: true,
// // // // // // //       message: 'Investment successful',
// // // // // // //       investment 
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Investment error:', error);
    
// // // // // // //     // Provide more detailed error response
// // // // // // //     const errorResponse = {
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     };
    
// // // // // // //     // Add validation errors if available
// // // // // // //     if (error.errors) {
// // // // // // //       errorResponse.validationErrors = Object.keys(error.errors).map(field => ({
// // // // // // //         field,
// // // // // // //         message: error.errors[field].message
// // // // // // //       }));
// // // // // // //     }
    
// // // // // // //     res.status(500).json(errorResponse);
// // // // // // //   }
// // // // // // // });

// // // // // // // // @desc    Get investor's investments
// // // // // // // // @route   GET /api/investor/investments
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.get('/investments', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
// // // // // // //     const { status } = req.query;
    
// // // // // // //     const query = { investorId: investorId };
// // // // // // //     if (status) {
// // // // // // //       query.status = status;
// // // // // // //     }
    
// // // // // // //     const investments = await Investment.find(query)
// // // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // //     const enhancedInvestments = investments.map(investment => {
// // // // // // //       const project = investment.projectId;
// // // // // // //       const roi = investment.amount > 0 ? 
// // // // // // //         ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // //       return {
// // // // // // //         ...investment.toObject(),
// // // // // // //         project: {
// // // // // // //           id: project._id,
// // // // // // //           title: project.title,
// // // // // // //           description: project.description,
// // // // // // //           status: project.status,
// // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // //           currentFunding: project.currentFunding,
// // // // // // //           creatorId: project.creatorId,
// // // // // // //           endDate: project.endDate,
// // // // // // //           category: project.category
// // // // // // //         },
// // // // // // //         roi,
// // // // // // //         isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // //         netReturn: investment.actualReturn - investment.amount
// // // // // // //       };
// // // // // // //     });
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       investments: enhancedInvestments
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get investments error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @desc    Get investment analytics
// // // // // // // // @route   GET /api/investor/analytics
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.get('/analytics', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
    
// // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // //       .populate('projectId', 'title category status createdAt endDate')
// // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // //     // Monthly investment trends
// // // // // // //     const monthlyTrends = {};
// // // // // // //     investments.forEach(inv => {
// // // // // // //       const month = new Date(inv.createdAt).toISOString().substring(0, 7);
// // // // // // //       if (!monthlyTrends[month]) {
// // // // // // //         monthlyTrends[month] = { invested: 0, returns: 0 };
// // // // // // //       }
// // // // // // //       monthlyTrends[month].invested += inv.amount;
// // // // // // //       monthlyTrends[month].returns += inv.actualReturn || 0;
// // // // // // //     });
    
// // // // // // //     // Category-wise performance
// // // // // // //     const categoryPerformance = {};
// // // // // // //     investments.forEach(inv => {
// // // // // // //       const category = inv.projectId.category || 'other';
// // // // // // //       if (!categoryPerformance[category]) {
// // // // // // //         categoryPerformance[category] = {
// // // // // // //           invested: 0,
// // // // // // //           returns: 0,
// // // // // // //           count: 0
// // // // // // //         };
// // // // // // //       }
// // // // // // //       categoryPerformance[category].invested += inv.amount;
// // // // // // //       categoryPerformance[category].returns += inv.actualReturn || 0;
// // // // // // //       categoryPerformance[category].count += 1;
// // // // // // //     });
    
// // // // // // //     // Calculate ROI for each category
// // // // // // //     Object.keys(categoryPerformance).forEach(category => {
// // // // // // //       const perf = categoryPerformance[category];
// // // // // // //       perf.roi = perf.invested > 0 ? ((perf.returns - perf.invested) / perf.invested) * 100 : 0;
// // // // // // //     });
    
// // // // // // //     // Risk vs Return analysis
// // // // // // //     const riskReturnAnalysis = investments.map(inv => {
// // // // // // //       const project = inv.projectId;
// // // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // // //       const roi = inv.amount > 0 ? ((inv.actualReturn - inv.amount) / inv.amount) * 100 : 0;
      
// // // // // // //       return {
// // // // // // //         projectName: project.title,
// // // // // // //         riskLevel: riskAssessment.riskLevel,
// // // // // // //         riskScore: riskAssessment.riskScore,
// // // // // // //         roi,
// // // // // // //         amount: inv.amount,
// // // // // // //         category: project.category
// // // // // // //       };
// // // // // // //     });
    
// // // // // // //     const analytics = {
// // // // // // //       monthlyTrends,
// // // // // // //       categoryPerformance,
// // // // // // //       riskReturnAnalysis,
// // // // // // //       totalInvestments: investments.length,
// // // // // // //       totalAmount: investments.reduce((sum, inv) => sum + inv.amount, 0),
// // // // // // //       averageROI: investments.length > 0 ? 
// // // // // // //         investments.reduce((sum, inv) => sum + ((inv.actualReturn - inv.amount) / inv.amount) * 100, 0) / investments.length : 0
// // // // // // //     };
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: analytics
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Analytics error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // module.exports = router;









// // // // // // // const express = require('express');
// // // // // // // const router = express.Router();
// // // // // // // const Project = require('../models/Project');
// // // // // // // const Investment = require('../models/Investment');
// // // // // // // const User = require('../models/user');
// // // // // // // const Transaction = require('../models/Transaction');
// // // // // // // const Notification = require('../models/Notification');
// // // // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // // // All routes require investor role
// // // // // // // router.use(protect);
// // // // // // // router.use(authorize('investor'));

// // // // // // // // Helper function to calculate investment metrics
// // // // // // // const calculateInvestmentMetrics = (investments) => {
// // // // // // //   const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
// // // // // // //   const totalReturns = investments.reduce((sum, inv) => sum + (inv.actualReturn || 0), 0);
// // // // // // //   const totalProfit = investments.reduce((sum, inv) => sum + (inv.profitReceived || 0), 0);
// // // // // // //   const totalLoss = investments.reduce((sum, inv) => sum + (inv.lossIncurred || 0), 0);
  
// // // // // // //   const activeInvestments = investments.filter(inv => inv.status === 'completed');
// // // // // // //   const profitableInvestments = investments.filter(inv => (inv.profitReceived || 0) > 0);
// // // // // // //   const lossInvestments = investments.filter(inv => (inv.lossIncurred || 0) > 0);
  
// // // // // // //   const averageROI = totalInvested > 0 ? ((totalReturns - totalInvested) / totalInvested) * 100 : 0;
// // // // // // //   const successRate = investments.length > 0 ? (profitableInvestments.length / investments.length) * 100 : 0;
  
// // // // // // //   return {
// // // // // // //     totalInvested,
// // // // // // //     totalReturns,
// // // // // // //     totalProfit,
// // // // // // //     totalLoss,
// // // // // // //     netProfit: totalProfit - totalLoss,
// // // // // // //     activeInvestments: activeInvestments.length,
// // // // // // //     profitableInvestments: profitableInvestments.length,
// // // // // // //     lossInvestments: lossInvestments.length,
// // // // // // //     averageROI,
// // // // // // //     successRate,
// // // // // // //     currentPortfolioValue: totalReturns + (totalInvested - totalLoss)
// // // // // // //   };
// // // // // // // };

// // // // // // // // Helper function to assess project risk
// // // // // // // const assessProjectRisk = (project) => {
// // // // // // //   let riskScore = 0;
// // // // // // //   let riskFactors = [];
  
// // // // // // //   // Funding progress risk
// // // // // // //   const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
// // // // // // //   if (fundingProgress < 50) {
// // // // // // //     riskScore += 30;
// // // // // // //     riskFactors.push('Low funding progress');
// // // // // // //   }
  
// // // // // // //   // Timeline risk
// // // // // // //   if (project.duration?.endDate && new Date(project.duration.endDate) < new Date()) {
// // // // // // //     riskScore += 40;
// // // // // // //     riskFactors.push('Project deadline passed');
// // // // // // //   }
  
// // // // // // //   // Determine risk level
// // // // // // //   let riskLevel = 'low';
// // // // // // //   if (riskScore >= 60) riskLevel = 'high';
// // // // // // //   else if (riskScore >= 30) riskLevel = 'medium';
  
// // // // // // //   return {
// // // // // // //     riskLevel,
// // // // // // //     riskScore,
// // // // // // //     riskFactors,
// // // // // // //     confidence: Math.max(0, 100 - riskScore)
// // // // // // //   };
// // // // // // // };

// // // // // // // // @desc    Get investor dashboard
// // // // // // // // @route   GET /api/investor/dashboard
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.get('/dashboard', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
    
// // // // // // //     // Get investor details
// // // // // // //     const investor = await User.findById(investorId).select('-password');
    
// // // // // // //     // Get all investments by this investor
// // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // //     // Calculate investment metrics
// // // // // // //     const metrics = calculateInvestmentMetrics(investments);
    
// // // // // // //     // Get project IDs for invested projects
// // // // // // //     const projectIds = investments.map(inv => inv.projectId._id);
    
// // // // // // //     // Get recommended projects (not invested in, active status)
// // // // // // //     const investedProjectIds = investments.map(inv => inv.projectId._id.toString());
// // // // // // //     const recommendedProjects = await Project.find({
// // // // // // //       _id: { $nin: investedProjectIds },
// // // // // // //       status: 'active'
// // // // // // //     })
// // // // // // //     .populate('creatorId', 'name profile')
// // // // // // //     .sort({ createdAt: -1 })
// // // // // // //     .limit(10);
    
// // // // // // //     // Assess risk for recommended projects
// // // // // // //     const recommendedWithRisk = recommendedProjects.map(project => ({
// // // // // // //       ...project.toObject(),
// // // // // // //       riskAssessment: assessProjectRisk(project),
// // // // // // //       fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0
// // // // // // //     }));
    
// // // // // // //     // Get recent transactions
// // // // // // //     const recentTransactions = await Transaction.find({
// // // // // // //       $or: [
// // // // // // //         { fromUserId: investorId },
// // // // // // //         { toUserId: investorId }
// // // // // // //       ]
// // // // // // //     })
// // // // // // //     .populate('fromUserId', 'name')
// // // // // // //     .populate('toUserId', 'name')
// // // // // // //     .populate('projectId', 'title')
// // // // // // //     .sort({ createdAt: -1 })
// // // // // // //     .limit(10);
    
// // // // // // //     // Get unread notifications
// // // // // // //     const unreadNotifications = await Notification.find({
// // // // // // //       userId: investorId,
// // // // // // //       isRead: false
// // // // // // //     }).sort({ createdAt: -1 });
    
// // // // // // //     // Prepare investment portfolio
// // // // // // //     const portfolio = investments.map(investment => {
// // // // // // //       const project = investment.projectId;
// // // // // // //       const riskAssessment = assessProjectRisk(project);
      
// // // // // // //       // Calculate expected returns
// // // // // // //       const expectedReturnAmount = investment.amount * (1 + (investment.expectedReturn / 100));
// // // // // // //       const actualROI = investment.amount > 0 ? ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // //       return {
// // // // // // //         id: investment._id,
// // // // // // //         project: {
// // // // // // //           id: project._id,
// // // // // // //           title: project.title,
// // // // // // //           description: project.description,
// // // // // // //           status: project.status,
// // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // //           currentFunding: project.currentFunding,
// // // // // // //           fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // // // //           creatorId: project.creatorId,
// // // // // // //           category: project.category,
// // // // // // //           endDate: project.duration?.endDate
// // // // // // //         },
// // // // // // //         investment: {
// // // // // // //           amount: investment.amount,
// // // // // // //           investmentType: investment.investmentType,
// // // // // // //           expectedReturn: investment.expectedReturn,
// // // // // // //           expectedReturnAmount,
// // // // // // //           actualReturn: investment.actualReturn,
// // // // // // //           actualROI,
// // // // // // //           profitReceived: investment.profitReceived,
// // // // // // //           lossIncurred: investment.lossIncurred,
// // // // // // //           status: investment.status,
// // // // // // //           createdAt: investment.createdAt
// // // // // // //         },
// // // // // // //         riskAssessment,
// // // // // // //         performance: {
// // // // // // //           isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // //           hasLoss: (investment.lossIncurred || 0) > 0,
// // // // // // //           netReturn: investment.actualReturn - investment.amount,
// // // // // // //           returnPercentage: actualROI
// // // // // // //         }
// // // // // // //       };
// // // // // // //     });
    
// // // // // // //     // Calculate portfolio diversification
// // // // // // //     const diversification = {
// // // // // // //       byCategory: {},
// // // // // // //       byRiskLevel: { low: 0, medium: 0, high: 0 },
// // // // // // //       byStatus: {}
// // // // // // //     };
    
// // // // // // //     portfolio.forEach(item => {
// // // // // // //       const category = item.project.category || 'other';
// // // // // // //       const riskLevel = item.riskAssessment.riskLevel;
// // // // // // //       const status = item.investment.status;
      
// // // // // // //       diversification.byCategory[category] = (diversification.byCategory[category] || 0) + item.investment.amount;
// // // // // // //       diversification.byRiskLevel[riskLevel] += item.investment.amount;
// // // // // // //       diversification.byStatus[status] = (diversification.byStatus[status] || 0) + item.investment.amount;
// // // // // // //     });
    
// // // // // // //     // Get market insights
// // // // // // //     const marketInsights = {
// // // // // // //       trendingCategories: ['Technology', 'Healthcare', 'Education'],
// // // // // // //       averageROI: 15.5,
// // // // // // //       successRate: 68.2,
// // // // // // //       recommendedInvestment: metrics.totalInvested > 0 ? metrics.totalInvested * 0.1 : 1000
// // // // // // //     };
    
// // // // // // //     const dashboardData = {
// // // // // // //       user: {
// // // // // // //         id: investor._id,
// // // // // // //         name: investor.name,
// // // // // // //         email: investor.email,
// // // // // // //         role: investor.role,
// // // // // // //         profile: investor.profile
// // // // // // //       },
// // // // // // //       metrics,
// // // // // // //       portfolio,
// // // // // // //       recommendedProjects: recommendedWithRisk,
// // // // // // //       recentTransactions,
// // // // // // //       unreadNotifications: unreadNotifications.length,
// // // // // // //       diversification,
// // // // // // //       marketInsights,
// // // // // // //       alerts: {
// // // // // // //         lowRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'low').length,
// // // // // // //         highRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'high').length,
// // // // // // //         projectsNeedingAttention: portfolio.filter(p => p.project.status === 'failed' || p.investment.status === 'lost').length,
// // // // // // //         profitableProjects: portfolio.filter(p => p.investment.profitReceived > 0).length
// // // // // // //       },
// // // // // // //       quickStats: {
// // // // // // //         totalProjects: portfolio.length,
// // // // // // //         activeProjects: portfolio.filter(p => ['active'].includes(p.project.status)).length,
// // // // // // //         completedProjects: portfolio.filter(p => p.project.status === 'completed').length,
// // // // // // //         averageInvestment: portfolio.length > 0 ? metrics.totalInvested / portfolio.length : 0
// // // // // // //       }
// // // // // // //     };
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: dashboardData
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Investor dashboard error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @desc    Make new investment
// // // // // // // // @route   POST /api/investor/invest
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.post('/invest', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
// // // // // // //     const { projectId, amount, investmentType, expectedReturn, transactionId } = req.body;
    
// // // // // // //     console.log('Investment request body:', req.body);
    
// // // // // // //     // Check if project exists and is available for investment
// // // // // // //     const project = await Project.findById(projectId);
// // // // // // //     if (!project) {
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Project not found' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Check if project is available for investment (allow both pending and active)
// // // // // // //     if (!['pending', 'active'].includes(project.status)) {
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Project not available for investment' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Check if investor has already invested in this project
// // // // // // //     const existingInvestment = await Investment.findOne({
// // // // // // //       projectId: projectId,
// // // // // // //       investorId: investorId
// // // // // // //     });
    
// // // // // // //     if (existingInvestment) {
// // // // // // //       return res.status(400).json({ 
// // // // // // //         success: false,
// // // // // // //         message: 'Already invested in this project' 
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Generate transaction ID if not provided
// // // // // // //     let generatedTransactionId = transactionId || `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
// // // // // // //     console.log('Generated transaction ID:', generatedTransactionId);
    
// // // // // // //     // Create investment with correct field names
// // // // // // //     const investmentData = {
// // // // // // //       projectId: projectId,
// // // // // // //       investorId: investorId,
// // // // // // //       transactionId: generatedTransactionId,
// // // // // // //       amount: amount,
// // // // // // //       investmentType,
// // // // // // //       expectedReturn: expectedReturn || 20, // Default 20% expected return
// // // // // // //       status: 'completed'
// // // // // // //     };
    
// // // // // // //     console.log('Investment data to save:', investmentData);
    
// // // // // // //     const investment = new Investment(investmentData);
    
// // // // // // //     await investment.save();
// // // // // // //     console.log('Investment saved successfully:', investment);
    
// // // // // // //     // Update project funding
// // // // // // //     project.currentFunding += amount;
// // // // // // //     project.backers += 1;
// // // // // // //     project.backersCount += 1;
    
// // // // // // //     // If project was pending and now has funding, change status to active
// // // // // // //     if (project.status === 'pending' && project.currentFunding > 0) {
// // // // // // //       project.status = 'active';
// // // // // // //     }
    
// // // // // // //     await project.save();
    
// // // // // // //     // Create transaction record with correct field names
// // // // // // //     const transaction = new Transaction({
// // // // // // //       type: 'investment',
// // // // // // //       amount: amount,
// // // // // // //       fromUserId: investorId,  // Fixed field name
// // // // // // //       toUserId: project.creatorId,  // Fixed field name
// // // // // // //       projectId: projectId,  // Fixed field name
// // // // // // //       investmentId: investment._id,  // Added investmentId
// // // // // // //       status: 'completed',
// // // // // // //       description: `Investment in project: ${project.title}`,
// // // // // // //       transactionId: generatedTransactionId,  // Use the same transactionId as investment
// // // // // // //       paymentMethod: 'bank_transfer'  // Added required field
// // // // // // //     });
    
// // // // // // //     await transaction.save();
// // // // // // //     console.log('Transaction saved successfully:', transaction);
    
// // // // // // //     // Create notification for creator
// // // // // // //     await Notification.create({
// // // // // // //       userId: project.creatorId,
// // // // // // //       type: 'investment_received',
// // // // // // //       title: 'New Investment Received',
// // // // // // //       message: `New investment of $${amount} received for project: ${project.title}`,
// // // // // // //       data: { projectId, investmentId: investment._id, amount }
// // // // // // //     });
    
// // // // // // //     res.status(201).json({ 
// // // // // // //       success: true,
// // // // // // //       message: 'Investment successful',
// // // // // // //       investment 
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Investment error:', error);
    
// // // // // // //     // Provide more detailed error response
// // // // // // //     const errorResponse = {
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     };
    
// // // // // // //     // Add validation errors if available
// // // // // // //     if (error.errors) {
// // // // // // //       errorResponse.validationErrors = Object.keys(error.errors).map(field => ({
// // // // // // //         field,
// // // // // // //         message: error.errors[field].message
// // // // // // //       }));
// // // // // // //     }
    
// // // // // // //     res.status(500).json(errorResponse);
// // // // // // //   }
// // // // // // // });

// // // // // // // // @desc    Get investor's investments
// // // // // // // // @route   GET /api/investor/investments
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.get('/investments', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
// // // // // // //     const { status } = req.query;
    
// // // // // // //     const query = { investorId: investorId };
// // // // // // //     if (status) {
// // // // // // //       query.status = status;
// // // // // // //     }
    
// // // // // // //     const investments = await Investment.find(query)
// // // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // //     const enhancedInvestments = investments.map(investment => {
// // // // // // //       const project = investment.projectId;
// // // // // // //       const roi = investment.amount > 0 ? 
// // // // // // //         ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // // //       return {
// // // // // // //         ...investment.toObject(),
// // // // // // //         project: {
// // // // // // //           id: project._id,
// // // // // // //           title: project.title,
// // // // // // //           description: project.description,
// // // // // // //           status: project.status,
// // // // // // //           fundingGoal: project.fundingGoal,
// // // // // // //           currentFunding: project.currentFunding,
// // // // // // //           creatorId: project.creatorId,
// // // // // // //           endDate: project.duration?.endDate,
// // // // // // //           category: project.category
// // // // // // //         },
// // // // // // //         roi,
// // // // // // //         isProfitable: (investment.profitReceived || 0) > 0,
// // // // // // //         netReturn: investment.actualReturn - investment.amount
// // // // // // //       };
// // // // // // //     });
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       investments: enhancedInvestments
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Get investments error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // // @desc    Get investment analytics
// // // // // // // // @route   GET /api/investor/analytics
// // // // // // // // @access  Private (Investor only)
// // // // // // // router.get('/analytics', async (req, res) => {
// // // // // // //   try {
// // // // // // //     const investorId = req.user._id;
    
// // // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // // //       .populate('projectId', 'title category status createdAt endDate')
// // // // // // //       .sort({ createdAt: -1 });
    
// // // // // // //     // Monthly investment trends
// // // // // // //     const monthlyTrends = {};
// // // // // // //     investments.forEach(inv => {
// // // // // // //       const month = new Date(inv.createdAt).toISOString().substring(0, 7);
// // // // // // //       if (!monthlyTrends[month]) {
// // // // // // //         monthlyTrends[month] = { invested: 0, returns: 0 };
// // // // // // //       }
// // // // // // //       monthlyTrends[month].invested += inv.amount;
// // // // // // //       monthlyTrends[month].returns += inv.actualReturn || 0;
// // // // // // //     });
    
// // // // // // //     // Category-wise performance
// // // // // // //     const categoryPerformance = {};
// // // // // // //     investments.forEach(inv => {
// // // // // // //       const category = inv.projectId.category || 'other';
// // // // // // //       if (!categoryPerformance[category]) {
// // // // // // //         categoryPerformance[category] = {
// // // // // // //           invested: 0,
// // // // // // //           returns: 0,
// // // // // // //           count: 0
// // // // // // //         };
// // // // // // //       }
// // // // // // //       categoryPerformance[category].invested += inv.amount;
// // // // // // //       categoryPerformance[category].returns += inv.actualReturn || 0;
// // // // // // //       categoryPerformance[category].count += 1;
// // // // // // //     });
    
// // // // // // //     // Calculate ROI for each category
// // // // // // //     Object.keys(categoryPerformance).forEach(category => {
// // // // // // //       const perf = categoryPerformance[category];
// // // // // // //       perf.roi = perf.invested > 0 ? ((perf.returns - perf.invested) / perf.invested) * 100 : 0;
// // // // // // //     });
    
// // // // // // //     // Risk vs Return analysis
// // // // // // //     const riskReturnAnalysis = investments.map(inv => {
// // // // // // //       const project = inv.projectId;
// // // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // // //       const roi = inv.amount > 0 ? ((inv.actualReturn - inv.amount) / inv.amount) * 100 : 0;
      
// // // // // // //       return {
// // // // // // //         projectName: project.title,
// // // // // // //         riskLevel: riskAssessment.riskLevel,
// // // // // // //         riskScore: riskAssessment.riskScore,
// // // // // // //         roi,
// // // // // // //         amount: inv.amount,
// // // // // // //         category: project.category
// // // // // // //       };
// // // // // // //     });
    
// // // // // // //     const analytics = {
// // // // // // //       monthlyTrends,
// // // // // // //       categoryPerformance,
// // // // // // //       riskReturnAnalysis,
// // // // // // //       totalInvestments: investments.length,
// // // // // // //       totalAmount: investments.reduce((sum, inv) => sum + inv.amount, 0),
// // // // // // //       averageROI: investments.length > 0 ? 
// // // // // // //         investments.reduce((sum, inv) => sum + ((inv.actualReturn - inv.amount) / inv.amount) * 100, 0) / investments.length : 0
// // // // // // //     };
    
// // // // // // //     res.json({
// // // // // // //       success: true,
// // // // // // //       data: analytics
// // // // // // //     });
    
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Analytics error:', error);
// // // // // // //     res.status(500).json({ 
// // // // // // //       success: false,
// // // // // // //       message: 'Server error',
// // // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // // //     });
// // // // // // //   }
// // // // // // // });

// // // // // // // module.exports = router;



// // // // // // // routes/investor.js
// // // // // // const express = require('express');
// // // // // // const router = express.Router();
// // // // // // const Project = require('../models/Project');
// // // // // // const Investment = require('../models/Investment');
// // // // // // const User = require('../models/user');
// // // // // // const Transaction = require('../models/Transaction');
// // // // // // const Notification = require('../models/Notification');
// // // // // // const { protect, authorize } = require('../middleware/auth');

// // // // // // // All routes require investor role
// // // // // // router.use(protect);
// // // // // // router.use(authorize('investor'));

// // // // // // // Helper function to calculate investment metrics
// // // // // // const calculateInvestmentMetrics = (investments) => {
// // // // // //   const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
// // // // // //   const totalReturns = investments.reduce((sum, inv) => sum + (inv.actualReturn || 0), 0);
// // // // // //   const totalProfit = investments.reduce((sum, inv) => sum + (inv.profitReceived || 0), 0);
// // // // // //   const totalLoss = investments.reduce((sum, inv) => sum + (inv.lossIncurred || 0), 0);
  
// // // // // //   const activeInvestments = investments.filter(inv => inv.status === 'completed');
// // // // // //   const profitableInvestments = investments.filter(inv => (inv.profitReceived || 0) > 0);
// // // // // //   const lossInvestments = investments.filter(inv => (inv.lossIncurred || 0) > 0);
  
// // // // // //   const averageROI = totalInvested > 0 ? ((totalReturns - totalInvested) / totalInvested) * 100 : 0;
// // // // // //   const successRate = investments.length > 0 ? (profitableInvestments.length / investments.length) * 100 : 0;
  
// // // // // //   return {
// // // // // //     totalInvested,
// // // // // //     totalReturns,
// // // // // //     totalProfit,
// // // // // //     totalLoss,
// // // // // //     netProfit: totalProfit - totalLoss,
// // // // // //     activeInvestments: activeInvestments.length,
// // // // // //     profitableInvestments: profitableInvestments.length,
// // // // // //     lossInvestments: lossInvestments.length,
// // // // // //     averageROI,
// // // // // //     successRate,
// // // // // //     currentPortfolioValue: totalReturns + (totalInvested - totalLoss)
// // // // // //   };
// // // // // // };

// // // // // // // Helper function to assess project risk
// // // // // // const assessProjectRisk = (project) => {
// // // // // //   let riskScore = 0;
// // // // // //   let riskFactors = [];
  
// // // // // //   // Funding progress risk
// // // // // //   const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
// // // // // //   if (fundingProgress < 50) {
// // // // // //     riskScore += 30;
// // // // // //     riskFactors.push('Low funding progress');
// // // // // //   }
  
// // // // // //   // Timeline risk
// // // // // //   if (project.duration?.endDate && new Date(project.duration.endDate) < new Date()) {
// // // // // //     riskScore += 40;
// // // // // //     riskFactors.push('Project deadline passed');
// // // // // //   }
  
// // // // // //   // Determine risk level
// // // // // //   let riskLevel = 'low';
// // // // // //   if (riskScore >= 60) riskLevel = 'high';
// // // // // //   else if (riskScore >= 30) riskLevel = 'medium';
  
// // // // // //   return {
// // // // // //     riskLevel,
// // // // // //     riskScore,
// // // // // //     riskFactors,
// // // // // //     confidence: Math.max(0, 100 - riskScore)
// // // // // //   };
// // // // // // };

// // // // // // // @desc    Get investor dashboard
// // // // // // // @route   GET /api/investor/dashboard
// // // // // // // @access  Private (Investor only)
// // // // // // router.get('/dashboard', async (req, res) => {
// // // // // //   try {
// // // // // //     const investorId = req.user._id;
    
// // // // // //     // Get investor details
// // // // // //     const investor = await User.findById(investorId).select('-password');
    
// // // // // //     // Get all investments by this investor
// // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // //       .sort({ createdAt: -1 });
    
// // // // // //     // Calculate investment metrics
// // // // // //     const metrics = calculateInvestmentMetrics(investments);
    
// // // // // //     // Get project IDs for invested projects
// // // // // //     const projectIds = investments.map(inv => inv.projectId._id);
    
// // // // // //     // Get recommended projects (not invested in, active status)
// // // // // //     const investedProjectIds = investments.map(inv => inv.projectId._id.toString());
// // // // // //     const recommendedProjects = await Project.find({
// // // // // //       _id: { $nin: investedProjectIds },
// // // // // //       status: { $in: ['approved', 'active'] }
// // // // // //     })
// // // // // //     .populate('creatorId', 'name profile')
// // // // // //     .sort({ createdAt: -1 })
// // // // // //     .limit(10);
    
// // // // // //     // Assess risk for recommended projects
// // // // // //     const recommendedWithRisk = recommendedProjects.map(project => ({
// // // // // //       ...project.toObject(),
// // // // // //       riskAssessment: assessProjectRisk(project),
// // // // // //       fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0
// // // // // //     }));
    
// // // // // //     // Get recent transactions
// // // // // //     const recentTransactions = await Transaction.find({
// // // // // //       $or: [
// // // // // //         { fromUserId: investorId },
// // // // // //         { toUserId: investorId }
// // // // // //       ]
// // // // // //     })
// // // // // //     .populate('fromUserId', 'name')
// // // // // //     .populate('toUserId', 'name')
// // // // // //     .populate('projectId', 'title')
// // // // // //     .sort({ createdAt: -1 })
// // // // // //     .limit(10);
    
// // // // // //     // Get unread notifications
// // // // // //     const unreadNotifications = await Notification.find({
// // // // // //       userId: investorId,
// // // // // //       isRead: false
// // // // // //     }).sort({ createdAt: -1 });
    
// // // // // //     // Prepare investment portfolio
// // // // // //     const portfolio = investments.map(investment => {
// // // // // //       const project = investment.projectId;
// // // // // //       const riskAssessment = assessProjectRisk(project);
      
// // // // // //       // Calculate expected returns
// // // // // //       const expectedReturnAmount = investment.amount * (1 + (investment.expectedReturn / 100));
// // // // // //       const actualROI = investment.amount > 0 ? ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // //       return {
// // // // // //         id: investment._id,
// // // // // //         project: {
// // // // // //           id: project._id,
// // // // // //           title: project.title,
// // // // // //           description: project.description,
// // // // // //           status: project.status,
// // // // // //           fundingGoal: project.fundingGoal,
// // // // // //           currentFunding: project.currentFunding,
// // // // // //           fundingProgress: project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0,
// // // // // //           creatorId: project.creatorId,
// // // // // //           category: project.category,
// // // // // //           endDate: project.duration?.endDate
// // // // // //         },
// // // // // //         investment: {
// // // // // //           amount: investment.amount,
// // // // // //           investmentType: investment.investmentType,
// // // // // //           expectedReturn: investment.expectedReturn,
// // // // // //           expectedReturnAmount,
// // // // // //           actualReturn: investment.actualReturn,
// // // // // //           actualROI,
// // // // // //           profitReceived: investment.profitReceived,
// // // // // //           lossIncurred: investment.lossIncurred,
// // // // // //           status: investment.status,
// // // // // //           createdAt: investment.createdAt
// // // // // //         },
// // // // // //         riskAssessment,
// // // // // //         performance: {
// // // // // //           isProfitable: (investment.profitReceived || 0) > 0,
// // // // // //           hasLoss: (investment.lossIncurred || 0) > 0,
// // // // // //           netReturn: investment.actualReturn - investment.amount,
// // // // // //           returnPercentage: actualROI
// // // // // //         }
// // // // // //       };
// // // // // //     });
    
// // // // // //     // Calculate portfolio diversification
// // // // // //     const diversification = {
// // // // // //       byCategory: {},
// // // // // //       byRiskLevel: { low: 0, medium: 0, high: 0 },
// // // // // //       byStatus: {}
// // // // // //     };
    
// // // // // //     portfolio.forEach(item => {
// // // // // //       const category = item.project.category || 'other';
// // // // // //       const riskLevel = item.riskAssessment.riskLevel;
// // // // // //       const status = item.investment.status;
      
// // // // // //       diversification.byCategory[category] = (diversification.byCategory[category] || 0) + item.investment.amount;
// // // // // //       diversification.byRiskLevel[riskLevel] += item.investment.amount;
// // // // // //       diversification.byStatus[status] = (diversification.byStatus[status] || 0) + item.investment.amount;
// // // // // //     });
    
// // // // // //     // Get market insights
// // // // // //     const marketInsights = {
// // // // // //       trendingCategories: ['Technology', 'Healthcare', 'Education'],
// // // // // //       averageROI: 15.5,
// // // // // //       successRate: 68.2,
// // // // // //       recommendedInvestment: metrics.totalInvested > 0 ? metrics.totalInvested * 0.1 : 1000
// // // // // //     };
    
// // // // // //     const dashboardData = {
// // // // // //       user: {
// // // // // //         id: investor._id,
// // // // // //         name: investor.name,
// // // // // //         email: investor.email,
// // // // // //         role: investor.role,
// // // // // //         profile: investor.profile
// // // // // //       },
// // // // // //       metrics,
// // // // // //       portfolio,
// // // // // //       recommendedProjects: recommendedWithRisk,
// // // // // //       recentTransactions,
// // // // // //       unreadNotifications: unreadNotifications.length,
// // // // // //       diversification,
// // // // // //       marketInsights,
// // // // // //       alerts: {
// // // // // //         lowRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'low').length,
// // // // // //         highRiskProjects: portfolio.filter(p => p.riskAssessment.riskLevel === 'high').length,
// // // // // //         projectsNeedingAttention: portfolio.filter(p => p.project.status === 'failed' || p.investment.status === 'lost').length,
// // // // // //         profitableProjects: portfolio.filter(p => p.investment.profitReceived > 0).length
// // // // // //       },
// // // // // //       quickStats: {
// // // // // //         totalProjects: portfolio.length,
// // // // // //         activeProjects: portfolio.filter(p => ['active'].includes(p.project.status)).length,
// // // // // //         completedProjects: portfolio.filter(p => p.project.status === 'completed').length,
// // // // // //         averageInvestment: portfolio.length > 0 ? metrics.totalInvested / portfolio.length : 0
// // // // // //       }
// // // // // //     };
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: dashboardData
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Investor dashboard error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error',
// // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @desc    Make new investment
// // // // // // // @route   POST /api/investor/invest
// // // // // // // @access  Private (Investor only)
// // // // // // router.post('/invest', async (req, res) => {
// // // // // //   try {
// // // // // //     const investorId = req.user._id;
// // // // // //     const { projectId, amount, investmentType, expectedReturn, transactionId } = req.body;
    
// // // // // //     console.log('Investment request body:', req.body);
    
// // // // // //     // Check if project exists and is available for investment
// // // // // //     const project = await Project.findById(projectId);
// // // // // //     if (!project) {
// // // // // //       return res.status(400).json({ 
// // // // // //         success: false,
// // // // // //         message: 'Project not found' 
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Check if project is available for investment (allow both pending and active)
// // // // // //     if (!['pending', 'active', 'approved'].includes(project.status)) {
// // // // // //       return res.status(400).json({ 
// // // // // //         success: false,
// // // // // //         message: 'Project not available for investment' 
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Check if investor has already invested in this project
// // // // // //     const existingInvestment = await Investment.findOne({
// // // // // //       projectId: projectId,
// // // // // //       investorId: investorId
// // // // // //     });
    
// // // // // //     if (existingInvestment) {
// // // // // //       return res.status(400).json({ 
// // // // // //         success: false,
// // // // // //         message: 'Already invested in this project' 
// // // // // //       });
// // // // // //     }
    
// // // // // //     // Generate transaction ID if not provided
// // // // // //     let generatedTransactionId = transactionId || `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
// // // // // //     console.log('Generated transaction ID:', generatedTransactionId);
    
// // // // // //     // Create investment with correct field names
// // // // // //     const investmentData = {
// // // // // //       projectId: projectId,
// // // // // //       investorId: investorId,
// // // // // //       transactionId: generatedTransactionId,
// // // // // //       amount: amount,
// // // // // //       investmentType: investmentType || 'reward',
// // // // // //       expectedReturn: expectedReturn || 20, // Default 20% expected return
// // // // // //       status: 'completed'
// // // // // //     };
    
// // // // // //     console.log('Investment data to save:', investmentData);
    
// // // // // //     const investment = new Investment(investmentData);
    
// // // // // //     await investment.save();
// // // // // //     console.log('Investment saved successfully:', investment);
    
// // // // // //     // Update project funding
// // // // // //     project.currentFunding += amount;
// // // // // //     project.backers += 1;
// // // // // //     project.backersCount += 1;
    
// // // // // //     // If project was pending and now has funding, change status to active
// // // // // //     if (project.status === 'pending' && project.currentFunding > 0) {
// // // // // //       project.status = 'active';
// // // // // //     }
    
// // // // // //     await project.save();
    
// // // // // //     // Create transaction record with correct field names
// // // // // //     const transaction = new Transaction({
// // // // // //       type: 'investment',
// // // // // //       amount: amount,
// // // // // //       fromUserId: investorId,  // Fixed field name
// // // // // //       toUserId: project.creatorId,  // Fixed field name
// // // // // //       projectId: projectId,  // Fixed field name
// // // // // //       investmentId: investment._id,  // Added investmentId
// // // // // //       status: 'completed',
// // // // // //       description: `Investment in project: ${project.title}`,
// // // // // //       transactionId: generatedTransactionId,  // Use the same transactionId as investment
// // // // // //       paymentMethod: 'bank_transfer'  // Added required field
// // // // // //     });
    
// // // // // //     await transaction.save();
// // // // // //     console.log('Transaction saved successfully:', transaction);
    
// // // // // //     // Create notification for creator
// // // // // //     await Notification.create({
// // // // // //       userId: project.creatorId,
// // // // // //       type: 'investment_received',
// // // // // //       title: 'New Investment Received',
// // // // // //       message: `New investment of $${amount} received for project: ${project.title}`,
// // // // // //       data: { projectId, investmentId: investment._id, amount }
// // // // // //     });
    
// // // // // //     res.status(201).json({ 
// // // // // //       success: true,
// // // // // //       message: 'Investment successful',
// // // // // //       investment 
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Investment error:', error);
    
// // // // // //     // Provide more detailed error response
// // // // // //     const errorResponse = {
// // // // // //       success: false,
// // // // // //       message: 'Server error',
// // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // //     };
    
// // // // // //     // Add validation errors if available
// // // // // //     if (error.errors) {
// // // // // //       errorResponse.validationErrors = Object.keys(error.errors).map(field => ({
// // // // // //         field,
// // // // // //         message: error.errors[field].message
// // // // // //       }));
// // // // // //     }
    
// // // // // //     res.status(500).json(errorResponse);
// // // // // //   }
// // // // // // });

// // // // // // // @desc    Get investor's investments
// // // // // // // @route   GET /api/investor/investments
// // // // // // // @access  Private (Investor only)
// // // // // // router.get('/investments', async (req, res) => {
// // // // // //   try {
// // // // // //     const investorId = req.user._id;
// // // // // //     const { status } = req.query;
    
// // // // // //     const query = { investorId: investorId };
// // // // // //     if (status) {
// // // // // //       query.status = status;
// // // // // //     }
    
// // // // // //     const investments = await Investment.find(query)
// // // // // //       .populate('projectId', 'title description status fundingGoal currentFunding creatorId endDate category')
// // // // // //       .sort({ createdAt: -1 });
    
// // // // // //     const enhancedInvestments = investments.map(investment => {
// // // // // //       const project = investment.projectId;
// // // // // //       const roi = investment.amount > 0 ? 
// // // // // //         ((investment.actualReturn - investment.amount) / investment.amount) * 100 : 0;
      
// // // // // //       return {
// // // // // //         ...investment.toObject(),
// // // // // //         project: {
// // // // // //           id: project._id,
// // // // // //           title: project.title,
// // // // // //           description: project.description,
// // // // // //           status: project.status,
// // // // // //           fundingGoal: project.fundingGoal,
// // // // // //           currentFunding: project.currentFunding,
// // // // // //           creatorId: project.creatorId,
// // // // // //           endDate: project.duration?.endDate,
// // // // // //           category: project.category
// // // // // //         },
// // // // // //         roi,
// // // // // //         isProfitable: (investment.profitReceived || 0) > 0,
// // // // // //         netReturn: investment.actualReturn - investment.amount
// // // // // //       };
// // // // // //     });
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       investments: enhancedInvestments
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Get investments error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error',
// // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // // @desc    Get investment analytics
// // // // // // // @route   GET /api/investor/analytics
// // // // // // // @access  Private (Investor only)
// // // // // // router.get('/analytics', async (req, res) => {
// // // // // //   try {
// // // // // //     const investorId = req.user._id;
    
// // // // // //     const investments = await Investment.find({ investorId: investorId })
// // // // // //       .populate('projectId', 'title category status createdAt endDate')
// // // // // //       .sort({ createdAt: -1 });
    
// // // // // //     // Monthly investment trends
// // // // // //     const monthlyTrends = {};
// // // // // //     investments.forEach(inv => {
// // // // // //       const month = new Date(inv.createdAt).toISOString().substring(0, 7);
// // // // // //       if (!monthlyTrends[month]) {
// // // // // //         monthlyTrends[month] = { invested: 0, returns: 0 };
// // // // // //       }
// // // // // //       monthlyTrends[month].invested += inv.amount;
// // // // // //       monthlyTrends[month].returns += inv.actualReturn || 0;
// // // // // //     });
    
// // // // // //     // Category-wise performance
// // // // // //     const categoryPerformance = {};
// // // // // //     investments.forEach(inv => {
// // // // // //       const category = inv.projectId.category || 'other';
// // // // // //       if (!categoryPerformance[category]) {
// // // // // //         categoryPerformance[category] = {
// // // // // //           invested: 0,
// // // // // //           returns: 0,
// // // // // //           count: 0
// // // // // //         };
// // // // // //       }
// // // // // //       categoryPerformance[category].invested += inv.amount;
// // // // // //       categoryPerformance[category].returns += inv.actualReturn || 0;
// // // // // //       categoryPerformance[category].count += 1;
// // // // // //     });
    
// // // // // //     // Calculate ROI for each category
// // // // // //     Object.keys(categoryPerformance).forEach(category => {
// // // // // //       const perf = categoryPerformance[category];
// // // // // //       perf.roi = perf.invested > 0 ? ((perf.returns - perf.invested) / perf.invested) * 100 : 0;
// // // // // //     });
    
// // // // // //     // Risk vs Return analysis
// // // // // //     const riskReturnAnalysis = investments.map(inv => {
// // // // // //       const project = inv.projectId;
// // // // // //       const riskAssessment = assessProjectRisk(project);
// // // // // //       const roi = inv.amount > 0 ? ((inv.actualReturn - inv.amount) / inv.amount) * 100 : 0;
      
// // // // // //       return {
// // // // // //         projectName: project.title,
// // // // // //         riskLevel: riskAssessment.riskLevel,
// // // // // //         riskScore: riskAssessment.riskScore,
// // // // // //         roi,
// // // // // //         amount: inv.amount,
// // // // // //         category: project.category
// // // // // //       };
// // // // // //     });
    
// // // // // //     const analytics = {
// // // // // //       monthlyTrends,
// // // // // //       categoryPerformance,
// // // // // //       riskReturnAnalysis,
// // // // // //       totalInvestments: investments.length,
// // // // // //       totalAmount: investments.reduce((sum, inv) => sum + inv.amount, 0),
// // // // // //       averageROI: investments.length > 0 ? 
// // // // // //         investments.reduce((sum, inv) => sum + ((inv.actualReturn - inv.amount) / inv.amount) * 100, 0) / investments.length : 0
// // // // // //     };
    
// // // // // //     res.json({
// // // // // //       success: true,
// // // // // //       data: analytics
// // // // // //     });
    
// // // // // //   } catch (error) {
// // // // // //     console.error('Analytics error:', error);
// // // // // //     res.status(500).json({ 
// // // // // //       success: false,
// // // // // //       message: 'Server error',
// // // // // //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
// // // // // //     });
// // // // // //   }
// // // // // // });

// // // // // // module.exports = router;












// // // // // // routes/investor.js
// // // // // const express = require('express');
// // // // // const router = express.Router();
// // // // // const { protect, authorize } = require('../middleware/auth');
// // // // // const Wallet = require('../models/Wallet');
// // // // // const Transaction = require('../models/Transaction');
// // // // // const User = require('../models/user');
// // // // // const Project = require('../models/Project');
// // // // // const Investment = require('../models/Investment');

// // // // // // @route   POST /api/investor/wallet/fund
// // // // // // @desc    Fund investor wallet (demo - no real payment)
// // // // // // @access  Private/Investor
// // // // // router.post('/wallet/fund', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     const { amount } = req.body;
    
// // // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Please provide a valid amount'
// // // // //       });
// // // // //     }
    
// // // // //     // Find or create wallet
// // // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // // //     if (!wallet) {
// // // // //       wallet = new Wallet({
// // // // //         userId: req.user.id,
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
// // // // //       toUserId: req.user.id,
// // // // //       status: 'completed',
// // // // //       description: `Wallet funding - Demo transaction`,
// // // // //       paymentMethod: 'wallet',
// // // // //       processedAt: Date.now()
// // // // //     });
    
// // // // //     await transaction.save();
    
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

// // // // // // @route   GET /api/investor/wallet/balance
// // // // // // @desc    Get investor wallet balance
// // // // // // @access  Private/Investor
// // // // // router.get('/wallet/balance', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // // //     if (!wallet) {
// // // // //       // Create wallet if it doesn't exist
// // // // //       wallet = new Wallet({
// // // // //         userId: req.user.id,
// // // // //         balance: 0
// // // // //       });
// // // // //       await wallet.save();
// // // // //     }
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         balance: wallet.balance,
// // // // //         currency: wallet.currency
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get wallet balance error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   POST /api/investor/invest
// // // // // // @desc    Invest in a project using wallet balance
// // // // // // @access  Private/Investor
// // // // // router.post('/invest', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
// // // // //     if (!projectId || !amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Please provide valid investment details'
// // // // //       });
// // // // //     }
    
// // // // //     // Check if project exists
// // // // //     const project = await Project.findById(projectId);
// // // // //     if (!project) {
// // // // //       return res.status(404).json({
// // // // //         success: false,
// // // // //         message: 'Project not found'
// // // // //       });
// // // // //     }
    
// // // // //     // Check if project is active or approved
// // // // //     if (project.status !== 'active' && project.status !== 'approved') {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Project is not open for investment'
// // // // //       });
// // // // //     }
    
// // // // //     // Check if user already invested in this project
// // // // //     const existingInvestment = await Investment.findOne({
// // // // //       investorId: req.user.id,
// // // // //       projectId
// // // // //     });
    
// // // // //     if (existingInvestment) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Already invested in this project'
// // // // //       });
// // // // //     }
    
// // // // //     // Get user wallet
// // // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // // //     if (!wallet || wallet.balance < parseFloat(amount)) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Insufficient wallet balance'
// // // // //       });
// // // // //     }
    
// // // // //     // Create investment
// // // // //     const investment = new Investment({
// // // // //       projectId,
// // // // //       investorId: req.user.id,
// // // // //       amount: parseFloat(amount),
// // // // //       investmentType: investmentType || 'equity',
// // // // //       expectedReturn: expectedReturn || 20,
// // // // //       status: 'completed' // Set to completed since we're using wallet funds
// // // // //     });
    
// // // // //     await investment.save();
    
// // // // //     // Deduct amount from wallet
// // // // //     wallet.balance -= parseFloat(amount);
// // // // //     wallet.updatedAt = Date.now();
// // // // //     await wallet.save();
    
// // // // //     // Create transaction record
// // // // //     const transaction = new Transaction({
// // // // //       type: 'investment',
// // // // //       amount: parseFloat(amount),
// // // // //       fromUserId: req.user.id,
// // // // //       toUserId: project.creatorId,
// // // // //       projectId: projectId,
// // // // //       investmentId: investment._id,
// // // // //       status: 'completed',
// // // // //       description: `Investment in project: ${project.title}`,
// // // // //       paymentMethod: 'wallet',
// // // // //       processedAt: Date.now()
// // // // //     });
    
// // // // //     await transaction.save();
    
// // // // //     // Update project funding
// // // // //     project.currentFunding += parseFloat(amount);
// // // // //     project.backersCount = (project.backersCount || 0) + 1;
    
// // // // //     if (project.currentFunding >= project.fundingGoal) {
// // // // //       project.status = 'active';
// // // // //     }
// // // // //     await project.save();
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'Investment successful',
// // // // //       data: {
// // // // //         investmentId: investment._id,
// // // // //         remainingBalance: wallet.balance
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Investment error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // module.exports = router;












// // // // // const express = require('express');
// // // // // const router = express.Router();
// // // // // const { protect, authorize } = require('../middleware/auth');
// // // // // const Wallet = require('../models/Wallet');
// // // // // const Transaction = require('../models/Transaction');
// // // // // const User = require('../models/user');
// // // // // const Project = require('../models/Project');
// // // // // const Investment = require('../models/Investment');
// // // // // const Notification = require('../models/Notification');

// // // // // // @route   GET /api/investor/dashboard
// // // // // // @desc    Get investor dashboard data
// // // // // // @access  Private/Investor
// // // // // router.get('/dashboard', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     console.log('Investor dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // // //     // Get user data
// // // // //     const userData = {
// // // // //       id: req.user._id,
// // // // //       name: req.user.name,
// // // // //       email: req.user.email,
// // // // //       role: req.user.role,
// // // // //       createdAt: req.user.createdAt
// // // // //     };
    
// // // // //     // Get user wallet
// // // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
// // // // //     if (!wallet) {
// // // // //       wallet = new Wallet({
// // // // //         userId: req.user.id,
// // // // //         balance: 0
// // // // //       });
// // // // //       await wallet.save();
// // // // //     }
    
// // // // //     // Get user investments
// // // // //     const investments = await Investment.find({ investorId: req.user.id })
// // // // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
// // // // //       .sort({ createdAt: -1 });
    
// // // // //     // Calculate investment metrics
// // // // //     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
// // // // //     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
// // // // //     const netProfit = totalReturns - totalInvested;
// // // // //     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
// // // // //     const activeInvestments = investments.filter(inv => inv.status === 'active').length;
// // // // //     const profitableInvestments = investments.filter(inv => inv.actualReturn > inv.amount).length;
// // // // //     const lossInvestments = investments.filter(inv => inv.actualReturn < inv.amount).length;
// // // // //     const successRate = investments.length > 0 ? (profitableInvestments / investments.length) * 100 : 0;
    
// // // // //     // Get recent transactions
// // // // //     const recentTransactions = await Transaction.find({
// // // // //       $or: [
// // // // //         { fromUserId: req.user.id },
// // // // //         { toUserId: req.user.id }
// // // // //       ]
// // // // //     })
// // // // //     .sort({ createdAt: -1 })
// // // // //     .limit(10);
    
// // // // //     // Get recommended projects (approved projects not invested in)
// // // // //     const investedProjectIds = investments.map(inv => inv.projectId._id);
// // // // //     const recommendedProjects = await Project.find({
// // // // //       status: { $in: ['approved', 'active'] },
// // // // //       _id: { $nin: investedProjectIds }
// // // // //     })
// // // // //     .populate('creatorId', 'name email')
// // // // //     .sort({ createdAt: -1 })
// // // // //     .limit(5);
    
// // // // //     // Get portfolio data with enhanced details
// // // // //     const portfolio = await Promise.all(investments.map(async (investment) => {
// // // // //       const project = investment.projectId;
      
// // // // //       // Calculate performance metrics
// // // // //       const actualReturn = investment.actualReturn || 0;
// // // // //       const netReturn = actualReturn - investment.amount;
// // // // //       const returnPercentage = investment.amount > 0 ? (netReturn / investment.amount) * 100 : 0;
      
// // // // //       // Get project milestones
// // // // //       const milestones = await Project.findById(project._id).select('milestones');
      
// // // // //       // Get risk assessment (simplified for demo)
// // // // //       const riskLevel = project.category === 'Technology' ? 'medium' : 
// // // // //                        project.category === 'Healthcare' ? 'low' : 'high';
      
// // // // //       return {
// // // // //         id: investment._id,
// // // // //         project: {
// // // // //           id: project._id,
// // // // //           title: project.title,
// // // // //           status: project.status,
// // // // //           category: project.category,
// // // // //           fundingGoal: project.fundingGoal,
// // // // //           currentFunding: project.currentFunding,
// // // // //           creatorId: project.creatorId
// // // // //         },
// // // // //         investment: {
// // // // //           id: investment._id,
// // // // //           amount: investment.amount,
// // // // //           expectedReturn: investment.expectedReturn,
// // // // //           actualReturn: actualReturn,
// // // // //           status: investment.status,
// // // // //           createdAt: investment.createdAt
// // // // //         },
// // // // //         performance: {
// // // // //           netReturn: netReturn,
// // // // //           returnPercentage: returnPercentage
// // // // //         },
// // // // //         riskAssessment: {
// // // // //           riskLevel: riskLevel
// // // // //         }
// // // // //       };
// // // // //     }));
    
// // // // //     // Get diversification data
// // // // //     const diversification = {
// // // // //       byCategory: {},
// // // // //       byRisk: {
// // // // //         low: 0,
// // // // //         medium: 0,
// // // // //         high: 0
// // // // //       }
// // // // //     };
    
// // // // //     // Calculate diversification by category and risk
// // // // //     portfolio.forEach(item => {
// // // // //       const category = item.project.category;
// // // // //       const risk = item.riskAssessment.riskLevel;
      
// // // // //       // By category
// // // // //       if (!diversification.byCategory[category]) {
// // // // //         diversification.byCategory[category] = {
// // // // //           count: 0,
// // // // //           totalInvested: 0
// // // // //         };
// // // // //       }
// // // // //       diversification.byCategory[category].count += 1;
// // // // //       diversification.byCategory[category].totalInvested += item.investment.amount;
      
// // // // //       // By risk
// // // // //       diversification.byRisk[risk] += item.investment.amount;
// // // // //     });
    
// // // // //     // Get market insights (mock data for demo)
// // // // //     const marketInsights = {
// // // // //       trendingCategories: ['Technology', 'Healthcare', 'Environment'],
// // // // //       averageROI: 15.5,
// // // // //       successRate: 68.2,
// // // // //       recommendedInvestment: 5000
// // // // //     };
    
// // // // //     // Get alerts
// // // // //     const alerts = {
// // // // //       projectsNeedingAttention: 0,
// // // // //       lowSuccessRate: successRate < 50
// // // // //     };
    
// // // // //     const dashboardData = {
// // // // //       userData,
// // // // //       metrics: {
// // // // //         totalInvested,
// // // // //         totalReturns,
// // // // //         netProfit,
// // // // //         averageROI,
// // // // //         activeInvestments,
// // // // //         profitableInvestments,
// // // // //         lossInvestments,
// // // // //         successRate
// // // // //       },
// // // // //       portfolio,
// // // // //       recommendedProjects,
// // // // //       recentTransactions,
// // // // //       diversification,
// // // // //       marketInsights,
// // // // //       alerts,
// // // // //       walletBalance: wallet.balance
// // // // //     };
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: dashboardData
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Investor dashboard error:', error);
// // // // //     res.status(500).json({ 
// // // // //       success: false,
// // // // //       message: 'Server error' 
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   POST /api/investor/wallet/fund
// // // // // // @desc    Fund investor wallet (demo - no real payment)
// // // // // // @access  Private/Investor
// // // // // router.post('/wallet/fund', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     const { amount } = req.body;
    
// // // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Please provide a valid amount'
// // // // //       });
// // // // //     }
    
// // // // //     // Find or create wallet
// // // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // // //     if (!wallet) {
// // // // //       wallet = new Wallet({
// // // // //         userId: req.user.id,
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
// // // // //       toUserId: req.user.id,
// // // // //       status: 'completed',
// // // // //       description: `Wallet funding - Demo transaction`,
// // // // //       paymentMethod: 'wallet',
// // // // //       processedAt: Date.now()
// // // // //     });
    
// // // // //     await transaction.save();
    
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

// // // // // // @route   GET /api/investor/wallet/balance
// // // // // // @desc    Get investor wallet balance
// // // // // // @access  Private/Investor
// // // // // router.get('/wallet/balance', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // // //     if (!wallet) {
// // // // //       // Create wallet if it doesn't exist
// // // // //       wallet = new Wallet({
// // // // //         userId: req.user.id,
// // // // //         balance: 0
// // // // //       });
// // // // //       await wallet.save();
// // // // //     }
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         balance: wallet.balance,
// // // // //         currency: wallet.currency
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Get wallet balance error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   POST /api/investor/invest
// // // // // // @desc    Invest in a project using wallet balance
// // // // // // @access  Private/Investor
// // // // // router.post('/invest', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
// // // // //     if (!projectId || !amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Please provide valid investment details'
// // // // //       });
// // // // //     }
    
// // // // //     // Check if project exists
// // // // //     const project = await Project.findById(projectId);
// // // // //     if (!project) {
// // // // //       return res.status(404).json({
// // // // //         success: false,
// // // // //         message: 'Project not found'
// // // // //       });
// // // // //     }
    
// // // // //     // Check if project is active or approved
// // // // //     if (project.status !== 'active' && project.status !== 'approved') {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Project is not open for investment'
// // // // //       });
// // // // //     }
    
// // // // //     // Check if user already invested in this project
// // // // //     const existingInvestment = await Investment.findOne({
// // // // //       investorId: req.user.id,
// // // // //       projectId
// // // // //     });
    
// // // // //     if (existingInvestment) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Already invested in this project'
// // // // //       });
// // // // //     }
    
// // // // //     // Get user wallet
// // // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // // //     if (!wallet || wallet.balance < parseFloat(amount)) {
// // // // //       return res.status(400).json({
// // // // //         success: false,
// // // // //         message: 'Insufficient wallet balance'
// // // // //       });
// // // // //     }
    
// // // // //     // Create investment
// // // // //     const investment = new Investment({
// // // // //       projectId,
// // // // //       investorId: req.user.id,
// // // // //       amount: parseFloat(amount),
// // // // //       investmentType: investmentType || 'equity',
// // // // //       expectedReturn: expectedReturn || 20,
// // // // //       status: 'completed' // Set to completed since we're using wallet funds
// // // // //     });
    
// // // // //     await investment.save();
    
// // // // //     // Deduct amount from wallet
// // // // //     wallet.balance -= parseFloat(amount);
// // // // //     wallet.updatedAt = Date.now();
// // // // //     await wallet.save();
    
// // // // //     // Create transaction record
// // // // //     const transaction = new Transaction({
// // // // //       type: 'investment',
// // // // //       amount: parseFloat(amount),
// // // // //       fromUserId: req.user.id,
// // // // //       toUserId: project.creatorId,
// // // // //       projectId: projectId,
// // // // //       investmentId: investment._id,
// // // // //       status: 'completed',
// // // // //       description: `Investment in project: ${project.title}`,
// // // // //       paymentMethod: 'wallet',
// // // // //       processedAt: Date.now()
// // // // //     });
    
// // // // //     await transaction.save();
    
// // // // //     // Update project funding
// // // // //     project.currentFunding += parseFloat(amount);
// // // // //     project.backersCount = (project.backersCount || 0) + 1;
    
// // // // //     if (project.currentFunding >= project.fundingGoal) {
// // // // //       project.status = 'active';
// // // // //     }
// // // // //     await project.save();
    
// // // // //     // Create notification for creator
// // // // //     await Notification.create({
// // // // //       userId: project.creatorId,
// // // // //       type: 'investment_received',
// // // // //       title: 'New Investment',
// // // // //       message: `Your project "${project.title}" received a new investment of ${formatCurrency(parseFloat(amount))}`,
// // // // //       data: { 
// // // // //         projectId: project._id, 
// // // // //         investmentId: investment._id,
// // // // //         amount: parseFloat(amount)
// // // // //       }
// // // // //     });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       message: 'Investment successful',
// // // // //       data: {
// // // // //         investmentId: investment._id,
// // // // //         remainingBalance: wallet.balance
// // // // //       }
// // // // //     });
    
// // // // //   } catch (error) {
// // // // //     console.error('Investment error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/investor/investments
// // // // // // @desc    Get investor's investments
// // // // // // @access  Private/Investor
// // // // // router.get('/investments', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     const investments = await Investment.find({ investorId: req.user.id })
// // // // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
// // // // //       .sort({ createdAt: -1 });
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: investments
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Get investments error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // @route   GET /api/investor/analytics
// // // // // // @desc    Get investor analytics
// // // // // // @access  Private/Investor
// // // // // router.get('/analytics', protect, authorize('investor'), async (req, res) => {
// // // // //   try {
// // // // //     // Get user investments
// // // // //     const investments = await Investment.find({ investorId: req.user.id })
// // // // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId');
    
// // // // //     // Calculate analytics data
// // // // //     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
// // // // //     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
// // // // //     const netProfit = totalReturns - totalInvested;
// // // // //     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
// // // // //     // Group by category
// // // // //     const byCategory = {};
// // // // //     investments.forEach(investment => {
// // // // //       const category = investment.projectId.category;
// // // // //       if (!byCategory[category]) {
// // // // //         byCategory[category] = {
// // // // //           count: 0,
// // // // //           totalInvested: 0,
// // // // //           totalReturns: 0
// // // // //         };
// // // // //       }
// // // // //       byCategory[category].count += 1;
// // // // //       byCategory[category].totalInvested += investment.amount;
// // // // //       byCategory[category].totalReturns += investment.actualReturn;
// // // // //     });
    
// // // // //     // Calculate ROI by category
// // // // //     Object.keys(byCategory).forEach(category => {
// // // // //       const data = byCategory[category];
// // // // //       data.roi = data.totalInvested > 0 ? 
// // // // //         ((data.totalReturns - data.totalInvested) / data.totalInvested) * 100 : 0;
// // // // //     });
    
// // // // //     // Monthly investment trends (mock data for demo)
// // // // //     const monthlyTrends = [];
// // // // //     for (let i = 5; i >= 0; i--) {
// // // // //       const date = new Date();
// // // // //       date.setMonth(date.getMonth() - i);
// // // // //       const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      
// // // // //       monthlyTrends.push({
// // // // //         month: monthKey,
// // // // //         amount: Math.floor(Math.random() * 10000) + 1000 // Mock data
// // // // //       });
// // // // //     }
    
// // // // //     res.json({
// // // // //       success: true,
// // // // //       data: {
// // // // //         totalInvested,
// // // // //         totalReturns,
// // // // //         netProfit,
// // // // //         averageROI,
// // // // //         byCategory,
// // // // //         monthlyTrends
// // // // //       }
// // // // //     });
// // // // //   } catch (error) {
// // // // //     console.error('Get analytics error:', error);
// // // // //     res.status(500).json({
// // // // //       success: false,
// // // // //       message: 'Server error'
// // // // //     });
// // // // //   }
// // // // // });

// // // // // // Helper function to format currency
// // // // // function formatCurrency(amount) {
// // // // //   return new Intl.NumberFormat('en-US', {
// // // // //     style: 'currency',
// // // // //     currency: 'USD',
// // // // //     minimumFractionDigits: 0,
// // // // //     maximumFractionDigits: 0,
// // // // //   }).format(amount);
// // // // // }

// // // // // module.exports = router;






// // // // const express = require('express');
// // // // const router = express.Router();
// // // // const { protect, authorize } = require('../middleware/auth');
// // // // const Wallet = require('../models/Wallet');
// // // // const Transaction = require('../models/Transaction');
// // // // const User = require('../models/user');
// // // // const Project = require('../models/Project');
// // // // const Investment = require('../models/Investment');
// // // // const Notification = require('../models/Notification');

// // // // // @route   GET /api/investor/dashboard
// // // // // @desc    Get investor dashboard data
// // // // // @access  Private/Investor
// // // // router.get('/dashboard', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     console.log('Investor dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // // //     // Get user data
// // // //     const userData = {
// // // //       id: req.user._id,
// // // //       name: req.user.name,
// // // //       email: req.user.email,
// // // //       role: req.user.role,
// // // //       createdAt: req.user.createdAt
// // // //     };
    
// // // //     // Get user wallet
// // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
// // // //     if (!wallet) {
// // // //       wallet = new Wallet({
// // // //         userId: req.user.id,
// // // //         balance: 0
// // // //       });
// // // //       await wallet.save();
// // // //     }
    
// // // //     // Get user investments
// // // //     const investments = await Investment.find({ investorId: req.user.id })
// // // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
// // // //       .sort({ createdAt: -1 });
    
// // // //     // Calculate investment metrics
// // // //     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
// // // //     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
// // // //     const netProfit = totalReturns - totalInvested;
// // // //     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
// // // //     const activeInvestments = investments.filter(inv => inv.status === 'active').length;
// // // //     const profitableInvestments = investments.filter(inv => inv.actualReturn > inv.amount).length;
// // // //     const lossInvestments = investments.filter(inv => inv.actualReturn < inv.amount).length;
// // // //     const successRate = investments.length > 0 ? (profitableInvestments / investments.length) * 100 : 0;
    
// // // //     // Get recent transactions
// // // //     const recentTransactions = await Transaction.find({
// // // //       $or: [
// // // //         { fromUserId: req.user.id },
// // // //         { toUserId: req.user.id }
// // // //       ]
// // // //     })
// // // //     .sort({ createdAt: -1 })
// // // //     .limit(10);
    
// // // //     // Get recommended projects (approved projects not invested in)
// // // //     const investedProjectIds = investments.map(inv => inv.projectId._id);
// // // //     const recommendedProjects = await Project.find({
// // // //       status: { $in: ['approved', 'active'] },
// // // //       _id: { $nin: investedProjectIds }
// // // //     })
// // // //     .populate('creatorId', 'name email')
// // // //     .sort({ createdAt: -1 })
// // // //     .limit(5);
    
// // // //     // Get portfolio data with enhanced details
// // // //     const portfolio = await Promise.all(investments.map(async (investment) => {
// // // //       const project = investment.projectId;
      
// // // //       // Calculate performance metrics
// // // //       const actualReturn = investment.actualReturn || 0;
// // // //       const netReturn = actualReturn - investment.amount;
// // // //       const returnPercentage = investment.amount > 0 ? (netReturn / investment.amount) * 100 : 0;
      
// // // //       // Get project milestones
// // // //       const milestones = await Project.findById(project._id).select('milestones');
      
// // // //       // Get risk assessment (simplified for demo)
// // // //       const riskLevel = project.category === 'Technology' ? 'medium' : 
// // // //                        project.category === 'Healthcare' ? 'low' : 'high';
      
// // // //       return {
// // // //         id: investment._id,
// // // //         project: {
// // // //           id: project._id,
// // // //           title: project.title,
// // // //           status: project.status,
// // // //           category: project.category,
// // // //           fundingGoal: project.fundingGoal,
// // // //           currentFunding: project.currentFunding,
// // // //           creatorId: project.creatorId
// // // //         },
// // // //         investment: {
// // // //           id: investment._id,
// // // //           amount: investment.amount,
// // // //           expectedReturn: investment.expectedReturn,
// // // //           actualReturn: actualReturn,
// // // //           status: investment.status,
// // // //           createdAt: investment.createdAt
// // // //         },
// // // //         performance: {
// // // //           netReturn: netReturn,
// // // //           returnPercentage: returnPercentage
// // // //         },
// // // //         riskAssessment: {
// // // //           riskLevel: riskLevel
// // // //         }
// // // //       };
// // // //     }));
    
// // // //     // Get diversification data
// // // //     const diversification = {
// // // //       byCategory: {},
// // // //       byRisk: {
// // // //         low: 0,
// // // //         medium: 0,
// // // //         high: 0
// // // //       }
// // // //     };
    
// // // //     // Calculate diversification by category and risk
// // // //     portfolio.forEach(item => {
// // // //       const category = item.project.category;
// // // //       const risk = item.riskAssessment.riskLevel;
      
// // // //       // By category
// // // //       if (!diversification.byCategory[category]) {
// // // //         diversification.byCategory[category] = {
// // // //           count: 0,
// // // //           totalInvested: 0
// // // //         };
// // // //       }
// // // //       diversification.byCategory[category].count += 1;
// // // //       diversification.byCategory[category].totalInvested += item.investment.amount;
      
// // // //       // By risk
// // // //       diversification.byRisk[risk] += item.investment.amount;
// // // //     });
    
// // // //     // Get market insights (mock data for demo)
// // // //     const marketInsights = {
// // // //       trendingCategories: ['Technology', 'Healthcare', 'Environment'],
// // // //       averageROI: 15.5,
// // // //       successRate: 68.2,
// // // //       recommendedInvestment: 5000
// // // //     };
    
// // // //     // Get alerts
// // // //     const alerts = {
// // // //       projectsNeedingAttention: 0,
// // // //       lowSuccessRate: successRate < 50
// // // //     };
    
// // // //     const dashboardData = {
// // // //       userData,
// // // //       metrics: {
// // // //         totalInvested,
// // // //         totalReturns,
// // // //         netProfit,
// // // //         averageROI,
// // // //         activeInvestments,
// // // //         profitableInvestments,
// // // //         lossInvestments,
// // // //         successRate
// // // //       },
// // // //       portfolio,
// // // //       recommendedProjects,
// // // //       recentTransactions,
// // // //       diversification,
// // // //       marketInsights,
// // // //       alerts,
// // // //       walletBalance: wallet.balance
// // // //     };
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: dashboardData
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Investor dashboard error:', error);
// // // //     res.status(500).json({ 
// // // //       success: false,
// // // //       message: 'Server error' 
// // // //     });
// // // //   }
// // // // });

// // // // // @route   POST /api/investor/wallet/fund
// // // // // @desc    Fund investor wallet (demo - no real payment)
// // // // // @access  Private/Investor
// // // // router.post('/wallet/fund', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     const { amount } = req.body;
    
// // // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Please provide a valid amount'
// // // //       });
// // // //     }
    
// // // //     // Find or create wallet
// // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // //     if (!wallet) {
// // // //       wallet = new Wallet({
// // // //         userId: req.user.id,
// // // //         balance: 0
// // // //       });
// // // //     }
    
// // // //     // Update wallet balance
// // // //     wallet.balance += parseFloat(amount);
// // // //     wallet.updatedAt = Date.now();
// // // //     await wallet.save();
    
// // // //     // Create transaction record with correct type
// // // //     const transaction = new Transaction({
// // // //       type: 'wallet_funding', // Fixed: was 'deposit'
// // // //       amount: parseFloat(amount),
// // // //       fromUserId: null, // System deposit
// // // //       toUserId: req.user.id,
// // // //       status: 'completed',
// // // //       description: `Wallet funding - Demo transaction`,
// // // //       paymentMethod: 'wallet',
// // // //       processedAt: Date.now()
// // // //     });
    
// // // //     await transaction.save();
    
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
// // // //       message: 'Server error',
// // // //       error: error.message
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/investor/wallet/balance
// // // // // @desc    Get investor wallet balance
// // // // // @access  Private/Investor
// // // // router.get('/wallet/balance', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // //     if (!wallet) {
// // // //       // Create wallet if it doesn't exist
// // // //       wallet = new Wallet({
// // // //         userId: req.user.id,
// // // //         balance: 0
// // // //       });
// // // //       await wallet.save();
// // // //     }
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         balance: wallet.balance,
// // // //         currency: wallet.currency || 'USD'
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

// // // // // @route   GET /api/investor/transactions
// // // // // @desc    Get investor's transactions
// // // // // @access  Private/Investor
// // // // router.get('/transactions', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     const transactions = await Transaction.find({
// // // //       $or: [
// // // //         { fromUserId: req.user.id },
// // // //         { toUserId: req.user.id }
// // // //       ]
// // // //     })
// // // //     .populate('projectId', 'title')
// // // //     .populate('fromUserId', 'name email')
// // // //     .populate('toUserId', 'name email')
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

// // // // // @route   POST /api/investor/invest
// // // // // @desc    Invest in a project using wallet balance
// // // // // @access  Private/Investor
// // // // router.post('/invest', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
// // // //     if (!projectId || !amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Please provide valid investment details'
// // // //       });
// // // //     }
    
// // // //     // Check if project exists
// // // //     const project = await Project.findById(projectId);
// // // //     if (!project) {
// // // //       return res.status(404).json({
// // // //         success: false,
// // // //         message: 'Project not found'
// // // //       });
// // // //     }
    
// // // //     // Check if project is active or approved
// // // //     if (project.status !== 'active' && project.status !== 'approved') {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Project is not open for investment'
// // // //       });
// // // //     }
    
// // // //     // Check if user already invested in this project
// // // //     const existingInvestment = await Investment.findOne({
// // // //       investorId: req.user.id,
// // // //       projectId
// // // //     });
    
// // // //     if (existingInvestment) {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Already invested in this project'
// // // //       });
// // // //     }
    
// // // //     // Get user wallet
// // // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // // //     if (!wallet || wallet.balance < parseFloat(amount)) {
// // // //       return res.status(400).json({
// // // //         success: false,
// // // //         message: 'Insufficient wallet balance'
// // // //       });
// // // //     }
    
// // // //     // Create investment
// // // //     const investment = new Investment({
// // // //       projectId,
// // // //       investorId: req.user.id,
// // // //       amount: parseFloat(amount),
// // // //       investmentType: investmentType || 'equity',
// // // //       expectedReturn: expectedReturn || 20,
// // // //       status: 'completed' // Set to completed since we're using wallet funds
// // // //     });
    
// // // //     await investment.save(); // Save first to get the _id
    
// // // //     // Deduct amount from wallet
// // // //     wallet.balance -= parseFloat(amount);
// // // //     wallet.updatedAt = Date.now();
// // // //     await wallet.save();
    
// // // //     // Create transaction record
// // // //     const transaction = new Transaction({
// // // //       type: 'investment',
// // // //       amount: parseFloat(amount),
// // // //       fromUserId: req.user.id,
// // // //       toUserId: project.creatorId,
// // // //       projectId: projectId,
// // // //       investmentId: investment._id,
// // // //       status: 'completed',
// // // //       description: `Investment in project: ${project.title}`,
// // // //       paymentMethod: 'wallet',
// // // //       processedAt: Date.now()
// // // //     });
    
// // // //     await transaction.save();
    
// // // //     // Update project funding
// // // //     project.currentFunding += parseFloat(amount);
// // // //     project.backersCount = (project.backersCount || 0) + 1;
    
// // // //     if (project.currentFunding >= project.fundingGoal) {
// // // //       project.status = 'active';
// // // //     }
// // // //     await project.save();
    
// // // //     // Create notification for creator
// // // //     await Notification.create({
// // // //       userId: project.creatorId,
// // // //       type: 'investment_received',
// // // //       title: 'New Investment',
// // // //       message: `Your project "${project.title}" received a new investment of ${formatCurrency(parseFloat(amount))}`,
// // // //       data: { 
// // // //         projectId: project._id, 
// // // //         investmentId: investment._id,
// // // //         amount: parseFloat(amount)
// // // //       }
// // // //     });
    
// // // //     res.json({
// // // //       success: true,
// // // //       message: 'Investment successful',
// // // //       data: {
// // // //         investmentId: investment._id,
// // // //         remainingBalance: wallet.balance
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Investment error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error',
// // // //       error: error.message
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/investor/investments
// // // // // @desc    Get investor's investments
// // // // // @access  Private/Investor
// // // // router.get('/investments', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     const investments = await Investment.find({ investorId: req.user.id })
// // // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
// // // //       .sort({ createdAt: -1 });
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: investments
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Get investments error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error'
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/investor/analytics
// // // // // @desc    Get investor analytics
// // // // // @access  Private/Investor
// // // // router.get('/analytics', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     // Get user investments
// // // //     const investments = await Investment.find({ investorId: req.user.id })
// // // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId');
    
// // // //     // Calculate analytics data
// // // //     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
// // // //     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
// // // //     const netProfit = totalReturns - totalInvested;
// // // //     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
// // // //     // Group by category
// // // //     const byCategory = {};
// // // //     investments.forEach(investment => {
// // // //       const category = investment.projectId.category;
// // // //       if (!byCategory[category]) {
// // // //         byCategory[category] = {
// // // //           count: 0,
// // // //           totalInvested: 0,
// // // //           totalReturns: 0
// // // //         };
// // // //       }
// // // //       byCategory[category].count += 1;
// // // //       byCategory[category].totalInvested += investment.amount;
// // // //       byCategory[category].totalReturns += investment.actualReturn;
// // // //     });
    
// // // //     // Calculate ROI by category
// // // //     Object.keys(byCategory).forEach(category => {
// // // //       const data = byCategory[category];
// // // //       data.roi = data.totalInvested > 0 ? 
// // // //         ((data.totalReturns - data.totalInvested) / data.totalInvested) * 100 : 0;
// // // //     });
    
// // // //     // Monthly investment trends (mock data for demo)
// // // //     const monthlyTrends = [];
// // // //     for (let i = 5; i >= 0; i--) {
// // // //       const date = new Date();
// // // //       date.setMonth(date.getMonth() - i);
// // // //       const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      
// // // //       monthlyTrends.push({
// // // //         month: monthKey,
// // // //         amount: Math.floor(Math.random() * 10000) + 1000 // Mock data
// // // //       });
// // // //     }
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         totalInvested,
// // // //         totalReturns,
// // // //         netProfit,
// // // //         averageROI,
// // // //         byCategory,
// // // //         monthlyTrends
// // // //       }
// // // //     });
// // // //   } catch (error) {
// // // //     console.error('Get analytics error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error'
// // // //     });
// // // //   }
// // // // });

// // // // // @route   GET /api/investor/approved-projects
// // // // // @desc    Get approved projects for investment
// // // // // @access  Private/Investor
// // // // router.get('/approved-projects', protect, authorize('investor'), async (req, res) => {
// // // //   try {
// // // //     const { page = 1, limit = 10, category, search } = req.query;
    
// // // //     const query = { status: { $in: ['approved', 'active'] } };
    
// // // //     // Filter by category
// // // //     if (category) {
// // // //       query.category = category;
// // // //     }
    
// // // //     // Search functionality
// // // //     if (search) {
// // // //       query.$or = [
// // // //         { title: { $regex: search, $options: 'i' } },
// // // //         { description: { $regex: search, $options: 'i' } },
// // // //         { category: { $regex: search, $options: 'i' } }
// // // //       ];
// // // //     }
    
// // // //     const projects = await Project.find(query)
// // // //       .populate('creatorId', 'name email profile')
// // // //       .sort({ createdAt: -1 })
// // // //       .limit(limit * 1)
// // // //       .skip((page - 1) * limit);
    
// // // //     const total = await Project.countDocuments(query);
    
// // // //     // Add funding progress to each project
// // // //     const enhancedProjects = projects.map(project => ({
// // // //       ...project.toObject(),
// // // //       fundingProgress: project.fundingGoal > 0 ? 
// // // //         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// // // //       daysLeft: project.duration?.endDate ? 
// // // //         Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
// // // //     }));
    
// // // //     res.json({
// // // //       success: true,
// // // //       data: {
// // // //         projects: enhancedProjects,
// // // //         pagination: {
// // // //           page: parseInt(page),
// // // //           limit: parseInt(limit),
// // // //           total,
// // // //           pages: Math.ceil(total / limit)
// // // //         }
// // // //       }
// // // //     });
    
// // // //   } catch (error) {
// // // //     console.error('Get approved projects error:', error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: 'Server error'
// // // //     });
// // // //   }
// // // // });

// // // // // Helper function to format currency
// // // // function formatCurrency(amount) {
// // // //   return new Intl.NumberFormat('en-US', {
// // // //     style: 'currency',
// // // //     currency: 'USD',
// // // //     minimumFractionDigits: 0,
// // // //     maximumFractionDigits: 0,
// // // //   }).format(amount);
// // // // }

// // // // module.exports = router;








// // // const express = require('express');
// // // const router = express.Router();
// // // const { protect, authorize } = require('../middleware/auth');
// // // const Wallet = require('../models/Wallet');
// // // const Transaction = require('../models/Transaction');
// // // const User = require('../models/user');
// // // const Project = require('../models/Project');
// // // const Investment = require('../models/Investment');
// // // const Notification = require('../models/Notification');
// // // const mongoose = require('mongoose');

// // // // @route   GET /api/investor/dashboard
// // // // @desc    Get investor dashboard data
// // // // @access  Private/Investor
// // // router.get('/dashboard', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     console.log('Investor dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
// // //     // Get user data
// // //     const userData = {
// // //       id: req.user._id,
// // //       name: req.user.name,
// // //       email: req.user.email,
// // //       role: req.user.role,
// // //       createdAt: req.user.createdAt
// // //     };
    
// // //     // Get user wallet
// // //     let wallet = await Wallet.findOne({ userId: req.user.id });
// // //     if (!wallet) {
// // //       wallet = new Wallet({
// // //         userId: req.user.id,
// // //         balance: 0
// // //       });
// // //       await wallet.save();
// // //     }
    
// // //     // Get user investments
// // //     const investments = await Investment.find({ investorId: req.user.id })
// // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
// // //       .sort({ createdAt: -1 });
    
// // //     // Calculate investment metrics
// // //     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
// // //     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
// // //     const netProfit = totalReturns - totalInvested;
// // //     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
// // //     const activeInvestments = investments.filter(inv => inv.status === 'active').length;
// // //     const profitableInvestments = investments.filter(inv => inv.actualReturn > inv.amount).length;
// // //     const lossInvestments = investments.filter(inv => inv.actualReturn < inv.amount).length;
// // //     const successRate = investments.length > 0 ? (profitableInvestments / investments.length) * 100 : 0;
    
// // //     // Get recent transactions
// // //     const recentTransactions = await Transaction.find({
// // //       $or: [
// // //         { fromUserId: req.user.id },
// // //         { toUserId: req.user.id }
// // //       ]
// // //     })
// // //     .sort({ createdAt: -1 })
// // //     .limit(10);
    
// // //     // Get recommended projects (approved projects not invested in)
// // //     const investedProjectIds = investments.map(inv => inv.projectId._id);
// // //     const recommendedProjects = await Project.find({
// // //       status: { $in: ['approved', 'active'] },
// // //       _id: { $nin: investedProjectIds }
// // //     })
// // //     .populate('creatorId', 'name email')
// // //     .sort({ createdAt: -1 })
// // //     .limit(5);
    
// // //     // Get portfolio data with enhanced details
// // //     const portfolio = await Promise.all(investments.map(async (investment) => {
// // //       const project = investment.projectId;
      
// // //       // Calculate performance metrics
// // //       const actualReturn = investment.actualReturn || 0;
// // //       const netReturn = actualReturn - investment.amount;
// // //       const returnPercentage = investment.amount > 0 ? (netReturn / investment.amount) * 100 : 0;
      
// // //       // Get project milestones
// // //       const milestones = await Project.findById(project._id).select('milestones');
      
// // //       // Get risk assessment (simplified for demo)
// // //       const riskLevel = project.category === 'Technology' ? 'medium' : 
// // //                        project.category === 'Healthcare' ? 'low' : 'high';
      
// // //       return {
// // //         id: investment._id,
// // //         project: {
// // //           id: project._id,
// // //           title: project.title,
// // //           status: project.status,
// // //           category: project.category,
// // //           fundingGoal: project.fundingGoal,
// // //           currentFunding: project.currentFunding,
// // //           creatorId: project.creatorId
// // //         },
// // //         investment: {
// // //           id: investment._id,
// // //           amount: investment.amount,
// // //           expectedReturn: investment.expectedReturn,
// // //           actualReturn: actualReturn,
// // //           status: investment.status,
// // //           createdAt: investment.createdAt
// // //         },
// // //         performance: {
// // //           netReturn: netReturn,
// // //           returnPercentage: returnPercentage
// // //         },
// // //         riskAssessment: {
// // //           riskLevel: riskLevel
// // //         }
// // //       };
// // //     }));
    
// // //     // Get diversification data
// // //     const diversification = {
// // //       byCategory: {},
// // //       byRisk: {
// // //         low: 0,
// // //         medium: 0,
// // //         high: 0
// // //       }
// // //     };
    
// // //     // Calculate diversification by category and risk
// // //     portfolio.forEach(item => {
// // //       const category = item.project.category;
// // //       const risk = item.riskAssessment.riskLevel;
      
// // //       // By category
// // //       if (!diversification.byCategory[category]) {
// // //         diversification.byCategory[category] = {
// // //           count: 0,
// // //           totalInvested: 0
// // //         };
// // //       }
// // //       diversification.byCategory[category].count += 1;
// // //       diversification.byCategory[category].totalInvested += item.investment.amount;
      
// // //       // By risk
// // //       diversification.byRisk[risk] += item.investment.amount;
// // //     });
    
// // //     // Get market insights (mock data for demo)
// // //     const marketInsights = {
// // //       trendingCategories: ['Technology', 'Healthcare', 'Environment'],
// // //       averageROI: 15.5,
// // //       successRate: 68.2,
// // //       recommendedInvestment: 5000
// // //     };
    
// // //     // Get alerts
// // //     const alerts = {
// // //       projectsNeedingAttention: 0,
// // //       lowSuccessRate: successRate < 50
// // //     };
    
// // //     const dashboardData = {
// // //       userData,
// // //       metrics: {
// // //         totalInvested,
// // //         totalReturns,
// // //         netProfit,
// // //         averageROI,
// // //         activeInvestments,
// // //         profitableInvestments,
// // //         lossInvestments,
// // //         successRate
// // //       },
// // //       portfolio,
// // //       recommendedProjects,
// // //       recentTransactions,
// // //       diversification,
// // //       marketInsights,
// // //       alerts,
// // //       walletBalance: wallet.balance
// // //     };
    
// // //     res.json({
// // //       success: true,
// // //       data: dashboardData
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Investor dashboard error:', error);
// // //     res.status(500).json({ 
// // //       success: false,
// // //       message: 'Server error' 
// // //     });
// // //   }
// // // });

// // // // @route   POST /api/investor/wallet/fund
// // // // @desc    Fund investor wallet (demo - no real payment)
// // // // @access  Private/Investor
// // // router.post('/wallet/fund', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     const { amount } = req.body;
    
// // //     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: 'Please provide a valid amount'
// // //       });
// // //     }
    
// // //     // Find or create wallet
// // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // //     if (!wallet) {
// // //       wallet = new Wallet({
// // //         userId: req.user.id,
// // //         balance: 0
// // //       });
// // //     }
    
// // //     // Update wallet balance
// // //     wallet.balance += parseFloat(amount);
// // //     wallet.updatedAt = Date.now();
// // //     await wallet.save();
    
// // //     // Create transaction record with correct type
// // //     const transaction = new Transaction({
// // //       type: 'wallet_funding', // Fixed: was 'deposit'
// // //       amount: parseFloat(amount),
// // //       fromUserId: null, // System deposit
// // //       toUserId: req.user.id,
// // //       status: 'completed',
// // //       description: `Wallet funding - Demo transaction`,
// // //       paymentMethod: 'wallet',
// // //       processedAt: Date.now()
// // //     });
    
// // //     await transaction.save();
    
// // //     res.json({
// // //       success: true,
// // //       message: 'Wallet funded successfully',
// // //       data: {
// // //         balance: wallet.balance,
// // //         transactionId: transaction._id
// // //       }
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Fund wallet error:', error);
// // //     res.status(500).json({
// // //       success: false,
// // //       message: 'Server error',
// // //       error: error.message
// // //     });
// // //   }
// // // });

// // // // @route   GET /api/investor/wallet/balance
// // // // @desc    Get investor wallet balance
// // // // @access  Private/Investor
// // // router.get('/wallet/balance', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     let wallet = await Wallet.findOne({ userId: req.user.id });
    
// // //     if (!wallet) {
// // //       // Create wallet if it doesn't exist
// // //       wallet = new Wallet({
// // //         userId: req.user.id,
// // //         balance: 0
// // //       });
// // //       await wallet.save();
// // //     }
    
// // //     res.json({
// // //       success: true,
// // //       data: {
// // //         balance: wallet.balance,
// // //         currency: wallet.currency || 'USD'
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

// // // // @route   GET /api/investor/transactions
// // // // @desc    Get investor's transactions
// // // // @access  Private/Investor
// // // router.get('/transactions', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     const transactions = await Transaction.find({
// // //       $or: [
// // //         { fromUserId: req.user.id },
// // //         { toUserId: req.user.id }
// // //       ]
// // //     })
// // //     .populate('projectId', 'title')
// // //     .populate('fromUserId', 'name email')
// // //     .populate('toUserId', 'name email')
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

// // // // @route   POST /api/investor/invest
// // // // @desc    Invest in a project using wallet balance
// // // // @access  Private/Investor
// // // router.post('/invest', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
// // //     if (!projectId || !amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: 'Please provide valid investment details'
// // //       });
// // //     }
    
// // //     // Check if project exists
// // //     const project = await Project.findById(projectId);
// // //     if (!project) {
// // //       return res.status(404).json({
// // //         success: false,
// // //         message: 'Project not found'
// // //       });
// // //     }
    
// // //     // Check if project is active or approved
// // //     if (project.status !== 'active' && project.status !== 'approved') {
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: 'Project is not open for investment'
// // //       });
// // //     }
    
// // //     // CRITICAL FIX: Check for existing investment using MongoDB transaction
// // //     const session = await mongoose.startSession();
    
// // //     try {
// // //       session.startTransaction();
      
// // //       // Check if user already invested in this project with lock
// // //       const existingInvestment = await Investment.findOne({
// // //         investorId: req.user.id,
// // //         projectId
// // //       }).session(session);
      
// // //       if (existingInvestment) {
// // //         await session.abortTransaction();
// // //         return res.status(400).json({
// // //           success: false,
// // //           message: 'You have already invested in this project'
// // //         });
// // //       }
      
// // //       // Get user wallet with lock
// // //       let wallet = await Wallet.findOne({ userId: req.user.id }).session(session);
      
// // //       if (!wallet || wallet.balance < parseFloat(amount)) {
// // //         await session.abortTransaction();
// // //         return res.status(400).json({
// // //           success: false,
// // //           message: 'Insufficient wallet balance'
// // //         });
// // //       }
      
// // //       // Create investment
// // //       const investment = new Investment({
// // //         projectId,
// // //         investorId: req.user.id,
// // //         amount: parseFloat(amount),
// // //         investmentType: investmentType || 'equity',
// // //         expectedReturn: expectedReturn || 20,
// // //         status: 'completed'
// // //       });
      
// // //       await investment.save({ session });
      
// // //       // Deduct amount from wallet
// // //       wallet.balance -= parseFloat(amount);
// // //       wallet.updatedAt = Date.now();
// // //       await wallet.save({ session });
      
// // //       // Create transaction record
// // //       const transaction = new Transaction({
// // //         type: 'investment',
// // //         amount: parseFloat(amount),
// // //         fromUserId: req.user.id,
// // //         toUserId: project.creatorId,
// // //         projectId: projectId,
// // //         investmentId: investment._id,
// // //         status: 'completed',
// // //         description: `Investment in project: ${project.title}`,
// // //         paymentMethod: 'wallet',
// // //         processedAt: Date.now()
// // //       });
      
// // //       await transaction.save({ session });
      
// // //       // Update project funding
// // //       project.currentFunding += parseFloat(amount);
// // //       project.backersCount = (project.backersCount || 0) + 1;
      
// // //       if (project.currentFunding >= project.fundingGoal) {
// // //         project.status = 'active';
// // //       }
// // //       await project.save({ session });
      
// // //       // Create notification for creator
// // //       await Notification.create([{
// // //         userId: project.creatorId,
// // //         type: 'investment_received',
// // //         title: 'New Investment',
// // //         message: `Your project "${project.title}" received a new investment of ${formatCurrency(parseFloat(amount))}`,
// // //         data: { 
// // //           projectId: project._id, 
// // //           investmentId: investment._id,
// // //           amount: parseFloat(amount)
// // //         }
// // //       }], { session });
      
// // //       // Commit the transaction
// // //       await session.commitTransaction();
      
// // //       res.json({
// // //         success: true,
// // //         message: 'Investment successful',
// // //         data: {
// // //           investmentId: investment._id,
// // //           remainingBalance: wallet.balance
// // //         }
// // //       });
      
// // //     } catch (error) {
// // //       await session.abortTransaction();
// // //       throw error;
// // //     }
    
// // //   } catch (error) {
// // //     console.error('Investment error:', error);
    
// // //     // If the error is about duplicate investment, check if it was actually created
// // //     if (error.message.includes('already invested') || error.message.includes('duplicate key')) {
// // //       // Check if investment was actually created
// // //       const existingInvestment = await Investment.findOne({
// // //         investorId: req.user.id,
// // //         projectId
// // //       });
      
// // //       if (existingInvestment) {
// // //         // If investment exists, return success instead of error
// // //         return res.json({
// // //           success: true,
// // //           message: 'Investment successful',
// // //           data: {
// // //             investmentId: existingInvestment._id,
// // //             note: 'Investment was already processed'
// // //           }
// // //         });
// // //       }
// // //     }
    
// // //     res.status(500).json({
// // //       success: false,
// // //       message: 'Server error',
// // //       error: error.message
// // //     });
// // //   }
// // // });

// // // // @route   GET /api/investor/investments
// // // // @desc    Get investor's investments
// // // // @access  Private/Investor
// // // router.get('/investments', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     const investments = await Investment.find({ investorId: req.user.id })
// // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
// // //       .sort({ createdAt: -1 });
    
// // //     res.json({
// // //       success: true,
// // //       data: investments
// // //     });
// // //   } catch (error) {
// // //     console.error('Get investments error:', error);
// // //     res.status(500).json({
// // //       success: false,
// // //       message: 'Server error'
// // //     });
// // //   }
// // // });

// // // // @route   GET /api/investor/analytics
// // // // @desc    Get investor analytics
// // // // @access  Private/Investor
// // // router.get('/analytics', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     // Get user investments
// // //     const investments = await Investment.find({ investorId: req.user.id })
// // //       .populate('projectId', 'title status category fundingGoal currentFunding creatorId');
    
// // //     // Calculate analytics data
// // //     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
// // //     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
// // //     const netProfit = totalReturns - totalInvested;
// // //     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
// // //     // Group by category
// // //     const byCategory = {};
// // //     investments.forEach(investment => {
// // //       const category = investment.projectId.category;
// // //       if (!byCategory[category]) {
// // //         byCategory[category] = {
// // //           count: 0,
// // //           totalInvested: 0,
// // //           totalReturns: 0
// // //         };
// // //       }
// // //       byCategory[category].count += 1;
// // //       byCategory[category].totalInvested += investment.amount;
// // //       byCategory[category].totalReturns += investment.actualReturn;
// // //     });
    
// // //     // Calculate ROI by category
// // //     Object.keys(byCategory).forEach(category => {
// // //       const data = byCategory[category];
// // //       data.roi = data.totalInvested > 0 ? 
// // //         ((data.totalReturns - data.totalInvested) / data.totalInvested) * 100 : 0;
// // //     });
    
// // //     // Monthly investment trends (mock data for demo)
// // //     const monthlyTrends = [];
// // //     for (let i = 5; i >= 0; i--) {
// // //       const date = new Date();
// // //       date.setMonth(date.getMonth() - i);
// // //       const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      
// // //       monthlyTrends.push({
// // //         month: monthKey,
// // //         amount: Math.floor(Math.random() * 10000) + 1000 // Mock data
// // //       });
// // //     }
    
// // //     res.json({
// // //       success: true,
// // //       data: {
// // //         totalInvested,
// // //         totalReturns,
// // //         netProfit,
// // //         averageROI,
// // //         byCategory,
// // //         monthlyTrends
// // //       }
// // //     });
// // //   } catch (error) {
// // //     console.error('Get analytics error:', error);
// // //     res.status(500).json({
// // //       success: false,
// // //       message: 'Server error'
// // //     });
// // //   }
// // // });

// // // // @route   GET /api/investor/approved-projects
// // // // @desc    Get approved projects for investment
// // // // @access  Private/Investor
// // // router.get('/approved-projects', protect, authorize('investor'), async (req, res) => {
// // //   try {
// // //     const { page = 1, limit = 10, category, search } = req.query;
    
// // //     const query = { status: { $in: ['approved', 'active'] } };
    
// // //     // Filter by category
// // //     if (category) {
// // //       query.category = category;
// // //     }
    
// // //     // Search functionality
// // //     if (search) {
// // //       query.$or = [
// // //         { title: { $regex: search, $options: 'i' } },
// // //         { description: { $regex: search, $options: 'i' } },
// // //         { category: { $regex: search, $options: 'i' } }
// // //       ];
// // //     }
    
// // //     const projects = await Project.find(query)
// // //       .populate('creatorId', 'name email profile')
// // //       .sort({ createdAt: -1 })
// // //       .limit(limit * 1)
// // //       .skip((page - 1) * limit);
    
// // //     const total = await Project.countDocuments(query);
    
// // //     // Add funding progress to each project
// // //     const enhancedProjects = projects.map(project => ({
// // //       ...project.toObject(),
// // //       fundingProgress: project.fundingGoal > 0 ? 
// // //         Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
// // //       daysLeft: project.duration?.endDate ? 
// // //         Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
// // //     }));
    
// // //     res.json({
// // //       success: true,
// // //       data: {
// // //         projects: enhancedProjects,
// // //         pagination: {
// // //           page: parseInt(page),
// // //           limit: parseInt(limit),
// // //           total,
// // //           pages: Math.ceil(total / limit)
// // //         }
// // //       }
// // //     });
    
// // //   } catch (error) {
// // //     console.error('Get approved projects error:', error);
// // //     res.status(500).json({
// // //       success: false,
// // //       message: 'Server error'
// // //     });
// // //   }
// // // });

// // // // Helper function to format currency
// // // function formatCurrency(amount) {
// // //   return new Intl.NumberFormat('en-US', {
// // //     style: 'currency',
// // //     currency: 'USD',
// // //     minimumFractionDigits: 0,
// // //     maximumFractionDigits: 0,
// // //   }).format(amount);
// // // }

// // // module.exports = router;


// const express = require('express');
// const router = express.Router();
// const { protect, authorize } = require('../middleware/auth');
// const Wallet = require('../models/Wallet');
// const Transaction = require('../models/Transaction');
// const User = require('../models/user');
// const Project = require('../models/Project');
// const Investment = require('../models/Investment');
// const Notification = require('../models/Notification');
// const mongoose = require('mongoose');

// // @route   GET /api/investor/dashboard
// // @desc    Get investor dashboard data
// // @access  Private/Investor
// router.get('/dashboard', protect, authorize('investor'), async (req, res) => {
//   try {
//     console.log('Investor dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
//     // Get user data
//     const userData = {
//       id: req.user._id,
//       name: req.user.name,
//       email: req.user.email,
//       role: req.user.role,
//       createdAt: req.user.createdAt
//     };
    
//     // Get user wallet
//     let wallet = await Wallet.findOne({ userId: req.user.id });
//     if (!wallet) {
//       wallet = new Wallet({
//         userId: req.user.id,
//         balance: 0
//       });
//       await wallet.save();
//     }
    
//     // Get user investments
//     const investments = await Investment.find({ investorId: req.user.id })
//       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
//       .sort({ createdAt: -1 });
    
//     // Calculate investment metrics
//     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
//     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
//     const netProfit = totalReturns - totalInvested;
//     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
//     const activeInvestments = investments.filter(inv => inv.status === 'active').length;
//     const profitableInvestments = investments.filter(inv => inv.actualReturn > inv.amount).length;
//     const lossInvestments = investments.filter(inv => inv.actualReturn < inv.amount).length;
//     const successRate = investments.length > 0 ? (profitableInvestments / investments.length) * 100 : 0;
    
//     // Get recent transactions
//     const recentTransactions = await Transaction.find({
//       $or: [
//         { fromUserId: req.user.id },
//         { toUserId: req.user.id }
//       ]
//     })
//     .sort({ createdAt: -1 })
//     .limit(10);
    
//     // Get recommended projects (approved projects not invested in)
//     const investedProjectIds = investments.map(inv => inv.projectId._id);
//     const recommendedProjects = await Project.find({
//       status: { $in: ['approved', 'active'] },
//       _id: { $nin: investedProjectIds }
//     })
//     .populate('creatorId', 'name email')
//     .sort({ createdAt: -1 })
//     .limit(5);
    
//     // Get portfolio data with enhanced details
//     const portfolio = await Promise.all(investments.map(async (investment) => {
//       const project = investment.projectId;
      
//       // Calculate performance metrics
//       const actualReturn = investment.actualReturn || 0;
//       const netReturn = actualReturn - investment.amount;
//       const returnPercentage = investment.amount > 0 ? (netReturn / investment.amount) * 100 : 0;
      
//       // Get project milestones
//       const milestones = await Project.findById(project._id).select('milestones');
      
//       // Get risk assessment (simplified for demo)
//       const riskLevel = project.category === 'Technology' ? 'medium' : 
//                        project.category === 'Healthcare' ? 'low' : 'high';
      
//       return {
//         id: investment._id,
//         project: {
//           id: project._id,
//           title: project.title,
//           status: project.status,
//           category: project.category,
//           fundingGoal: project.fundingGoal,
//           currentFunding: project.currentFunding,
//           creatorId: project.creatorId
//         },
//         investment: {
//           id: investment._id,
//           amount: investment.amount,
//           expectedReturn: investment.expectedReturn,
//           actualReturn: actualReturn,
//           status: investment.status,
//           createdAt: investment.createdAt
//         },
//         performance: {
//           netReturn: netReturn,
//           returnPercentage: returnPercentage
//         },
//         riskAssessment: {
//           riskLevel: riskLevel
//         }
//       };
//     }));
    
//     // Get diversification data
//     const diversification = {
//       byCategory: {},
//       byRisk: {
//         low: 0,
//         medium: 0,
//         high: 0
//       }
//     };
    
//     // Calculate diversification by category and risk
//     portfolio.forEach(item => {
//       const category = item.project.category;
//       const risk = item.riskAssessment.riskLevel;
      
//       // By category
//       if (!diversification.byCategory[category]) {
//         diversification.byCategory[category] = {
//           count: 0,
//           totalInvested: 0
//         };
//       }
//       diversification.byCategory[category].count += 1;
//       diversification.byCategory[category].totalInvested += item.investment.amount;
      
//       // By risk
//       diversification.byRisk[risk] += item.investment.amount;
//     });
    
//     // Get market insights (mock data for demo)
//     const marketInsights = {
//       trendingCategories: ['Technology', 'Healthcare', 'Environment'],
//       averageROI: 15.5,
//       successRate: 68.2,
//       recommendedInvestment: 5000
//     };
    
//     // Get alerts
//     const alerts = {
//       projectsNeedingAttention: 0,
//       lowSuccessRate: successRate < 50
//     };
    
//     const dashboardData = {
//       userData,
//       metrics: {
//         totalInvested,
//         totalReturns,
//         netProfit,
//         averageROI,
//         activeInvestments,
//         profitableInvestments,
//         lossInvestments,
//         successRate
//       },
//       portfolio,
//       recommendedProjects,
//       recentTransactions,
//       diversification,
//       marketInsights,
//       alerts,
//       walletBalance: wallet.balance
//     };
    
//     res.json({
//       success: true,
//       data: dashboardData
//     });
    
//   } catch (error) {
//     console.error('Investor dashboard error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// // @route   POST /api/investor/wallet/fund
// // @desc    Fund investor wallet (demo - no real payment)
// // @access  Private/Investor
// router.post('/wallet/fund', protect, authorize('investor'), async (req, res) => {
//   try {
//     const { amount } = req.body;
    
//     if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Please provide a valid amount'
//       });
//     }
    
//     // Find or create wallet
//     let wallet = await Wallet.findOne({ userId: req.user.id });
    
//     if (!wallet) {
//       wallet = new Wallet({
//         userId: req.user.id,
//         balance: 0
//       });
//     }
    
//     // Update wallet balance
//     wallet.balance += parseFloat(amount);
//     wallet.updatedAt = Date.now();
//     await wallet.save();
    
//     // Create transaction record with correct type
//     const transaction = new Transaction({
//       type: 'wallet_funding', // Fixed: was 'deposit'
//       amount: parseFloat(amount),
//       fromUserId: null, // System deposit
//       toUserId: req.user.id,
//       status: 'completed',
//       description: `Wallet funding - Demo transaction`,
//       paymentMethod: 'wallet',
//       processedAt: Date.now()
//     });
    
//     await transaction.save();
    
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
//       message: 'Server error',
//       error: error.message
//     });
//   }
// });

// // @route   GET /api/investor/wallet/balance
// // @desc    Get investor wallet balance
// // @access  Private/Investor
// router.get('/wallet/balance', protect, authorize('investor'), async (req, res) => {
//   try {
//     let wallet = await Wallet.findOne({ userId: req.user.id });
    
//     if (!wallet) {
//       // Create wallet if it doesn't exist
//       wallet = new Wallet({
//         userId: req.user.id,
//         balance: 0
//       });
//       await wallet.save();
//     }
    
//     res.json({
//       success: true,
//       data: {
//         balance: wallet.balance,
//         currency: wallet.currency || 'USD'
//       }
//     });
    
//   } catch (error) {
//     console.error('Get wallet balance error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // @route   GET /api/investor/transactions
// // @desc    Get investor's transactions
// // @access  Private/Investor
// router.get('/transactions', protect, authorize('investor'), async (req, res) => {
//   try {
//     const transactions = await Transaction.find({
//       $or: [
//         { fromUserId: req.user.id },
//         { toUserId: req.user.id }
//       ]
//     })
//     .populate('projectId', 'title')
//     .populate('fromUserId', 'name email')
//     .populate('toUserId', 'name email')
//     .sort({ createdAt: -1 });

//     res.json({
//       success: true,
//       data: transactions
//     });
//   } catch (error) {
//     console.error('Get transactions error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // @route   POST /api/investor/invest
// // @desc    Invest in a project using wallet balance
// // @access  Private/Investor
// router.post('/invest', protect, authorize('investor'), async (req, res) => {
//   try {
//     const { projectId, amount, investmentType, expectedReturn } = req.body;
    
//     if (!projectId || !amount || isNaN(amount) || parseFloat(amount) <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Please provide valid investment details'
//       });
//     }
    
//     // Check if project exists
//     const project = await Project.findById(projectId);
//     if (!project) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found'
//       });
//     }
    
//     // Check if project is active or approved
//     if (project.status !== 'active' && project.status !== 'approved') {
//       return res.status(400).json({
//         success: false,
//         message: 'Project is not open for investment'
//       });
//     }
    
//     // Check for existing investment
//     const existingInvestment = await Investment.findOne({
//       investorId: req.user.id,
//       projectId
//     });
    
//     if (existingInvestment) {
//       return res.status(400).json({
//         success: false,
//         message: 'You have already invested in this project'
//       });
//     }
    
//     // Get user wallet
//     let wallet = await Wallet.findOne({ userId: req.user.id });
    
//     if (!wallet || wallet.balance < parseFloat(amount)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Insufficient wallet balance'
//       });
//     }
    
//     // Get admin user
//     const admin = await User.findOne({ role: 'admin' });
//     if (!admin) {
//       return res.status(500).json({
//         success: false,
//         message: 'Admin not found'
//       });
//     }
    
//     // Get or create admin wallet
//     let adminWallet = await Wallet.findOne({ userId: admin._id });
//     if (!adminWallet) {
//       adminWallet = new Wallet({
//         userId: admin._id,
//         balance: 0
//       });
//       await adminWallet.save();
//     }
    
//     // Use MongoDB transaction for atomic operations
//     const session = await mongoose.startSession();
    
//     try {
//       session.startTransaction();
      
//       // Create investment with pending status
//       const investment = new Investment({
//         projectId,
//         investorId: req.user.id,
//         amount: parseFloat(amount),
//         investmentType: investmentType || 'equity',
//         expectedReturn: expectedReturn || 20,
//         status: 'pending' // Changed from 'completed' to 'pending'
//       });
      
//       await investment.save({ session });
      
//       // Deduct amount from investor wallet
//       wallet.balance -= parseFloat(amount);
//       wallet.updatedAt = Date.now();
//       await wallet.save({ session });
      
//       // Add to admin wallet
//       adminWallet.balance += parseFloat(amount);
//       adminWallet.updatedAt = Date.now();
//       await adminWallet.save({ session });
      
//       // Create transaction record
//       const transaction = new Transaction({
//         type: 'investment',
//         amount: parseFloat(amount),
//         fromUserId: req.user.id,
//         toUserId: admin._id, // Going to admin first
//         projectId: projectId,
//         investmentId: investment._id,
//         status: 'completed',
//         description: `Investment in project: ${project.title} (pending admin approval)`,
//         paymentMethod: 'wallet',
//         processedAt: Date.now()
//       });
      
//       await transaction.save({ session });
      
//       // Update project funding
//       project.currentFunding += parseFloat(amount);
//       project.backersCount = (project.backersCount || 0) + 1;
      
//       if (project.currentFunding >= project.fundingGoal) {
//         project.status = 'active';
//       }
//       await project.save({ session });
      
//       // Create notification for creator
//       await Notification.create([{
//         userId: project.creatorId,
//         type: 'investment_received',
//         title: 'New Investment',
//         message: `Your project "${project.title}" received a new investment of ${formatCurrency(parseFloat(amount))}`,
//         data: { 
//           projectId: project._id, 
//           investmentId: investment._id,
//           amount: parseFloat(amount)
//         }
//       }], { session });
      
//       // Commit the transaction
//       await session.commitTransaction();
      
//       res.json({
//         success: true,
//         message: 'Investment successful, pending admin approval',
//         data: {
//           investmentId: investment._id,
//           remainingBalance: wallet.balance
//         }
//       });
      
//     } catch (error) {
//       await session.abortTransaction();
//       throw error;
//     }
    
//   } catch (error) {
//     console.error('Investment error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//       error: error.message
//     });
//   }
// });

// // @route   GET /api/investor/investments
// // @desc    Get investor's investments
// // @access  Private/Investor
// router.get('/investments', protect, authorize('investor'), async (req, res) => {
//   try {
//     const investments = await Investment.find({ investorId: req.user.id })
//       .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
//       .sort({ createdAt: -1 });
    
//     res.json({
//       success: true,
//       data: investments
//     });
//   } catch (error) {
//     console.error('Get investments error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // @route   GET /api/investor/analytics
// // @desc    Get investor analytics
// // @access  Private/Investor
// router.get('/analytics', protect, authorize('investor'), async (req, res) => {
//   try {
//     // Get user investments
//     const investments = await Investment.find({ investorId: req.user.id })
//       .populate('projectId', 'title status category fundingGoal currentFunding creatorId');
    
//     // Calculate analytics data
//     const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
//     const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
//     const netProfit = totalReturns - totalInvested;
//     const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
//     // Group by category
//     const byCategory = {};
//     investments.forEach(investment => {
//       const category = investment.projectId.category;
//       if (!byCategory[category]) {
//         byCategory[category] = {
//           count: 0,
//           totalInvested: 0,
//           totalReturns: 0
//         };
//       }
//       byCategory[category].count += 1;
//       byCategory[category].totalInvested += investment.amount;
//       byCategory[category].totalReturns += investment.actualReturn;
//     });
    
//     // Calculate ROI by category
//     Object.keys(byCategory).forEach(category => {
//       const data = byCategory[category];
//       data.roi = data.totalInvested > 0 ? 
//         ((data.totalReturns - data.totalInvested) / data.totalInvested) * 100 : 0;
//     });
    
//     // Monthly investment trends (mock data for demo)
//     const monthlyTrends = [];
//     for (let i = 5; i >= 0; i--) {
//       const date = new Date();
//       date.setMonth(date.getMonth() - i);
//       const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      
//       monthlyTrends.push({
//         month: monthKey,
//         amount: Math.floor(Math.random() * 10000) + 1000 // Mock data
//       });
//     }
    
//     res.json({
//       success: true,
//       data: {
//         totalInvested,
//         totalReturns,
//         netProfit,
//         averageROI,
//         byCategory,
//         monthlyTrends
//       }
//     });
//   } catch (error) {
//     console.error('Get analytics error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // @route   GET /api/investor/approved-projects
// // @desc    Get approved projects for investment
// // @access  Private/Investor
// router.get('/approved-projects', protect, authorize('investor'), async (req, res) => {
//   try {
//     const { page = 1, limit = 10, category, search } = req.query;
    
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
    
//     const projects = await Project.find(query)
//       .populate('creatorId', 'name email profile')
//       .sort({ createdAt: -1 })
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
    
//     res.json({
//       success: true,
//       data: {
//         projects: enhancedProjects,
//         pagination: {
//           page: parseInt(page),
//           limit: parseInt(limit),
//           total,
//           pages: Math.ceil(total / limit)
//         }
//       }
//     });
    
//   } catch (error) {
//     console.error('Get approved projects error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// });

// // Helper function to format currency
// function formatCurrency(amount) {
//   return new Intl.NumberFormat('en-US', {
//     style: 'currency',
//     currency: 'USD',
//     minimumFractionDigits: 0,
//     maximumFractionDigits: 0,
//   }).format(amount);
// }

// module.exports = router;



const express = require('express');
const router = express.Router();
// const mongoose = require('mongoose'); // Note: Not used explicitly here as we removed sessions
const { protect, authorize } = require('../middleware/auth');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const User = require('../models/user');
const Project = require('../models/Project');
const Investment = require('../models/Investment');
const Notification = require('../models/Notification');

// @desc    Get investor dashboard data
// @route   GET /api/investor/dashboard
// @access  Private/Investor
router.get('/dashboard', protect, authorize('investor'), async (req, res) => {
  try {
    console.log('Investor dashboard accessed by:', req.user ? req.user.email : 'Unknown');
    
    // Get user data
    const userData = {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      createdAt: req.user.createdAt
    };
    
    // Get user wallet
    let wallet = await Wallet.findOne({ userId: req.user.id });
    if (!wallet) {
      wallet = new Wallet({
        userId: req.user.id,
        balance: 0
      });
      await wallet.save();
    }
    
    // Get user investments
    const investments = await Investment.find({ investorId: req.user.id })
      .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
      .sort({ createdAt: -1 });
    
    // Calculate investment metrics
    const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
    const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
    const netProfit = totalReturns - totalInvested;
    const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
    const activeInvestments = investments.filter(inv => inv.status === 'active').length;
    const profitableInvestments = investments.filter(inv => inv.actualReturn > inv.amount).length;
    const lossInvestments = investments.filter(inv => inv.actualReturn < inv.amount).length;
    const successRate = investments.length > 0 ? (profitableInvestments / investments.length) * 100 : 0;
    
    // Get recent transactions
    const recentTransactions = await Transaction.find({
      $or: [
        { fromUserId: req.user.id },
        { toUserId: req.user.id }
      ]
    })
    .sort({ createdAt: -1 })
    .limit(10);
    
    // Get recommended projects (approved projects not invested in)
    const investedProjectIds = investments.map(inv => inv.projectId._id);
    const recommendedProjects = await Project.find({
      status: { $in: ['approved', 'active'] },
      _id: { $nin: investedProjectIds }
    })
    .populate('creatorId', 'name email')
    .sort({ createdAt: -1 })
    .limit(5);
    
    // Get portfolio data with enhanced details
    const portfolio = await Promise.all(investments.map(async (investment) => {
      const project = investment.projectId;
      
      // Calculate performance metrics
      const actualReturn = investment.actualReturn || 0;
      const netReturn = actualReturn - investment.amount;
      const returnPercentage = investment.amount > 0 ? (netReturn / investment.amount) * 100 : 0;
      
      // Get project milestones
      const milestones = await Project.findById(project._id).select('milestones');
      
      // Get risk assessment (simplified for demo)
      const riskLevel = project.category === 'Technology' ? 'medium' : 
                       project.category === 'Healthcare' ? 'low' : 'high';
      
      return {
        id: investment._id,
        project: {
          id: project._id,
          title: project.title,
          status: project.status,
          category: project.category,
          fundingGoal: project.fundingGoal,
          currentFunding: project.currentFunding,
          creatorId: project.creatorId
        },
        investment: {
          id: investment._id,
          amount: investment.amount,
          expectedReturn: investment.expectedReturn,
          actualReturn: actualReturn,
          status: investment.status,
          createdAt: investment.createdAt
        },
        performance: {
          netReturn: netReturn,
          returnPercentage: returnPercentage
        },
        riskAssessment: {
          riskLevel: riskLevel
        }
      };
    }));
    
    // Get diversification data
    const diversification = {
      byCategory: {},
      byRisk: {
        low: 0,
        medium: 0,
        high: 0
      }
    };
    
    // Calculate diversification by category and risk
    portfolio.forEach(item => {
      const category = item.project.category;
      const risk = item.riskAssessment.riskLevel;
      
      // By category
      if (!diversification.byCategory[category]) {
        diversification.byCategory[category] = {
          count: 0,
          totalInvested: 0
        };
      }
      diversification.byCategory[category].count += 1;
      diversification.byCategory[category].totalInvested += item.investment.amount;
      
      // By risk
      diversification.byRisk[risk] += item.investment.amount;
    });
    
    // Get market insights (mock data for demo)
    const marketInsights = {
      trendingCategories: ['Technology', 'Healthcare', 'Environment'],
      averageROI: 15.5,
      successRate: 68.2,
      recommendedInvestment: 5000
    };
    
    // Get alerts
    const alerts = {
      projectsNeedingAttention: 0,
      lowSuccessRate: successRate < 50
    };
    
    const dashboardData = {
      userData,
      metrics: {
        totalInvested,
        totalReturns,
        netProfit,
        averageROI,
        activeInvestments,
        profitableInvestments,
        lossInvestments,
        successRate
      },
      portfolio,
      recommendedProjects,
      recentTransactions,
      diversification,
      marketInsights,
      alerts,
      walletBalance: wallet.balance
    };
    
    res.json({
      success: true,
      data: dashboardData
    });
    
  } catch (error) {
    console.error('Investor dashboard error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Fund investor wallet (demo - no real payment)
// @route   POST /api/investor/wallet/fund
// @access  Private/Investor
router.post('/wallet/fund', protect, authorize('investor'), async (req, res) => {
  try {
    const { amount } = req.body;
    
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid amount'
      });
    }
    
    // Find or create wallet
    let wallet = await Wallet.findOne({ userId: req.user.id });
    
    if (!wallet) {
      wallet = new Wallet({
        userId: req.user.id,
        balance: 0
      });
    }
    
    // Update wallet balance
    wallet.balance += parseFloat(amount);
    wallet.updatedAt = Date.now();
    await wallet.save();
    
    // Create transaction record with correct type
    const transaction = new Transaction({
      type: 'wallet_funding', // Fixed: was 'deposit'
      amount: parseFloat(amount),
      fromUserId: null, // System deposit
      toUserId: req.user.id,
      status: 'completed',
      description: `Wallet funding - Demo transaction`,
      paymentMethod: 'wallet',
      processedAt: Date.now()
    });
    
    await transaction.save();
    
    res.json({
      success: true,
      message: 'Wallet funded successfully',
      data: {
        balance: wallet.balance,
        transactionId: transaction._id
      }
    });
    
  } catch (error) {
    console.error('Fund wallet error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @desc    Get investor wallet balance
// @route   GET /api/investor/wallet/balance
// @access  Private/Investor
router.get('/wallet/balance', protect, authorize('investor'), async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ userId: req.user.id });
    
    if (!wallet) {
      // Create wallet if it doesn't exist
      wallet = new Wallet({
        userId: req.user.id,
        balance: 0
      });
      await wallet.save();
    }
    
    res.json({
      success: true,
      data: {
        balance: wallet.balance,
        currency: wallet.currency || 'USD'
      }
    });
    
  } catch (error) {
    console.error('Get wallet balance error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    GET /api/investor/transactions
// @desc    Get investor's transactions
// @access  Private/Investor
router.get('/transactions', protect, authorize('investor'), async (req, res) => {
  try {
    const transactions = await Transaction.find({
      $or: [
        { fromUserId: req.user.id },
        { toUserId: req.user.id }
      ]
    })
    .populate('projectId', 'title')
    .populate('fromUserId', 'name email')
    .populate('toUserId', 'name email')
    .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: transactions
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Invest in a project (FIXED: Removed Sessions to solve Replica Set Error)
// @route   POST /api/investor/invest
// @access  Private/Investor
router.post('/invest', protect, authorize('investor'), async (req, res) => {
  try {
    const { projectId, amount, investmentType, expectedReturn } = req.body;
    
    if (!projectId || !amount || isNaN(amount) || parseFloat(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid investment amount.'
      });
    }
    
    // Check if project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // Check if project is active or approved
    if (project.status !== 'active' && project.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Project is not open for investment'
      });
    }
    
    // Check for existing investment (Optional but recommended)
    const existingInvestment = await Investment.findOne({
      investorId: req.user.id,
      projectId: projectId,
      status: 'completed'
    });
    
    if (existingInvestment) {
      return res.status(400).json({
        success: false,
        message: 'You have already invested in this project.'
      });
    }
    
    // Get user wallet
    let wallet = await Wallet.findOne({ userId: req.user.id });
    
    if (!wallet || wallet.balance < parseFloat(amount)) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient wallet balance'
      });
    }
    
    // Get admin user
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      return res.status(500).json({
        success: false,
        message: 'Admin not found'
      });
    }
    
    // Get or create admin wallet
    let adminWallet = await Wallet.findOne({ userId: admin._id });
    if (!adminWallet) {
      adminWallet = new Wallet({
        userId: admin._id,
        balance: 0
      });
      await adminWallet.save();
    }
    
    // --- SIMPLE AWAIT LOGIC (NO SESSIONS) ---
    // This fixes the "replica set" error on local MongoDB
    
    // A. Create investment with completed status
    const investment = new Investment({
      projectId,
      investorId: req.user.id,
      amount: parseFloat(amount),
      investmentType: investmentType || 'equity',
      expectedReturn: expectedReturn || 20,
      status: 'completed'
    });
    
    const savedInvestment = await investment.save();
    
    // B. Deduct amount from investor wallet
    wallet.balance -= parseFloat(amount);
    wallet.updatedAt = Date.now();
    await wallet.save();
    
    // C. Add to admin wallet (Holding)
    adminWallet.balance += parseFloat(amount);
    adminWallet.updatedAt = Date.now();
    await adminWallet.save();
    
    // D. Create transaction record
    const transaction = new Transaction({
      type: 'investment',
      amount: parseFloat(amount),
      fromUserId: req.user.id,
      toUserId: admin._id,
      projectId: projectId,
      investmentId: investment._id,
      status: 'completed',
      description: `Investment in project: ${project.title} (pending admin approval)`,
      paymentMethod: 'wallet',
      processedAt: Date.now()
    });
    
    await transaction.save();
    
    // E. Update project funding
    project.currentFunding += parseFloat(amount);
    project.backersCount = (project.backersCount || 0) + 1;
    
    if (project.currentFunding >= project.fundingGoal) {
      project.status = 'active';
    }
    await project.save();
    
    // F. Create notification for creator
    await Notification.create({
      userId: project.creatorId,
      type: 'investment_received',
      title: 'New Investment',
      message: `Your project "${project.title}" received a new investment of ${parseFloat(amount)}.`,
      data: { 
        projectId: project._id, 
        investmentId: investment._id,
        amount: parseFloat(amount)
      }
    });
    
    // G. Success Response
    res.json({
      success: true,
      message: 'Investment successful! Funds have been transferred to admin.',
      data: {
        investmentId: investment._id,
        remainingBalance: wallet.balance
      }
    });
    
  } catch (error) {
    console.error('Investment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @desc    Get investor's investments
// @route   GET /api/investor/investments
// @access  Private/Investor
router.get('/investments', protect, authorize('investor'), async (req, res) => {
  try {
    const investments = await Investment.find({ investorId: req.user.id })
      .populate('projectId', 'title status category fundingGoal currentFunding creatorId')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: investments
    });
  } catch (error) {
    console.error('Get investments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Get investor analytics
// @route   GET /api/investor/analytics
// @access  Private/Investor
router.get('/analytics', protect, authorize('investor'), async (req, res) => {
  try {
    // Get user investments
    const investments = await Investment.find({ investorId: req.user.id })
      .populate('projectId', 'title status category fundingGoal currentFunding creatorId');
    
    // Calculate analytics data
    const totalInvested = investments.reduce((sum, investment) => sum + investment.amount, 0);
    const totalReturns = investments.reduce((sum, investment) => sum + investment.actualReturn, 0);
    const netProfit = totalReturns - totalInvested;
    const averageROI = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    
    // Group by category
    const byCategory = {};
    investments.forEach(investment => {
      const category = investment.projectId.category;
      if (!byCategory[category]) {
        byCategory[category] = {
          count: 0,
          totalInvested: 0,
          totalReturns: 0
        };
      }
      byCategory[category].count += 1;
      byCategory[category].totalInvested += investment.amount;
      byCategory[category].totalReturns += investment.actualReturn;
    });
    
    // Calculate ROI by category
    Object.keys(byCategory).forEach(category => {
      const data = byCategory[category];
      data.roi = data.totalInvested > 0 ? 
        ((data.totalReturns - data.totalInvested) / data.totalInvested) * 100 : 0;
    });
    
    // Monthly investment trends (mock data for demo)
    const monthlyTrends = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      
      monthlyTrends.push({
        month: monthKey,
        amount: Math.floor(Math.random() * 10000) + 1000 // Mock data
      });
    }
    
    res.json({
      success: true,
      data: {
        totalInvested,
        totalReturns,
        netProfit,
        averageROI,
        byCategory,
        monthlyTrends
      }
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Get approved projects for investment
// @route   GET /api/investor/approved-projects
// @access  Private/Investor
router.get('/approved-projects', protect, authorize('investor'), async (req, res) => {
  try {
    const { page = 1, limit = 10, category, search } = req.query;
    
    const query = { status: { $in: ['approved', 'active'] } };
    
    // Filter by category
    if (category) {
      query.category = category;
    }
    
    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    
    const projects = await Project.find(query)
      .populate('creatorId', 'name email profile')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Project.countDocuments(query);
    
    // Add funding progress to each project
    const enhancedProjects = projects.map(project => ({
      ...project.toObject(),
      fundingProgress: project.fundingGoal > 0 ? 
        Math.round((project.currentFunding / project.fundingGoal) * 100) : 0,
      daysLeft: project.duration?.endDate ? 
        Math.ceil((new Date(project.duration.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0
    }));
    
    res.json({
      success: true,
      data: {
        projects: enhancedProjects,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
    
  } catch (error) {
    console.error('Get approved projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Helper function to format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

module.exports = router;