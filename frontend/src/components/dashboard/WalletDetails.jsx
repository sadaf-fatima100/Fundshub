// src/components/dashboard/WalletDetails.jsx
import React, { useState, useEffect } from 'react';
import { FaTimes, FaDollarSign, FaArrowUp, FaArrowDown, FaExchangeAlt, FaHistory, FaWallet, FaFilter, FaDownload } from 'react-icons/fa';
import { creatorAPI } from '../../services/api';
import './WalletDetails.css';

const WalletDetails = ({ creatorId, onClose }) => {
  const [walletData, setWalletData] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  
  useEffect(() => {
    const fetchWalletData = async () => {
      try {
        setLoading(true);
        
        // Get wallet balance
        const walletResponse = await creatorAPI.getWalletBalance();
        if (walletResponse.data && walletResponse.data.success) {
          setWalletData(walletResponse.data.data);
        }
        
        // Get transactions
        const transactionsResponse = await creatorAPI.getTransactions();
        if (transactionsResponse.data && transactionsResponse.data.success) {
          setTransactions(transactionsResponse.data.data || []);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching wallet data:', error);
        setLoading(false);
      }
    };
    
    fetchWalletData();
  }, [creatorId]);
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  // Filter transactions based on selected filters
  const filteredTransactions = transactions.filter(transaction => {
    const typeMatch = filterType === 'all' || transaction.type === filterType;
    const statusMatch = filterStatus === 'all' || transaction.status === filterStatus;
    return typeMatch && statusMatch;
  });
  
  // Calculate statistics
  const totalReceived = transactions
    .filter(t => t.toUserId && t.type === 'milestone_release')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const pendingRelease = transactions
    .filter(t => t.toUserId && t.type === 'milestone_release' && t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalFees = transactions
    .filter(t => t.fromUserId && t.type === 'fee_payment')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalInvestments = transactions
    .filter(t => t.type === 'investment')
    .reduce((sum, t) => sum + t.amount, 0);
  
  // Get unique transaction types for filter
  const transactionTypes = [...new Set(transactions.map(t => t.type))];
  
  // Get unique transaction statuses for filter
  const transactionStatuses = [...new Set(transactions.map(t => t.status))];
  
  // Export transactions as CSV
  const exportTransactions = () => {
    const headers = ['Date', 'Type', 'Description', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(t => [
        formatDate(t.createdAt),
        t.type,
        `"${t.description}"`,
        t.amount,
        t.status
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'transactions.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  if (loading) {
    return (
      <div className="wallet-details-modal-overlay">
        <div className="wallet-details-modal loading">
          <div className="spinner"></div>
          <p>Loading wallet details...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="wallet-details-modal-overlay" onClick={onClose}>
      <div className="wallet-details-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Wallet Details</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <div className="modal-content">
          {/* Wallet Balance */}
          <div className="wallet-balance-section">
            <div className="wallet-balance-card">
              <div className="wallet-balance-header">
                <h3>Available Balance</h3>
                <FaWallet className="wallet-icon" />
              </div>
              <div className="wallet-balance-amount">
                {formatCurrency(walletData?.balance || 0)}
              </div>
            </div>
            
            <div className="wallet-stats-grid">
              <div className="wallet-stat-card">
                <div className="wallet-stat-header">
                  <FaArrowUp className="wallet-stat-icon positive" />
                  <h4>Total Received</h4>
                </div>
                <div className="wallet-stat-value positive">
                  {formatCurrency(totalReceived)}
                </div>
              </div>
              
              <div className="wallet-stat-card">
                <div className="wallet-stat-header">
                  <FaExchangeAlt className="wallet-stat-icon pending" />
                  <h4>Pending Release</h4>
                </div>
                <div className="wallet-stat-value pending">
                  {formatCurrency(pendingRelease)}
                </div>
              </div>
              
              <div className="wallet-stat-card">
                <div className="wallet-stat-header">
                  <FaArrowDown className="wallet-stat-icon negative" />
                  <h4>Fees Paid</h4>
                </div>
                <div className="wallet-stat-value negative">
                  {formatCurrency(totalFees)}
                </div>
              </div>
              
              <div className="wallet-stat-card">
                <div className="wallet-stat-header">
                  <FaDollarSign className="wallet-stat-icon investment" />
                  <h4>Total Investments</h4>
                </div>
                <div className="wallet-stat-value investment">
                  {formatCurrency(totalInvestments)}
                </div>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="wallet-tabs">
            <button 
              className={`wallet-tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`wallet-tab ${activeTab === 'transactions' ? 'active' : ''}`}
              onClick={() => setActiveTab('transactions')}
            >
              Transactions
            </button>
          </div>
          
          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="wallet-overview">
              <div className="wallet-overview-section">
                <h3>Recent Activity</h3>
                {transactions.length > 0 ? (
                  <div className="recent-transactions">
                    {transactions.slice(0, 5).map(transaction => (
                      <div key={transaction._id} className="recent-transaction">
                        <div className="transaction-info">
                          <div className="transaction-type">
                            {transaction.type.replace('_', ' ')}
                          </div>
                          <div className="transaction-description">
                            {transaction.description}
                          </div>
                          <div className="transaction-date">
                            {formatDate(transaction.createdAt)}
                          </div>
                        </div>
                        <div className={`transaction-amount ${transaction.toUserId ? 'positive' : 'negative'}`}>
                          {transaction.toUserId ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-transactions">
                    <FaHistory className="no-transactions-icon" />
                    <p>No transactions yet</p>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {activeTab === 'transactions' && (
            <div className="wallet-transactions">
              <div className="transactions-header">
                <div className="transactions-filters">
                  <div className="filter-group">
                    <label>Type:</label>
                    <select 
                      value={filterType} 
                      onChange={(e) => setFilterType(e.target.value)}
                      className="filter-select"
                    >
                      <option value="all">All Types</option>
                      {transactionTypes.map(type => (
                        <option key={type} value={type}>
                          {type.replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="filter-group">
                    <label>Status:</label>
                    <select 
                      value={filterStatus} 
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="filter-select"
                    >
                      <option value="all">All Statuses</option>
                      {transactionStatuses.map(status => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <button 
                  className="export-btn"
                  onClick={exportTransactions}
                >
                  <FaDownload /> Export CSV
                </button>
              </div>
              
              {filteredTransactions.length > 0 ? (
                <div className="transactions-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.map(transaction => (
                        <tr key={transaction._id}>
                          <td>{formatDate(transaction.createdAt)}</td>
                          <td>
                            <span className={`transaction-type-badge type-${transaction.type}`}>
                              {transaction.type.replace('_', ' ')}
                            </span>
                          </td>
                          <td>{transaction.description}</td>
                          <td>{transaction.fromUserId?.name || 'System'}</td>
                          <td>{transaction.toUserId?.name || 'System'}</td>
                          <td className={transaction.toUserId ? 'positive' : 'negative'}>
                            {transaction.toUserId ? '+' : '-'}{formatCurrency(transaction.amount)}
                          </td>
                          <td>
                            <span className={`status-badge ${transaction.status}`}>
                              {transaction.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="no-transactions">
                  <FaHistory className="no-transactions-icon" />
                  <p>No transactions found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletDetails;