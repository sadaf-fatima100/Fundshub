// // Profit/Loss Calculation Algorithms for ProjectFundsHub

// class ProfitLossCalculator {
//     /**
//      * Calculate profit distribution for a project
//      * @param {Object} project - Project document
//      * @param {Number} totalProfit - Total profit to distribute
//      * @param {Array} investments - Array of investments in the project
//      * @returns {Object} Profit distribution details
//      */
//     static calculateProfitDistribution(project, totalProfit, investments) {
//       if (!project || !investments || investments.length === 0) {
//         throw new Error('Invalid project or investments data');
//       }
  
//       const creatorProfitShare = project.profitSharing.creatorPercentage / 100;
//       const investorProfitShare = 1 - creatorProfitShare;
//       const platformFeeRate = 0.05; // 5% platform fee
      
//       const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
//       const platformFee = totalProfit * platformFeeRate;
//       const distributableProfit = totalProfit - platformFee;
      
//       const distributions = [];
      
//       // Creator's share (doesn't get initial investment back, only profit share)
//       const creatorShare = distributableProfit * creatorProfitShare;
//       distributions.push({
//         userId: project.creatorId,
//         userRole: 'creator',
//         investmentAmount: 0,
//         profitShare: creatorProfitShare,
//         amountReceived: creatorShare,
//         status: 'pending',
//         breakdown: {
//           initialInvestment: 0,
//           profitShare: creatorShare,
//           totalReceived: creatorShare
//         }
//       });
      
//       // Investors' shares (get initial investment back + profit share)
//       investments.forEach(investment => {
//         const investmentRatio = investment.amount / totalInvestment;
//         const investorProfitShare = distributableProfit * investorProfitShare * investmentRatio;
//         const totalReceived = investment.amount + investorProfitShare; // Initial investment + profit
        
//         distributions.push({
//           userId: investment.investorId,
//           userRole: 'investor',
//           investmentAmount: investment.amount,
//           profitShare: investorProfitShare / investment.amount, // ROI percentage
//           amountReceived: totalReceived,
//           status: 'pending',
//           breakdown: {
//             initialInvestment: investment.amount,
//             profitShare: investorProfitShare,
//             totalReceived: totalReceived,
//             roi: ((investorProfitShare) / investment.amount) * 100
//           }
//         });
//       });
      
//       return {
//         totalProfit,
//         totalInvestment,
//         platformFee,
//         distributableProfit,
//         creatorProfitShare,
//         investorProfitShare,
//         distributions,
//         summary: {
//           totalDistributed: distributions.reduce((sum, d) => sum + d.amountReceived, 0),
//           creatorAmount: creatorShare,
//           investorsTotal: distributableProfit * investorProfitShare,
//           averageInvestorROI: investments.length > 0 ? 
//             (distributableProfit * investorProfitShare) / totalInvestment * 100 : 0
//         }
//       };
//     }
  
//     /**
//      * Calculate loss distribution for a failed project
//      * @param {Object} project - Project document
//      * @param {Number} remainingFunds - Remaining funds to distribute
//      * @param {Array} investments - Array of investments in the project
//      * @returns {Object} Loss distribution details
//      */
//     static calculateLossDistribution(project, remainingFunds, investments) {
//       if (!project || !investments || investments.length === 0) {
//         throw new Error('Invalid project or investments data');
//       }
  
//       const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
      
//       // If no remaining funds, everyone loses everything
//       if (remainingFunds <= 0) {
//         return {
//           totalLoss: totalInvestment,
//           remainingFunds: 0,
//           recoveryRate: 0,
//           distributions: investments.map(investment => ({
//             userId: investment.investorId,
//             userRole: 'investor',
//             investmentAmount: investment.amount,
//             amountReceived: 0,
//             lossIncurred: investment.amount,
//             recoveryRate: 0,
//             status: 'lost'
//           })),
//           summary: {
//             totalLoss,
//             remainingFunds: 0,
//             totalRecovered: 0,
//             averageRecoveryRate: 0
//           }
//         };
//       }
      
//       // Calculate proportional recovery
//       const recoveryRate = remainingFunds / totalInvestment;
//       const distributions = [];
      
//       investments.forEach(investment => {
//         const recoveredAmount = investment.amount * recoveryRate;
//         const lossIncurred = investment.amount - recoveredAmount;
        
//         distributions.push({
//           userId: investment.investorId,
//           userRole: 'investor',
//           investmentAmount: investment.amount,
//           amountReceived: recoveredAmount,
//           lossIncurred,
//           recoveryRate,
//           status: 'recovered'
//         });
//       });
      
//       return {
//         totalLoss: totalInvestment - remainingFunds,
//         remainingFunds,
//         recoveryRate,
//         distributions,
//         summary: {
//           totalLoss: totalInvestment - remainingFunds,
//           remainingFunds,
//           totalRecovered: remainingFunds,
//           averageRecoveryRate: recoveryRate * 100
//         }
//       };
//     }
  
//     /**
//      * Calculate milestone-based fund release
//      * @param {Object} project - Project document
//      * @param {Object} milestone - Milestone to release funds for
//      * @param {Array} investments - Array of investments in the project
//      * @returns {Object} Milestone release calculation
//      */
//     static calculateMilestoneRelease(project, milestone, investments) {
//       if (!project || !milestone) {
//         throw new Error('Invalid project or milestone data');
//       }
  
//       const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
//       const milestonePercentage = milestone.amount / project.fundingGoal;
//       const milestoneAmount = totalInvestment * milestonePercentage;
      
//       // Calculate platform fee for milestone release (typically lower)
//       const milestoneFeeRate = 0.01; // 1% for milestone releases
//       const platformFee = milestoneAmount * milestoneFeeRate;
//       const releasableAmount = milestoneAmount - platformFee;
      
//       return {
//         milestoneAmount,
//         platformFee,
//         releasableAmount,
//         milestonePercentage,
//         feeRate: milestoneFeeRate,
//         totalInvestment,
//         remainingFunds: totalInvestment - milestoneAmount,
//         breakdown: {
//           totalToRelease: milestoneAmount,
//           platformFee: platformFee,
//           creatorReceives: releasableAmount,
//           remainingInEscrow: totalInvestment - milestoneAmount
//         }
//       };
//     }
  
//     /**
//      * Calculate project success probability
//      * @param {Object} project - Project document
//      * @param {Array} investments - Array of investments in the project
//      * @returns {Object} Success probability analysis
//      */
//     static calculateSuccessProbability(project, investments) {
//       if (!project) {
//         throw new Error('Invalid project data');
//       }
  
//       let successScore = 50; // Base score
      
//       // Funding progress factor
//       const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
//       if (fundingProgress >= 100) successScore += 20;
//       else if (fundingProgress >= 75) successScore += 15;
//       else if (fundingProgress >= 50) successScore += 10;
//       else if (fundingProgress >= 25) successScore += 5;
//       else successScore -= 10;
      
//       // Creator experience factor
//       // This would typically query creator's historical success rate
//       const creatorExperience = 0.7; // Assume 70% success rate
//       successScore += (creatorExperience - 0.5) * 20;
      
//       // Milestone completion factor
//       const milestones = project.milestones || [];
//       if (milestones.length > 0) {
//         const completedMilestones = milestones.filter(m => m.status === 'completed');
//         const completionRate = completedMilestones.length / milestones.length;
//         successScore += completionRate * 15;
//       }
      
//       // Time factor
//       if (project.duration.endDate) {
//         const timeRemaining = new Date(project.duration.endDate) - new Date();
//         const totalDuration = new Date(project.duration.endDate) - new Date(project.duration.startDate);
//         const timeProgress = 1 - (timeRemaining / totalDuration);
        
//         if (timeProgress > 0.75 && fundingProgress < 0.5) {
//           successScore -= 15; // Running out of time with low funding
//         }
//       }
      
//       // Risk assessment factor
//       const riskLevel = project.riskAssessment?.riskLevel || 'medium';
//       switch (riskLevel) {
//         case 'low': successScore += 10; break;
//         case 'medium': successScore += 0; break;
//         case 'high': successScore -= 15; break;
//       }
      
//       // Backer confidence factor
//       const uniqueBackers = new Set(investments.map(inv => inv.investorId.toString())).size;
//       const averageInvestment = investments.length > 0 ? 
//         investments.reduce((sum, inv) => sum + inv.amount, 0) / investments.length : 0;
      
//       if (uniqueBackers > 10) successScore += 5;
//       if (averageInvestment > 1000) successScore += 5;
      
//       // Normalize score to 0-100 range
//       successScore = Math.max(0, Math.min(100, successScore));
      
//       // Determine probability category
//       let probabilityCategory;
//       if (successScore >= 80) probabilityCategory = 'very_high';
//       else if (successScore >= 60) probabilityCategory = 'high';
//       else if (successScore >= 40) probabilityCategory = 'medium';
//       else if (successScore >= 20) probabilityCategory = 'low';
//       else probabilityCategory = 'very_low';
      
//       return {
//         successScore,
//         probabilityCategory,
//         probability: successScore / 100,
//         factors: {
//           fundingProgress,
//           creatorExperience,
//           milestoneCompletion: milestones.length > 0 ? 
//             milestones.filter(m => m.status === 'completed').length / milestones.length : 0,
//           riskLevel,
//           backerConfidence: {
//             uniqueBackers,
//             averageInvestment
//           }
//         },
//         recommendation: this.getSuccessRecommendation(successScore, probabilityCategory)
//       };
//     }
  
//     /**
//      * Get recommendation based on success probability
//      * @param {Number} score - Success score
//      * @param {String} category - Probability category
//      * @returns {Object} Recommendation
//      */
//     static getSuccessRecommendation(score, category) {
//       const recommendations = {
//         very_high: {
//           action: 'INVEST',
//           confidence: 'High',
//           reasoning: 'Project shows strong indicators of success with excellent funding progress and low risk factors.',
//           maxInvestment: 'High'
//         },
//         high: {
//           action: 'CONSIDER',
//           confidence: 'Good',
//           reasoning: 'Project has good potential with solid funding and manageable risk factors.',
//           maxInvestment: 'Medium-High'
//         },
//         medium: {
//           action: 'ANALYZE',
//           confidence: 'Moderate',
//           reasoning: 'Project shows mixed signals - requires careful analysis of risk factors.',
//           maxInvestment: 'Medium'
//         },
//         low: {
//           action: 'CAUTION',
//           confidence: 'Low',
//           reasoning: 'Project shows several risk factors - invest only with high risk tolerance.',
//           maxInvestment: 'Low'
//         },
//         very_low: {
//           action: 'AVOID',
//           confidence: 'Very Low',
//           reasoning: 'Project shows high risk of failure - not recommended for investment.',
//           maxInvestment: 'None'
//         }
//       };
      
//       return recommendations[category] || recommendations.medium;
//     }
  
//     /**
//      * Calculate ROI for an investment
//      * @param {Object} investment - Investment document
//      * @param {Number} currentValue - Current value of investment
//      * @returns {Object} ROI calculation
//      */
//     static calculateROI(investment, currentValue) {
//       if (!investment || typeof currentValue !== 'number') {
//         throw new Error('Invalid investment or current value');
//       }
  
//       const initialInvestment = investment.amount;
//       const profit = currentValue - initialInvestment;
//       const roi = (profit / initialInvestment) * 100;
      
//       let performance;
//       if (roi >= 50) performance = 'exceptional';
//       else if (roi >= 20) performance = 'excellent';
//       else if (roi >= 10) performance = 'good';
//       else if (roi >= 0) performance = 'moderate';
//       else performance = 'poor';
      
//       return {
//         initialInvestment,
//         currentValue,
//         profit,
//         roi,
//         performance,
//         annualizedROI: this.calculateAnnualizedROI(investment, currentValue),
//         riskAdjustedReturn: this.calculateRiskAdjustedReturn(investment, currentValue)
//       };
//     }
  
//     /**
//      * Calculate annualized ROI
//      * @param {Object} investment - Investment document
//      * @param {Number} currentValue - Current value of investment
//      * @returns {Number} Annualized ROI
//      */
//     static calculateAnnualizedROI(investment, currentValue) {
//       const initialInvestment = investment.amount;
//       const profit = currentValue - initialInvestment;
//       const holdingPeriod = (new Date() - new Date(investment.createdAt)) / (1000 * 60 * 60 * 24 * 365); // in years
      
//       if (holdingPeriod <= 0) return 0;
      
//       const annualizedROI = (Math.pow(currentValue / initialInvestment, 1 / holdingPeriod) - 1) * 100;
//       return annualizedROI;
//     }
  
//     /**
//      * Calculate risk-adjusted return
//      * @param {Object} investment - Investment document
//      * @param {Number} currentValue - Current value of investment
//      * @returns {Number} Risk-adjusted return
//      */
//     static calculateRiskAdjustedReturn(investment, currentValue) {
//       const roi = this.calculateROI(investment, currentValue).roi;
      
//       // Simple risk adjustment based on project risk level
//       // In a real system, this would be more sophisticated
//       const riskMultiplier = {
//         low: 1.2,
//         medium: 1.0,
//         high: 0.8
//       };
      
//       const riskLevel = investment.projectId?.riskAssessment?.riskLevel || 'medium';
//       const multiplier = riskMultiplier[riskLevel] || 1.0;
      
//       return roi * multiplier;
//     }
//   }
  
//   module.exports = ProfitLossCalculator;





// Profit/Loss Calculation Algorithms for ProjectFundsHub
class ProfitLossCalculator {
  /**
   * Calculate profit distribution for a project
   * @param {Object} project - Project document
   * @param {Number} totalProfit - Total profit to distribute
   * @param {Array} investments - Array of investments in the project
   * @returns {Object} Profit distribution details
   */
  static calculateProfitDistribution(project, totalProfit, investments) {
    if (!project || !investments || investments.length === 0) {
      throw new Error('Invalid project or investments data');
    }

    const creatorProfitShare = project.profitSharing.creatorPercentage / 100;
    const investorProfitShare = 1 - creatorProfitShare;
    const platformFeeRate = 0.05; // 5% platform fee
    
    const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
    const platformFee = totalProfit * platformFeeRate;
    const distributableProfit = totalProfit - platformFee;
    
    const distributions = [];
    
    // Creator's share (doesn't get initial investment back, only profit share)
    const creatorShare = distributableProfit * creatorProfitShare;
    distributions.push({
      user: project.creator,
      userRole: 'creator',
      investmentAmount: 0,
      profitShare: creatorProfitShare,
      amountReceived: creatorShare,
      status: 'pending',
      breakdown: {
        initialInvestment: 0,
        profitShare: creatorShare,
        totalReceived: creatorShare
      }
    });
    
    // Investors' shares (get initial investment back + profit share)
    investments.forEach(investment => {
      const investmentRatio = investment.amount / totalInvestment;
      const investorProfitShare = distributableProfit * investorProfitShare * investmentRatio;
      const totalReceived = investment.amount + investorProfitShare; // Initial investment + profit
      
      distributions.push({
        user: investment.investor,
        userRole: 'investor',
        investmentAmount: investment.amount,
        profitShare: investorProfitShare / investment.amount, // ROI percentage
        amountReceived: totalReceived,
        status: 'pending',
        breakdown: {
          initialInvestment: investment.amount,
          profitShare: investorProfitShare,
          totalReceived: totalReceived,
          roi: ((investorProfitShare) / investment.amount) * 100
        }
      });
    });
    
    return {
      totalProfit,
      totalInvestment,
      platformFee,
      distributableProfit,
      creatorProfitShare,
      investorProfitShare,
      distributions,
      summary: {
        totalDistributed: distributions.reduce((sum, d) => sum + d.amountReceived, 0),
        creatorAmount: creatorShare,
        investorsTotal: distributableProfit * investorProfitShare,
        averageInvestorROI: investments.length > 0 ? 
          (distributableProfit * investorProfitShare) / totalInvestment * 100 : 0
      }
    };
  }

  /**
   * Calculate loss distribution for a failed project
   * @param {Object} project - Project document
   * @param {Number} remainingFunds - Remaining funds to distribute
   * @param {Array} investments - Array of investments in the project
   * @returns {Object} Loss distribution details
   */
  static calculateLossDistribution(project, remainingFunds, investments) {
    if (!project || !investments || investments.length === 0) {
      throw new Error('Invalid project or investments data');
    }

    const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
    
    // If no remaining funds, everyone loses everything
    if (remainingFunds <= 0) {
      return {
        totalLoss: totalInvestment,
        remainingFunds: 0,
        recoveryRate: 0,
        distributions: investments.map(investment => ({
          user: investment.investor,
          userRole: 'investor',
          investmentAmount: investment.amount,
          amountReceived: 0,
          lossIncurred: investment.amount,
          recoveryRate: 0,
          status: 'lost'
        })),
        summary: {
          totalLoss,
          remainingFunds: 0,
          totalRecovered: 0,
          averageRecoveryRate: 0
        }
      };
    }
    
    // Calculate proportional recovery
    const recoveryRate = remainingFunds / totalInvestment;
    const distributions = [];
    
    investments.forEach(investment => {
      const recoveredAmount = investment.amount * recoveryRate;
      const lossIncurred = investment.amount - recoveredAmount;
      
      distributions.push({
        user: investment.investor,
        userRole: 'investor',
        investmentAmount: investment.amount,
        amountReceived: recoveredAmount,
        lossIncurred,
        recoveryRate,
        status: 'recovered'
      });
    });
    
    return {
      totalLoss: totalInvestment - remainingFunds,
      remainingFunds,
      recoveryRate,
      distributions,
      summary: {
        totalLoss: totalInvestment - remainingFunds,
        remainingFunds,
        totalRecovered: remainingFunds,
        averageRecoveryRate: recoveryRate * 100
      }
    };
  }

  /**
   * Calculate milestone-based fund release
   * @param {Object} project - Project document
   * @param {Object} milestone - Milestone to release funds for
   * @param {Array} investments - Array of investments in the project
   * @returns {Object} Milestone release calculation
   */
  static calculateMilestoneRelease(project, milestone, investments) {
    if (!project || !milestone) {
      throw new Error('Invalid project or milestone data');
    }

    const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
    const milestonePercentage = milestone.amount / project.fundingGoal;
    const milestoneAmount = totalInvestment * milestonePercentage;
    
    // Calculate platform fee for milestone release (typically lower)
    const milestoneFeeRate = 0.01; // 1% for milestone releases
    const platformFee = milestoneAmount * milestoneFeeRate;
    const releasableAmount = milestoneAmount - platformFee;
    
    return {
      milestoneAmount,
      platformFee,
      releasableAmount,
      milestonePercentage,
      feeRate: milestoneFeeRate,
      totalInvestment,
      remainingFunds: totalInvestment - milestoneAmount,
      breakdown: {
        totalToRelease: milestoneAmount,
        platformFee: platformFee,
        creatorReceives: releasableAmount,
        remainingInEscrow: totalInvestment - milestoneAmount
      }
    };
  }

  /**
   * Calculate project success probability
   * @param {Object} project - Project document
   * @param {Array} investments - Array of investments in the project
   * @returns {Object} Success probability analysis
   */
  static calculateSuccessProbability(project, investments) {
    if (!project) {
      throw new Error('Invalid project data');
    }

    let successScore = 50; // Base score
    
    // Funding progress factor
    const fundingProgress = project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0;
    if (fundingProgress >= 100) successScore += 20;
    else if (fundingProgress >= 75) successScore += 15;
    else if (fundingProgress >= 50) successScore += 10;
    else if (fundingProgress >= 25) successScore += 5;
    else successScore -= 10;
    
    // Creator experience factor
    // This would typically query creator's historical success rate
    const creatorExperience = 0.7; // Assume 70% success rate
    successScore += (creatorExperience - 0.5) * 20;
    
    // Milestone completion factor
    const milestones = project.milestones || [];
    if (milestones.length > 0) {
      const completedMilestones = milestones.filter(m => m.status === 'completed');
      const completionRate = completedMilestones.length / milestones.length;
      successScore += completionRate * 15;
    }
    
    // Time factor
    if (project.duration?.endDate) {
      const timeRemaining = new Date(project.duration.endDate) - new Date();
      const totalDuration = new Date(project.duration.endDate) - new Date(project.duration.startDate);
      const timeProgress = 1 - (timeRemaining / totalDuration);
      
      if (timeProgress > 0.75 && fundingProgress < 0.5) {
        successScore -= 15; // Running out of time with low funding
      }
    }
    
    // Risk assessment factor
    const riskLevel = project.riskAssessment?.riskLevel || 'medium';
    switch (riskLevel) {
      case 'low': successScore += 10; break;
      case 'medium': successScore += 0; break;
      case 'high': successScore -= 15; break;
    }
    
    // Backer confidence factor
    const uniqueBackers = new Set(investments.map(inv => inv.investor.toString())).size;
    const averageInvestment = investments.length > 0 ? 
      investments.reduce((sum, inv) => sum + inv.amount, 0) / investments.length : 0;
    
    if (uniqueBackers > 10) successScore += 5;
    if (averageInvestment > 1000) successScore += 5;
    
    // Normalize score to 0-100 range
    successScore = Math.max(0, Math.min(100, successScore));
    
    // Determine probability category
    let probabilityCategory;
    if (successScore >= 80) probabilityCategory = 'very_high';
    else if (successScore >= 60) probabilityCategory = 'high';
    else if (successScore >= 40) probabilityCategory = 'medium';
    else if (successScore >= 20) probabilityCategory = 'low';
    else probabilityCategory = 'very_low';
    
    return {
      successScore,
      probabilityCategory,
      probability: successScore / 100,
      factors: {
        fundingProgress,
        creatorExperience,
        milestoneCompletion: milestones.length > 0 ? 
          milestones.filter(m => m.status === 'completed').length / milestones.length : 0,
        riskLevel,
        backerConfidence: {
          uniqueBackers,
          averageInvestment
        }
      },
      recommendation: this.getSuccessRecommendation(successScore, probabilityCategory)
    };
  }

  /**
   * Get recommendation based on success probability
   * @param {Number} score - Success score
   * @param {String} category - Probability category
   * @returns {Object} Recommendation
   */
  static getSuccessRecommendation(score, category) {
    const recommendations = {
      very_high: {
        action: 'INVEST',
        confidence: 'High',
        reasoning: 'Project shows strong indicators of success with excellent funding progress and low risk factors.',
        maxInvestment: 'High'
      },
      high: {
        action: 'CONSIDER',
        confidence: 'Good',
        reasoning: 'Project has good potential with solid funding and manageable risk factors.',
        maxInvestment: 'Medium-High'
      },
      medium: {
        action: 'ANALYZE',
        confidence: 'Moderate',
        reasoning: 'Project shows mixed signals - requires careful analysis of risk factors.',
        maxInvestment: 'Medium'
      },
      low: {
        action: 'CAUTION',
        confidence: 'Low',
        reasoning: 'Project shows several risk factors - invest only with high risk tolerance.',
        maxInvestment: 'Low'
      },
      very_low: {
        action: 'AVOID',
        confidence: 'Very Low',
        reasoning: 'Project shows high risk of failure - not recommended for investment.',
        maxInvestment: 'None'
      }
    };
    
    return recommendations[category] || recommendations.medium;
  }

  /**
   * Calculate ROI for an investment
   * @param {Object} investment - Investment document
   * @param {Number} currentValue - Current value of investment
   * @returns {Object} ROI calculation
   */
  static calculateROI(investment, currentValue) {
    if (!investment || typeof currentValue !== 'number') {
      throw new Error('Invalid investment or current value');
    }

    const initialInvestment = investment.amount;
    const profit = currentValue - initialInvestment;
    const roi = (profit / initialInvestment) * 100;
    
    let performance;
    if (roi >= 50) performance = 'exceptional';
    else if (roi >= 20) performance = 'excellent';
    else if (roi >= 10) performance = 'good';
    else if (roi >= 0) performance = 'moderate';
    else performance = 'poor';
    
    return {
      initialInvestment,
      currentValue,
      profit,
      roi,
      performance,
      annualizedROI: this.calculateAnnualizedROI(investment, currentValue),
      riskAdjustedReturn: this.calculateRiskAdjustedReturn(investment, currentValue)
    };
  }

  /**
   * Calculate annualized ROI
   * @param {Object} investment - Investment document
   * @param {Number} currentValue - Current value of investment
   * @returns {Number} Annualized ROI
   */
  static calculateAnnualizedROI(investment, currentValue) {
    const initialInvestment = investment.amount;
    const profit = currentValue - initialInvestment;
    const holdingPeriod = (new Date() - new Date(investment.createdAt)) / (1000 * 60 * 60 * 24 * 365); // in years
    
    if (holdingPeriod <= 0) return 0;
    
    const annualizedROI = (Math.pow(currentValue / initialInvestment, 1 / holdingPeriod) - 1) * 100;
    return annualizedROI;
  }

  /**
   * Calculate risk-adjusted return
   * @param {Object} investment - Investment document
   * @param {Number} currentValue - Current value of investment
   * @returns {Number} Risk-adjusted return
   */
  static calculateRiskAdjustedReturn(investment, currentValue) {
    const roi = this.calculateROI(investment, currentValue).roi;
    
    // Simple risk adjustment based on project risk level
    // In a real system, this would be more sophisticated
    const riskMultiplier = {
      low: 1.2,
      medium: 1.0,
      high: 0.8
    };
    
    // Get project risk level - this would need to be populated or passed differently
    const riskLevel = 'medium'; // Default fallback
    const multiplier = riskMultiplier[riskLevel] || 1.0;
    
    return roi * multiplier;
  }
}

module.exports = ProfitLossCalculator;