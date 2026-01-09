// src/components/dashboard/WalletPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { creatorAPI } from '../../services/api';
import WalletFundForm from './WalletFundForm';
import { FaArrowLeft, FaPlus, FaCreditCard, FaHistory, FaWallet, FaDollarSign, FaCalendarAlt, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import './WalletPage.css';

const WalletPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [walletData, setWalletData] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFundForm, setShowFundForm] = useState(false);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });

  useEffect(() => {
    fetchWalletData();
  }, []);

  const fetchWalletData = async () => {
    setLoading(true);
    try {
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
    } catch (error) {
      console.error('Error fetching wallet data:', error);
      setError('Failed to load wallet data');
    } finally {
      setLoading(false);
    }
  };

  const showNotificationMessage = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => setNotification({ show: false, type: '', message: '' }), 5000);
  };

  const handleFundWallet = () => {
    setShowFundForm(true);
  };

  const handleWalletFunded = (data) => {
    fetchWalletData();
    showNotificationMessage('success', 'Wallet funded successfully!');
  };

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

  if (loading) {
    return (
      <div className="wallet-page loading">
        <div className="spinner"></div>
        <p>Loading wallet information...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="wallet-page error">
        <div className="error-icon">
          <FaExclamationTriangle />
        </div>
        <h3>Error</h3>
        <p>{error}</p>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="wallet-page">
      {/* Notification Toast */}
      {notification.show && (
        <div className={`notification-toast ${notification.type}`}>
          <div className="notification-icon">
            {notification.type === 'success' && <FaCheckCircle />}
            {notification.type === 'error' && <FaExclamationTriangle />}
          </div>
          <div className="notification-message">{notification.message}</div>
        </div>
      )}

      <div className="wallet-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <FaArrowLeft /> Back to Dashboard
        </button>
        <h1>Wallet Management</h1>
      </div>

      <div className="wallet-content">
        <div className="wallet-summary">
          <div className="wallet-balance-card">
            <div className="wallet-icon">
              <FaWallet />
            </div>
            <div className="wallet-info">
              <div className="wallet-label">Available Balance</div>
              <div className="wallet-amount">{formatCurrency(walletData?.balance || 0)}</div>
            </div>
            <button 
              className="fund-wallet-btn"
              onClick={handleFundWallet}
            >
              <FaPlus /> Fund Wallet
            </button>
          </div>

          <div className="wallet-stats">
            <div className="wallet-stat-card">
              <div className="stat-icon">
                <FaCreditCard />
              </div>
              <div className="stat-info">
                <div className="stat-label">Total Received</div>
                <div className="stat-value">
                  {formatCurrency(transactions
                    .filter(t => t.toUserId && t.type === 'milestone_release')
                    .reduce((sum, t) => sum + t.amount, 0))}
                </div>
              </div>
            </div>

            <div className="wallet-stat-card">
              <div className="stat-icon">
                <FaHistory />
              </div>
              <div className="stat-info">
                <div className="stat-label">Pending Release</div>
                <div className="stat-value">
                  {formatCurrency(transactions
                    .filter(t => t.toUserId && t.type === 'milestone_release' && t.status === 'pending')
                    .reduce((sum, t) => sum + t.amount, 0))}
                </div>
              </div>
            </div>

            <div className="wallet-stat-card">
              <div className="stat-icon">
                <FaDollarSign />
              </div>
              <div className="stat-info">
                <div className="stat-label">Total Fees Paid</div>
                <div className="stat-value">
                  {formatCurrency(transactions
                    .filter(t => t.fromUserId && t.type === 'fee_payment')
                    .reduce((sum, t) => sum + t.amount, 0))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="wallet-section">
          <div className="section-header">
            <h2>Transaction History</h2>
          </div>

          {transactions.length > 0 ? (
            <div className="transactions-table">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction._id}>
                      <td>{formatDate(transaction.createdAt)}</td>
                      <td>
                        <span className={`transaction-type type-${transaction.type}`}>
                          {transaction.type.replace('_', ' ')}
                        </span>
                      </td>
                      <td>{transaction.description}</td>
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
              <h3>No transactions yet</h3>
              <p>Your transaction history will appear here</p>
            </div>
          )}
        </div>
      </div>

      {/* Fund Wallet Form Modal */}
      {showFundForm && (
        <WalletFundForm
          onClose={() => setShowFundForm(false)}
          onSuccess={handleWalletFunded}
        />
      )}
    </div>
  );
};

export default WalletPage;