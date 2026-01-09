


import React, { useState } from 'react';
import { FaTimes, FaDollarSign, FaInfoCircle, FaShieldAlt } from 'react-icons/fa';
import './InvestmentModal.css';

const InvestmentModal = ({ project, walletBalance, onClose, onInvest, formatCurrency }) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateAmount = () => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      setError('Please enter a valid investment amount');
      return false;
    }
    
    if (parseFloat(amount) > walletBalance) {
      setError('Insufficient wallet balance');
      return false;
    }
    
    if (parseFloat(amount) > project.fundingGoal - project.currentFunding) {
      setError('Amount exceeds remaining funding goal');
      return false;
    }
    
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateAmount()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await onInvest(project._id, parseFloat(amount));
    } catch (error) {
      console.error('Error in investment modal:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const suggestedAmounts = [
    Math.min(100, walletBalance),
    Math.min(500, walletBalance),
    Math.min(1000, walletBalance),
    Math.min(walletBalance * 0.25, project.fundingGoal - project.currentFunding),
    Math.min(walletBalance * 0.5, project.fundingGoal - project.currentFunding)
  ].filter((value, index, array) => array.indexOf(value) === index && value > 0);

  return (
    <div className="investment-modal-overlay">
      <div className="investment-modal">
        <div className="investment-modal-header">
          <h2>Invest in Project</h2>
          <button className="investment-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <div className="investment-modal-body">
          <div className="investment-project-info">
            <h3>{project.title}</h3>
            <p>{project.description.substring(0, 150)}...</p>
            
            <div className="investment-project-stats">
              <div className="investment-project-stat">
                <span className="investment-stat-label">Category</span>
                <span className="investment-stat-value">{project.category}</span>
              </div>
              <div className="investment-project-stat">
                <span className="investment-stat-label">Creator</span>
                <span className="investment-stat-value">{project.creatorId?.name || 'Unknown'}</span>
              </div>
              <div className="investment-project-stat">
                <span className="investment-stat-label">Funding Goal</span>
                <span className="investment-stat-value">{formatCurrency(project.fundingGoal)}</span>
              </div>
              <div className="investment-project-stat">
                <span className="investment-stat-label">Raised</span>
                <span className="investment-stat-value">{formatCurrency(project.currentFunding)}</span>
              </div>
            </div>
            
            <div className="investment-funding-progress">
              <div className="investment-progress-bar">
                <div 
                  className="investment-progress-fill" 
                  style={{ width: `${(project.currentFunding / project.fundingGoal) * 100}%` }}
                ></div>
              </div>
              <div className="investment-progress-text">
                {formatCurrency(project.currentFunding)} of {formatCurrency(project.fundingGoal)} ({Math.round((project.currentFunding / project.fundingGoal) * 100)}%)
              </div>
            </div>
          </div>
          
          <div className="investment-form-container">
            <div className="investment-wallet-info">
              <div className="wallet-balance">
                <span className="wallet-label">Your Wallet Balance</span>
                <span className="wallet-amount">{formatCurrency(walletBalance)}</span>
              </div>
              
              <div className="remaining-funding">
                <span className="remaining-label">Remaining Funding Needed</span>
                <span className="remaining-amount">
                  {formatCurrency(project.fundingGoal - project.currentFunding)}
                </span>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="investment-form">
              <div className="form-group">
                <label htmlFor="amount">Investment Amount (USD)</label>
                <div className="input-with-icon">
                  <FaDollarSign className="input-icon" />
                  <input
                    type="number"
                    id="amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    min="1"
                    step="1"
                    max={Math.min(walletBalance, project.fundingGoal - project.currentFunding) || 1}
                  />
                </div>
                {error && <div className="form-error">{error}</div>}
              </div>
              
              <div className="suggested-amounts">
                <span>Suggested amounts:</span>
                <div className="amount-buttons">
                  {suggestedAmounts.map((value, index) => (
                    <button
                      key={index}
                      type="button"
                      className="amount-button"
                      onClick={() => setAmount(value.toString())}
                    >
                      {formatCurrency(value)}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="investment-info-box">
                <FaInfoCircle className="info-icon" />
                <p>
                  Your investment will be transferred to the admin for approval. 
                  Once approved, the funds will be released to the project creator.
                </p>
              </div>
              
              <div className="investment-security-note">
                <FaShieldAlt className="security-icon" />
                <p>
                  All investments are secured through our platform. 
                  You'll receive updates on the project's progress.
                </p>
              </div>
              
              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting || !amount || parseFloat(amount) <= 0}
                >
                  {isSubmitting ? 'Processing...' : 'Confirm Investment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentModal;