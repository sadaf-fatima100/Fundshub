// const express = require('express');
// const router = express.Router();
// const PlatformFee = require('../models/PlatformFee');
// const Transaction = require('../models/Transaction');
// const Project = require('../models/Project');
// const Investment = require('../models/Investment');
// const User = require('../models/user');
// const { protect, authorize } = require('../middleware/auth');

// // Fee calculation service
// class FeeCalculator {
//   /**
//    * Calculate platform fee for a transaction
//    * @param {String} feeType - Type of fee
//    * @param {Number} amount - Transaction amount
//    * @returns {Object} Fee calculation details
//    */
//   static async calculateFee(feeType, amount) {
//     try {
//       const fee = await PlatformFee.findOne({ 
//         type: feeType, 
//         isActive: true,
//         effectiveFrom: { $lte: new Date() },
//         $or: [
//           { effectiveTo: { $gte: new Date() } },
//           { effectiveTo: { $exists: false } }
//         ]
//       });

//       if (!fee) {
//         // Default fees if no specific fee structure found
//         const defaultFees = {
//           project_success: { percentage: 5, fixedAmount: 0 },
//           transaction: { percentage: 2, fixedAmount: 0 },
//           withdrawal: { percentage: 1, fixedAmount: 5 },
//           monthly: { percentage: 0, fixedAmount: 0 }
//         };
        
//         const defaultFee = defaultFees[feeType] || { percentage: 0, fixedAmount: 0 };
//         const feeAmount = (amount * defaultFee.percentage / 100) + defaultFee.fixedAmount;
        
//         return {
//           feeType,
//           amount,
//           feeAmount,
//           percentage: defaultFee.percentage,
//           fixedAmount: defaultFee.fixedAmount,
//           totalAmount: amount + feeAmount,
//           isDefault: true
//         };
//       }

//       const feeAmount = (amount * fee.percentage / 100) + fee.fixedAmount;
      
//       return {
//         feeType,
//         amount,
//         feeAmount,
//         percentage: fee.percentage,
//         fixedAmount: fee.fixedAmount,
//         totalAmount: amount + feeAmount,
//         feeId: fee._id,
//         isDefault: false
//       };
//     } catch (error) {
//       console.error('Fee calculation error:', error);
//       throw new Error('Failed to calculate fee');
//     }
//   }

//   /**
//    * Calculate project success fee
//    * @param {Number} fundingAmount - Total funding amount
//    * @returns {Object} Fee calculation
//    */
//   static async calculateProjectSuccessFee(fundingAmount) {
//     return this.calculateFee('project_success', fundingAmount);
//   }

//   /**
//    * Calculate transaction processing fee
//    * @param {Number} transactionAmount - Transaction amount
//    * @returns {Object} Fee calculation
//    */
//   static async calculateTransactionFee(transactionAmount) {
//     return this.calculateFee('transaction', transactionAmount);
//   }

//   /**
//    * Calculate withdrawal fee
//    * @param {Number} withdrawalAmount - Withdrawal amount
//    * @returns {Object} Fee calculation
//    */
//   static async calculateWithdrawalFee(withdrawalAmount) {
//     return this.calculateFee('withdrawal', withdrawalAmount);
//   }

//   /**
//    * Get platform revenue for a period
//    * @param {Date} startDate - Start date
//    * @param {Date} endDate - End date
//    * @returns {Object} Revenue breakdown
//    */
//   static async getPlatformRevenue(startDate, endDate) {
//     try {
//       const transactions = await Transaction.find({
//         createdAt: { $gte: startDate, $lte: endDate },
//         status: 'completed'
//       });

//       const revenue = {
//         total: 0,
//         byType: {},
//         byMonth: {},
//         transactions: transactions.length
//       };

//       transactions.forEach(transaction => {
//         const feeAmount = transaction.feeAmount || 0;
//         revenue.total += feeAmount;

//         // By type
//         const type = transaction.type;
//         revenue.byType[type] = (revenue.byType[type] || 0) + feeAmount;

//         // By month
//         const month = transaction.createdAt.toISOString().substring(0, 7);
//         revenue.byMonth[month] = (revenue.byMonth[month] || 0) + feeAmount;
//       });

//       return revenue;
//     } catch (error) {
//       console.error('Revenue calculation error:', error);
//       throw new Error('Failed to calculate revenue');
//     }
//   }
// }

// // @desc    Get all platform fees
// // @route   GET /api/fees
// // @access  Private (Admin only)
// router.get('/', protect, authorize('admin'), async (req, res) => {
//   try {
//     const fees = await PlatformFee.find().sort({ createdAt: -1 });
    
//     // Group fees by type
//     const feesByType = {};
//     fees.forEach(fee => {
//       if (!feesByType[fee.type]) {
//         feesByType[fee.type] = [];
//       }
//       feesByType[fee.type].push(fee);
//     });

//     res.json({
//       success: true,
//       fees,
//       feesByType,
//       summary: {
//         totalFeeStructures: fees.length,
//         activeFees: fees.filter(f => f.isActive).length,
//         feeTypes: Object.keys(feesByType)
//       }
//     });

//   } catch (error) {
//     console.error('Get fees error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Create new platform fee
// // @route   POST /api/fees
// // @access  Private (Admin only)
// router.post('/', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { type, percentage, fixedAmount, description, effectiveFrom, effectiveTo } = req.body;
    
//     // Validate input
//     if (!type || percentage === undefined || fixedAmount === undefined) {
//       return res.status(400).json({ 
//         message: 'Missing required fields' 
//       });
//     }

//     if (percentage < 0 || fixedAmount < 0) {
//       return res.status(400).json({ 
//         message: 'Fee values cannot be negative' 
//       });
//     }

//     // Check for overlapping fees
//     const overlappingFees = await PlatformFee.find({
//       type,
//       isActive: true,
//       $or: [
//         {
//           effectiveFrom: { $lte: new Date(effectiveTo || new Date()) },
//           effectiveTo: { $gte: new Date(effectiveFrom) }
//         },
//         {
//           effectiveFrom: { $lte: new Date(effectiveFrom) },
//           effectiveTo: { $gte: new Date(effectiveFrom) }
//         }
//       ]
//     });

//     if (overlappingFees.length > 0) {
//       return res.status(400).json({ 
//         message: 'Fee structure overlaps with existing active fees',
//         overlappingFees
//       });
//     }

//     const platformFee = new PlatformFee({
//       type,
//       percentage,
//       fixedAmount,
//       description,
//       effectiveFrom: new Date(effectiveFrom),
//       effectiveTo: effectiveTo ? new Date(effectiveTo) : undefined,
//       isActive: true,
//       createdBy: req.user.id
//     });

//     await platformFee.save();

//     res.status(201).json({
//       success: true,
//       message: 'Platform fee created successfully',
//       fee: platformFee
//     });

//   } catch (error) {
//     console.error('Create fee error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Update platform fee
// // @route   PUT /api/fees/:feeId
// // @access  Private (Admin only)
// router.put('/:feeId', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { feeId } = req.params;
//     const { percentage, fixedAmount, description, isActive, effectiveTo } = req.body;

//     const fee = await PlatformFee.findById(feeId);
//     if (!fee) {
//       return res.status(404).json({ 
//         message: 'Fee not found' 
//       });
//     }

//     // Update fee fields
//     if (percentage !== undefined) fee.percentage = percentage;
//     if (fixedAmount !== undefined) fee.fixedAmount = fixedAmount;
//     if (description !== undefined) fee.description = description;
//     if (isActive !== undefined) fee.isActive = isActive;
//     if (effectiveTo !== undefined) fee.effectiveTo = new Date(effectiveTo);

//     await fee.save();

//     res.json({
//       success: true,
//       message: 'Platform fee updated successfully',
//       fee
//     });

//   } catch (error) {
//     console.error('Update fee error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Delete platform fee
// // @route   DELETE /api/fees/:feeId
// // @access  Private (Admin only)
// router.delete('/:feeId', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { feeId } = req.params;

//     const fee = await PlatformFee.findById(feeId);
//     if (!fee) {
//       return res.status(404).json({ 
//         message: 'Fee not found' 
//       });
//     }

//     // Instead of deleting, deactivate the fee
//     fee.isActive = false;
//     fee.effectiveTo = new Date();
//     await fee.save();

//     res.json({
//       success: true,
//       message: 'Platform fee deactivated successfully',
//       fee
//     });

//   } catch (error) {
//     console.error('Delete fee error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Calculate fee for a transaction
// // @route   POST /api/fees/calculate
// // @access  Private (Admin only)
// router.post('/calculate', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { feeType, amount } = req.body;

//     if (!feeType || !amount) {
//       return res.status(400).json({ 
//         message: 'Fee type and amount are required' 
//       });
//     }

//     if (amount <= 0) {
//       return res.status(400).json({ 
//         message: 'Amount must be positive' 
//       });
//     }

//     const calculation = await FeeCalculator.calculateFee(feeType, amount);

//     res.json({
//       success: true,
//       data: calculation
//     });

//   } catch (error) {
//     console.error('Fee calculation error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Get platform revenue analytics
// // @route   GET /api/fees/revenue
// // @access  Private (Admin only)
// router.get('/revenue', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { startDate, endDate, groupBy } = req.query;

//     const start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Last 30 days
//     const end = endDate ? new Date(endDate) : new Date();

//     const revenue = await FeeCalculator.getPlatformRevenue(start, end);

//     // Get additional analytics
//     const transactions = await Transaction.find({
//       createdAt: { $gte: start, $lte: end },
//       status: 'completed'
//     });

//     const analytics = {
//       totalTransactions: transactions.length,
//       averageTransactionValue: transactions.length > 0 ? 
//         transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length : 0,
//       averageFeePerTransaction: transactions.length > 0 ? 
//         revenue.total / transactions.length : 0,
//       feeRate: transactions.reduce((sum, t) => sum + t.amount, 0) > 0 ? 
//         (revenue.total / transactions.reduce((sum, t) => sum + t.amount, 0)) * 100 : 0
//     };

//     // Group by specified criteria
//     let groupedData = {};
//     if (groupBy === 'month') {
//       groupedData = revenue.byMonth;
//     } else if (groupBy === 'type') {
//       groupedData = revenue.byType;
//     }

//     res.json({
//       success: true,
//       revenue,
//       analytics,
//       groupedData,
//       period: {
//         startDate: start,
//         endDate: end
//       }
//     });

//   } catch (error) {
//     console.error('Revenue analytics error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Calculate fees for a project
// // @route   GET /api/fees/project-fees/:projectId
// // @access  Private (Admin only)
// router.get('/project-fees/:projectId', protect, authorize('admin'), async (req, res) => {
//   try {
//     const { projectId } = req.params;

//     const project = await Project.findById(projectId);
//     if (!project) {
//       return res.status(404).json({ 
//         message: 'Project not found' 
//       });
//     }

//     const investments = await Investment.find({ projectId, status: 'completed' });
//     const totalFunding = investments.reduce((sum, inv) => sum + inv.amount, 0);

//     // Calculate various fees
//     const successFee = await FeeCalculator.calculateProjectSuccessFee(totalFunding);
//     const transactionFees = await Promise.all(
//       investments.map(inv => FeeCalculator.calculateTransactionFee(inv.amount))
//     );

//     const totalTransactionFees = transactionFees.reduce((sum, fee) => sum + fee.feeAmount, 0);

//     const feeBreakdown = {
//       projectSuccessFee: successFee,
//       transactionFees: {
//         total: totalTransactionFees,
//         individual: transactionFees
//       },
//       totalPlatformFees: successFee.feeAmount + totalTransactionFees,
//       projectFunding: totalFunding,
//       netToCreator: totalFunding - successFee.feeAmount,
//       feePercentage: totalFunding > 0 ? 
//         ((successFee.feeAmount + totalTransactionFees) / totalFunding) * 100 : 0
//     };

//     res.json({
//       success: true,
//       data: feeBreakdown
//     });

//   } catch (error) {
//     console.error('Project fees calculation error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// // @desc    Get currently active fees
// // @route   GET /api/fees/active
// // @access  Public
// router.get('/active', async (req, res) => {
//   try {
//     const activeFees = await PlatformFee.find({
//       isActive: true,
//       effectiveFrom: { $lte: new Date() },
//       $or: [
//         { effectiveTo: { $gte: new Date() } },
//         { effectiveTo: { $exists: false } }
//       ]
//     });

//     res.json({
//       success: true,
//       fees: activeFees
//     });

//   } catch (error) {
//     console.error('Get active fees error:', error);
//     res.status(500).json({ 
//       message: 'Server error' 
//     });
//   }
// });

// module.exports = { router, FeeCalculator };





const express = require('express');
const router = express.Router();
const PlatformFee = require('../models/PlatformFee');
const Transaction = require('../models/Transaction');
const Project = require('../models/Project');
const Investment = require('../models/Investment');
const User = require('../models/user');
const { protect, authorize } = require('../middleware/auth');

// Fee calculation service
class FeeCalculator {
  /**
   * Calculate platform fee for a transaction
   * @param {String} feeType - Type of fee
   * @param {Number} amount - Transaction amount
   * @returns {Object} Fee calculation details
   */
  static async calculateFee(feeType, amount) {
    try {
      const fee = await PlatformFee.findOne({ 
        type: feeType, 
        isActive: true,
        effectiveFrom: { $lte: new Date() },
        $or: [
          { effectiveTo: { $gte: new Date() } },
          { effectiveTo: { $exists: false } }
        ]
      });
      
      if (!fee) {
        // Default fees if no specific fee structure found
        const defaultFees = {
          project_success: { percentage: 5, fixedAmount: 0 },
          transaction: { percentage: 2, fixedAmount: 0 },
          withdrawal: { percentage: 1, fixedAmount: 5 },
          monthly: { percentage: 0, fixedAmount: 0 }
        };
        
        const defaultFee = defaultFees[feeType] || { percentage: 0, fixedAmount: 0 };
        const feeAmount = (amount * defaultFee.percentage / 100) + defaultFee.fixedAmount;
        
        return {
          feeType,
          amount,
          feeAmount,
          percentage: defaultFee.percentage,
          fixedAmount: defaultFee.fixedAmount,
          totalAmount: amount + feeAmount,
          isDefault: true
        };
      }
      
      const feeAmount = (amount * fee.percentage / 100) + fee.fixedAmount;
      
      return {
        feeType,
        amount,
        feeAmount,
        percentage: fee.percentage,
        fixedAmount: fee.fixedAmount,
        totalAmount: amount + feeAmount,
        feeId: fee._id,
        isDefault: false
      };
    } catch (error) {
      console.error('Fee calculation error:', error);
      throw new Error('Failed to calculate fee');
    }
  }

  /**
   * Calculate project success fee
   * @param {Number} fundingAmount - Total funding amount
   * @returns {Object} Fee calculation
   */
  static async calculateProjectSuccessFee(fundingAmount) {
    return this.calculateFee('project_success', fundingAmount);
  }

  /**
   * Calculate transaction processing fee
   * @param {Number} transactionAmount - Transaction amount
   * @returns {Object} Fee calculation
   */
  static async calculateTransactionFee(transactionAmount) {
    return this.calculateFee('transaction', transactionAmount);
  }

  /**
   * Calculate withdrawal fee
   * @param {Number} withdrawalAmount - Withdrawal amount
   * @returns {Object} Fee calculation
   */
  static async calculateWithdrawalFee(withdrawalAmount) {
    return this.calculateFee('withdrawal', withdrawalAmount);
  }

  /**
   * Get platform revenue for a period
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Object} Revenue breakdown
   */
  static async getPlatformRevenue(startDate, endDate) {
    try {
      const transactions = await Transaction.find({
        createdAt: { $gte: startDate, $lte: endDate },
        status: 'completed'
      });
      
      const revenue = {
        total: 0,
        byType: {},
        byMonth: {},
        transactions: transactions.length
      };
      
      transactions.forEach(transaction => {
        const feeAmount = transaction.feeAmount || 0;
        revenue.total += feeAmount;
        
        // By type
        const type = transaction.type;
        revenue.byType[type] = (revenue.byType[type] || 0) + feeAmount;
        
        // By month
        const month = transaction.createdAt.toISOString().substring(0, 7);
        revenue.byMonth[month] = (revenue.byMonth[month] || 0) + feeAmount;
      });
      
      return revenue;
    } catch (error) {
      console.error('Revenue calculation error:', error);
      throw new Error('Failed to calculate revenue');
    }
  }
}

// @desc    Get all platform fees
// @route   GET /api/fees
// @access  Private (Admin only)
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const fees = await PlatformFee.find().sort({ createdAt: -1 });
    
    // Group fees by type
    const feesByType = {};
    fees.forEach(fee => {
      if (!feesByType[fee.type]) {
        feesByType[fee.type] = [];
      }
      feesByType[fee.type].push(fee);
    });
    
    res.json({
      success: true,
      data: {
        fees,
        feesByType,
        summary: {
          totalFeeStructures: fees.length,
          activeFees: fees.filter(f => f.isActive).length,
          feeTypes: Object.keys(feesByType)
        }
      }
    });
  } catch (error) {
    console.error('Get fees error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Create new platform fee
// @route   POST /api/fees
// @access  Private (Admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { type, percentage, fixedAmount, description, effectiveFrom, effectiveTo } = req.body;
    
    // Validate input
    if (!type || percentage === undefined || fixedAmount === undefined) {
      return res.status(400).json({ 
        success: false,
        message: 'Missing required fields' 
      });
    }
    
    if (percentage < 0 || fixedAmount < 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Fee values cannot be negative' 
      });
    }
    
    // Check for overlapping fees
    const overlappingFees = await PlatformFee.find({
      type,
      isActive: true,
      $or: [
        {
          effectiveFrom: { $lte: new Date(effectiveTo || new Date()) },
          effectiveTo: { $gte: new Date(effectiveFrom) }
        },
        {
          effectiveFrom: { $lte: new Date(effectiveFrom) },
          effectiveTo: { $gte: new Date(effectiveFrom) }
        }
      ]
    });
    
    if (overlappingFees.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Fee structure overlaps with existing active fees',
        overlappingFees
      });
    }
    
    const platformFee = new PlatformFee({
      type,
      percentage,
      fixedAmount,
      description,
      effectiveFrom: new Date(effectiveFrom),
      effectiveTo: effectiveTo ? new Date(effectiveTo) : undefined,
      isActive: true,
      createdBy: req.user._id
    });
    
    await platformFee.save();
    
    res.status(201).json({
      success: true,
      message: 'Platform fee created successfully',
      data: {
        fee: platformFee
      }
    });
  } catch (error) {
    console.error('Create fee error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Update platform fee
// @route   PUT /api/fees/:feeId
// @access  Private (Admin only)
router.put('/:feeId', protect, authorize('admin'), async (req, res) => {
  try {
    const { feeId } = req.params;
    const { percentage, fixedAmount, description, isActive, effectiveTo } = req.body;
    
    const fee = await PlatformFee.findById(feeId);
    if (!fee) {
      return res.status(404).json({ 
        success: false,
        message: 'Fee not found' 
      });
    }
    
    // Update fee fields
    if (percentage !== undefined) fee.percentage = percentage;
    if (fixedAmount !== undefined) fee.fixedAmount = fixedAmount;
    if (description !== undefined) fee.description = description;
    if (isActive !== undefined) fee.isActive = isActive;
    if (effectiveTo !== undefined) fee.effectiveTo = new Date(effectiveTo);
    
    await fee.save();
    
    res.json({
      success: true,
      message: 'Platform fee updated successfully',
      data: {
        fee
      }
    });
  } catch (error) {
    console.error('Update fee error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Delete platform fee
// @route   DELETE /api/fees/:feeId
// @access  Private (Admin only)
router.delete('/:feeId', protect, authorize('admin'), async (req, res) => {
  try {
    const { feeId } = req.params;
    
    const fee = await PlatformFee.findById(feeId);
    if (!fee) {
      return res.status(404).json({ 
        success: false,
        message: 'Fee not found' 
      });
    }
    
    // Instead of deleting, deactivate the fee
    fee.isActive = false;
    fee.effectiveTo = new Date();
    await fee.save();
    
    res.json({
      success: true,
      message: 'Platform fee deactivated successfully',
      data: {
        fee
      }
    });
  } catch (error) {
    console.error('Delete fee error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Calculate fee for a transaction
// @route   POST /api/fees/calculate
// @access  Private (Admin only)
router.post('/calculate', protect, authorize('admin'), async (req, res) => {
  try {
    const { feeType, amount } = req.body;
    
    if (!feeType || !amount) {
      return res.status(400).json({ 
        success: false,
        message: 'Fee type and amount are required' 
      });
    }
    
    if (amount <= 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Amount must be positive' 
      });
    }
    
    const calculation = await FeeCalculator.calculateFee(feeType, amount);
    
    res.json({
      success: true,
      data: calculation
    });
  } catch (error) {
    console.error('Fee calculation error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Get platform revenue analytics
// @route   GET /api/fees/revenue
// @access  Private (Admin only)
router.get('/revenue', protect, authorize('admin'), async (req, res) => {
  try {
    const { startDate, endDate, groupBy } = req.query;
    const start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Last 30 days
    const end = endDate ? new Date(endDate) : new Date();
    
    const revenue = await FeeCalculator.getPlatformRevenue(start, end);
    
    // Get additional analytics
    const transactions = await Transaction.find({
      createdAt: { $gte: start, $lte: end },
      status: 'completed'
    });
    
    const analytics = {
      totalTransactions: transactions.length,
      averageTransactionValue: transactions.length > 0 ? 
        transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length : 0,
      averageFeePerTransaction: transactions.length > 0 ? 
        revenue.total / transactions.length : 0,
      feeRate: transactions.reduce((sum, t) => sum + t.amount, 0) > 0 ? 
        (revenue.total / transactions.reduce((sum, t) => sum + t.amount, 0)) * 100 : 0
    };
    
    // Group by specified criteria
    let groupedData = {};
    if (groupBy === 'month') {
      groupedData = revenue.byMonth;
    } else if (groupBy === 'type') {
      groupedData = revenue.byType;
    }
    
    res.json({
      success: true,
      data: {
        revenue,
        analytics,
        groupedData,
        period: {
          startDate: start,
          endDate: end
        }
      }
    });
  } catch (error) {
    console.error('Revenue analytics error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Calculate fees for a project
// @route   GET /api/fees/project-fees/:projectId
// @access  Private (Admin only)
router.get('/project-fees/:projectId', protect, authorize('admin'), async (req, res) => {
  try {
    const { projectId } = req.params;
    
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ 
        success: false,
        message: 'Project not found' 
      });
    }
    
    const investments = await Investment.find({ project: projectId, status: 'completed' });
    const totalFunding = investments.reduce((sum, inv) => sum + inv.amount, 0);
    
    // Calculate various fees
    const successFee = await FeeCalculator.calculateProjectSuccessFee(totalFunding);
    const transactionFees = await Promise.all(
      investments.map(inv => FeeCalculator.calculateTransactionFee(inv.amount))
    );
    const totalTransactionFees = transactionFees.reduce((sum, fee) => sum + fee.feeAmount, 0);
    
    const feeBreakdown = {
      projectSuccessFee: successFee,
      transactionFees: {
        total: totalTransactionFees,
        individual: transactionFees
      },
      totalPlatformFees: successFee.feeAmount + totalTransactionFees,
      projectFunding: totalFunding,
      netToCreator: totalFunding - successFee.feeAmount,
      feePercentage: totalFunding > 0 ? 
        ((successFee.feeAmount + totalTransactionFees) / totalFunding) * 100 : 0
    };
    
    res.json({
      success: true,
      data: feeBreakdown
    });
  } catch (error) {
    console.error('Project fees calculation error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @desc    Get currently active fees
// @route   GET /api/fees/active
// @access  Public
router.get('/active', async (req, res) => {
  try {
    const activeFees = await PlatformFee.find({
      isActive: true,
      effectiveFrom: { $lte: new Date() },
      $or: [
        { effectiveTo: { $gte: new Date() } },
        { effectiveTo: { $exists: false } }
      ]
    });
    
    res.json({
      success: true,
      data: {
        fees: activeFees
      }
    });
  } catch (error) {
    console.error('Get active fees error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// module.exports = { router, FeeCalculator };
module.exports = router;