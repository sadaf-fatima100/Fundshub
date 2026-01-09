import React from 'react';
import { FaTimes, FaDollarSign, FaUser, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import './PaymentModal.css';

const PaymentModal = ({ payment, onClose, formatCurrency, formatDate }) => {
  if (!payment) return null;

  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal">
        <div className="payment-modal-header">
          <h2>Payment Details</h2>
          <button className="payment-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <div className="payment-modal-body">
          <div className="payment-info-grid">
            <div className="payment-info-item">
              <div className="payment-info-label">Payment ID</div>
              <div className="payment-info-value">{payment._id}</div>
            </div>
            
            <div className="payment-info-item">
              <div className="payment-info-label">Status</div>
              <div className={`payment-status ${payment.status}`}>
                <FaCheckCircle />
                {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
              </div>
            </div>
            
            <div className="payment-info-item">
              <div className="payment-info-label">Amount</div>
              <div className="payment-info-value payment-amount">
                <FaDollarSign />
                {formatCurrency(payment.amount)}
              </div>
            </div>
            
            <div className="payment-info-item">
              <div className="payment-info-label">Date</div>
              <div className="payment-info-value">
                <FaCalendarAlt />
                {formatDate(payment.createdAt)}
              </div>
            </div>
          </div>
          
          <div className="payment-parties">
            <div className="payment-party">
              <h3>From (Admin)</h3>
              <div className="party-info">
                <div className="party-avatar">
                  {payment.adminId?.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <div className="party-name">{payment.adminId?.name || 'Unknown Admin'}</div>
                  <div className="party-email">{payment.adminId?.email || ''}</div>
                </div>
              </div>
            </div>
            
            <div className="payment-arrow">→</div>
            
            <div className="payment-party">
              <h3>To (Creator)</h3>
              <div className="party-info">
                <div className="party-avatar">
                  {payment.creatorId?.name?.charAt(0) || 'C'}
                </div>
                <div>
                  <div className="party-name">{payment.creatorId?.name || 'Unknown Creator'}</div>
                  <div className="party-email">{payment.creatorId?.email || ''}</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="payment-project-info">
            <h3>Project Information</h3>
            <div className="project-details">
              <div className="project-title">
                {payment.investmentId?.projectId?.title || 'Unknown Project'}
              </div>
              <div className="project-id">
                ID: {payment.investmentId?.projectId?._id || 'N/A'}
              </div>
            </div>
          </div>
          
          <div className="payment-investment-info">
            <h3>Investment Details</h3>
            <div className="investment-details">
              <div className="investment-item">
                <span className="investment-label">Investment ID:</span>
                <span className="investment-value">{payment.investmentId?._id || 'N/A'}</span>
              </div>
              <div className="investment-item">
                <span className="investment-label">Investor:</span>
                <span className="investment-value">
                  {payment.investmentId?.investorId?.name || 'Unknown Investor'}
                </span>
              </div>
              <div className="investment-item">
                <span className="investment-label">Original Amount:</span>
                <span className="investment-value">
                  {formatCurrency(payment.investmentId?.amount || 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="payment-modal-footer">
          <button className="payment-btn payment-btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;