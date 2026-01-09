


// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { adminAPI } from '../services/api';
// import ProjectReviewModal from '../components/admin/ProjectReviewModal';
// import UserDetailsModal from '../components/admin/UserDetailsModal';
// import UserInvestmentsModal from '../components/admin/UserInvestmentsModal';
// import ApprovedProjectsTab from './ApprovedProjectsTab';

// // Icons
// import { 
//   FaHome, FaUsers, FaProjectDiagram, FaDollarSign, 
//   FaBell, FaCog, FaSignOutAlt, FaSearch, FaFilter, FaEllipsisV,
//   FaCheck, FaTimes, FaEye, FaUserCheck, FaUserTimes, FaUserClock,
//   FaBars, FaTimes as FaClose, FaUserEdit, FaTrash, FaDownload,
//   FaCalendarAlt, FaArrowUp, FaArrowDown, FaExclamationTriangle, FaWallet,
//   FaCheckCircle, FaCalculator, FaRocket, FaInfoCircle
// } from 'react-icons/fa';
// import './AdminDashboard.css';

// // --- MODAL COMPONENTS ---

// const ProfitDistributionModal = ({ project, onClose, onSuccess, formatCurrency }) => {
//   const [totalRevenue, setTotalRevenue] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
    
//     if (!totalRevenue || isNaN(totalRevenue) || parseFloat(totalRevenue) <= 0) {
//       setError('Please enter a valid revenue amount');
//       return;
//     }

//     setLoading(true);
//     try {
//       await adminAPI.distributeProjectProfits(project._id, { totalRevenue: parseFloat(totalRevenue) });
//       onSuccess();
//       onClose();
//     } catch (err) {
//       console.error('Profit distribution error:', err);
//       setError(err.response?.data?.message || 'Failed to distribute profits');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Calculate Preview
//   const revenue = parseFloat(totalRevenue) || 0;
//   const initialCost = project.fundingGoal || 0; 
//   const netProfit = revenue > initialCost ? revenue - initialCost : 0;
//   const creatorShare = netProfit > 0 ? netProfit * 0.5 : 0;
//   const investorShare = netProfit > 0 ? netProfit * 0.5 : 0;

//   return (
//     <div className="admin-modal-overlay">
//       <div className="admin-modal" style={{ maxWidth: '600px' }}>
//         <div className="admin-modal-header">
//           <h2>Distribute Project Earnings</h2>
//           <button className="admin-modal-close" onClick={onClose}>
//             <FaClose />
//           </button>
//         </div>
//         <div className="admin-modal-body">
//           <p style={{ marginBottom: '20px', color: '#666' }}>
//             Distribute earnings for <strong>{project.title}</strong>. 
//             <br/>The system will calculate Net Profit (Revenue - Initial Investment) and split it 50/50 between Creator and Investors.
//           </p>
          
//           <form onSubmit={handleSubmit}>
//             <div className="form-group" style={{ marginBottom: '20px' }}>
//               <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
//                 Total Revenue / Sales ($)
//               </label>
//               <div className="input-with-icon">
//                  <FaDollarSign className="input-icon" style={{left: '12px'}} />
//                  <input
//                     type="number"
//                     className="admin-form-input"
//                     value={totalRevenue}
//                     onChange={(e) => setTotalRevenue(e.target.value)}
//                     placeholder="e.g. 5000"
//                     style={{ paddingLeft: '35px' }}
//                     required
//                   />
//               </div>
//               <small style={{color: '#888', display: 'block', marginTop: '5px'}}>
//                   Total money that project generated in the market
//               </small>
//             </div>

//             {error && <div className="admin-error-message" style={{ color: 'red', marginBottom: '15px', padding: '10px', background: '#fee2e2', borderRadius: '4px' }}>{error}</div>}

//             {/* PREVIEW TABLE */}
//             {revenue > 0 && (
//                 <div className="admin-info-box" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '20px', borderRadius: '8px', marginBottom: '25px' }}>
//                     <h4 style={{ marginTop: 0, marginBottom: '15px', borderBottom: '2px solid #ddd', paddingBottom: '10px' }}>Distribution Preview</h4>
                    
//                     <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '1.05em'}}>
//                         <span>Total Revenue:</span>
//                         <strong style={{color: '#10b981'}}>+ {formatCurrency(revenue)}</strong>
//                     </div>
//                     <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '1.05em'}}>
//                         <span>Initial Investment Cost:</span>
//                         <strong style={{color: '#ef4444'}}>- {formatCurrency(initialCost)}</strong>
//                     </div>
//                     <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px', marginTop: '15px', fontSize: '1.1em', borderTop: '1px dashed #ccc', paddingTop: '10px'}}>
//                         <span><strong>Net Profit:</strong></span>
//                         <strong style={{color: netProfit > 0 ? '#2563eb' : '#ef4444'}}>{formatCurrency(netProfit)}</strong>
//                     </div>

//                     {netProfit > 0 ? (
//                         <>
//                             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', paddingLeft: '20px', borderLeft: '3px solid #3b82f6'}}>
//                                 <span>Creator Share (50%):</span>
//                                 <strong style={{color: '#2563eb'}}>+ {formatCurrency(creatorShare)}</strong>
//                             </div>
//                             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', paddingLeft: '20px', borderLeft: '3px solid #8b5cf6'}}>
//                                 <span>Investors Profit Share (50%):</span>
//                                 <strong style={{color: '#8b5cf6'}}>+ {formatCurrency(investorShare)}</strong>
//                             </div>
//                             <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '15px', fontSize: '1em', color: '#555', paddingTop: '10px', borderTop: '1px solid #eee'}}>
//                                 <span>Investors Receive Back:</span>
//                                 <strong>{formatCurrency(initialCost + investorShare)} (Principal + Profit)</strong>
//                             </div>
//                         </>
//                     ) : (
//                          <div style={{textAlign: 'center', color: '#ef4444', marginTop: '10px'}}>
//                              No profit to distribute.
//                          </div>
//                     )}
//                 </div>
//             )}

//             <div className="admin-modal-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
//               <button type="button" className="admin-btn admin-btn-outline" onClick={onClose}>
//                 Cancel
//               </button>
//               <button type="submit" className="admin-btn admin-btn-primary" disabled={loading || netProfit <= 0} style={{ minWidth: '160px' }}>
//                 {loading ? 'Processing...' : 'Distribute Earnings'}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// // --- TAB COMPONENTS ---

// // RESTORED: Full Dashboard Tab with Stats and Recent Activities
// const DashboardTab = ({ dashboardData, formatCurrency, getStatusClass, formatDate }) => {
//   if (!dashboardData) return null;
//   return (
//     <div className="admin-section">
//       {/* Stats Grid */}
//       <div className="admin-stats-grid">
//         <div className="admin-stat-card">
//           <div className="admin-stat-card-header">
//             <div className="admin-stat-card-title">Total Projects</div>
//             <div className="admin-stat-card-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
//               <FaProjectDiagram />
//             </div>
//           </div>
//           <div className="admin-stat-card-value">{dashboardData.stats?.totalProjects || 0}</div>
//         </div>
//         <div className="admin-stat-card">
//           <div className="admin-stat-card-header">
//             <div className="admin-stat-card-title">Pending Review</div>
//             <div className="admin-stat-card-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
//               <FaUserClock />
//             </div>
//           </div>
//           <div className="admin-stat-card-value">{dashboardData.projectStats?.pending || 0}</div>
//         </div>
//         <div className="admin-stat-card">
//           <div className="admin-stat-card-header">
//             <div className="admin-stat-card-title">Total Users</div>
//             <div className="admin-stat-card-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
//               <FaUsers />
//             </div>
//           </div>
//           <div className="admin-stat-card-value">{dashboardData.stats?.totalUsers || 0}</div>
//         </div>
//         <div className="admin-stat-card">
//           <div className="admin-stat-card-header">
//             <div className="admin-stat-card-title">Total Funds</div>
//             <div className="admin-stat-card-icon" style={{ background: 'rgba(139, 92, 246, 0.1)', color: 'var(--secondary)' }}>
//               <FaDollarSign />
//             </div>
//           </div>
//           <div className="admin-stat-card-value">{formatCurrency(dashboardData.financialOverview?.totalFundsRaised || 0)}</div>
//         </div>
//       </div>
      
//       {/* Recent Activities */}
//       <div className="admin-section">
//         <h2 className="admin-section-title">Recent Activities</h2>
//         <div className="admin-tab-content">
//           <div className="admin-recent-activities">
//             <div className="admin-activity-section">
//               <h3>Recent Projects</h3>
//               <div className="admin-activity-list">
//                 {dashboardData.recentActivities?.projects?.map(project => (
//                   <div key={project._id} className="admin-activity-item">
//                     <div className="admin-activity-title">{project.title}</div>
//                     <div className="admin-activity-meta">
//                       <span className={`admin-project-status ${getStatusClass(project.status)}`}>
//                         {project.status}
//                       </span>
//                       <span>{formatDate(project.createdAt)}</span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             <div className="admin-activity-section">
//               <h3>Recent Investments</h3>
//               <div className="admin-activity-list">
//                 {dashboardData.recentActivities?.investments?.map(investment => (
//                   <div key={investment._id} className="admin-activity-item">
//                     <div className="admin-activity-title">
//                       {investment.projectId?.title || 'Unknown Project'}
//                     </div>
//                     <div className="admin-activity-meta">
//                       <span>{formatCurrency(investment.amount)}</span>
//                       <span className={`admin-project-status ${getStatusClass(investment.status)}`}>
//                         {investment.status}
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // NEW: Investors Tab Component
// const InvestorsTab = ({ investors, formatCurrency, formatDate, getStatusClass }) => {
//   return (
//     <div className="admin-section">
//       <div className="admin-section-header">
//         <h2 className="admin-section-title">Investments Overview</h2>
//         <div className="admin-filter-buttons">
//           <div className="dashboard-badge">{investors.length} Investments</div>
//         </div>
//       </div>
      
//       <div className="admin-investors-table-container">
//         <table className="admin-investors-table">
//           <thead>
//             <tr>
//               <th>Investor Name</th>
//               <th>Project</th>
//               <th>Amount Invested</th>
//               <th>Date</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {investors.length > 0 ? (
//               investors.map((inv) => (
//                 <tr key={inv._id}>
//                   <td className="admin-user-name">
//                     <div className="admin-user-avatar" style={{ width: '30px', height: '30px', fontSize: '12px' }}>
//                       {inv.investorId?.name?.charAt(0)}
//                     </div>
//                     <span>{inv.investorId?.name}</span>
//                   </td>
//                   <td>
//                     <span style={{ fontWeight: '500' }}>
//                       {inv.projectId?.title}
//                     </span>
//                   </td>
//                   <td style={{ color: '#10b981', fontWeight: 'bold' }}>
//                     {formatCurrency(inv.amount)}
//                   </td>
//                   <td>{formatDate(inv.createdAt)}</td>
//                   <td>
//                     <span className={`admin-status-badge ${getStatusClass(inv.status)}`}>
//                       {inv.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: '#888' }}>
//                   No investments found yet.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// const MilestonesTab = ({ requests, handleApprove, handleReject, formatCurrency, formatDate, getStatusClass }) => {
//   return (
//     <div className="admin-section">
//       <div className="admin-section-header">
//         <h2 className="admin-section-title">Pending Milestone Releases</h2>
//         <div style={{ fontSize: '0.9em', color: '#666', marginTop: '5px' }}>
//             <FaInfoCircle style={{ marginRight: '5px' }} />
//             Funds can only be released when the Project Funding Goal is fully met.
//         </div>
//       </div>
//       <div className="admin-milestone-requests">
//         {requests && requests.length > 0 ? (
//           requests.map((request) => {
//             // LOGIC: Check if Goal Met
//             const project = request.project;
//             const fundingGoal = project?.fundingGoal || 0;
//             const currentFunding = project?.currentFunding || 0;
//             const isGoalMet = currentFunding >= fundingGoal;
            
//             return (
//               <div key={request.id} className="admin-milestone-request-card">
//                 <div className="admin-milestone-request-header">
//                   <h3 className="admin-milestone-request-title">
//                     {request.project?.title} - Milestone {request.milestoneIndex !== undefined ? (request.milestoneIndex + 1) : ''}
//                   </h3>
//                   {/* GOAL STATUS INDICATOR */}
//                   <span style={{ fontSize: '0.8em', marginLeft: '10px', color: isGoalMet ? '#10b981' : '#f59e0b' }}>
//                     {isGoalMet ? '✅ Goal Met' : `⚠️ Goal: $${currentFunding} / $${fundingGoal}`}
//                   </span>
//                   <span className={`admin-status-badge ${getStatusClass(request.status)}`}>
//                     {request.status}
//                   </span>
//                 </div>
//                 <div className="admin-milestone-request-body">
//                   <p><strong>Creator Notes:</strong> {request.description || 'No notes'}</p>
//                   <div className="admin-milestone-request-amount">
//                     Amount to Release: {formatCurrency(request.amount)}
//                   </div>
//                   {!isGoalMet && (
//                       <div style={{ color: '#ef4444', marginTop: '10px', fontWeight: 'bold', padding: '5px', background: '#fee2e2', borderRadius: '4px' }}>
//                           Funds cannot be released. Funding Goal (${fundingGoal}) is not yet reached (Current: ${currentFunding}).
//                       </div>
//                   )}
//                 </div>
//                 <div className="admin-milestone-request-footer">
//                   <div className="admin-milestone-request-date">
//                     Submitted: {formatDate(request.createdAt)}
//                   </div>
//                   <div className="admin-milestone-request-actions">
//                     {request.status === 'pending' && (
//                         // DISABLE APPROVE BUTTON IF GOAL NOT MET
//                         <button 
//                           className="admin-btn admin-btn-primary admin-btn-sm"
//                           onClick={() => handleApprove(request)}
//                           disabled={!isGoalMet}
//                           style={{ opacity: isGoalMet ? 1 : 0.5, cursor: isGoalMet ? 'pointer' : 'not-allowed' }}
//                           title={isGoalMet ? 'Release Funds' : 'Funding Goal Not Met'}
//                         >
//                           <FaCheck /> Approve
//                         </button>
//                       )}
//                     {request.status === 'pending' && (
//                         <button 
//                           className="admin-btn admin-btn-outline admin-btn-sm"
//                           style={{ borderColor: '#ef4444', color: '#ef4444' }}
//                           onClick={() => handleReject(request)}
//                         >
//                           <FaTimes /> Reject
//                         </button>
//                       )}
//                     {request.status === 'approved' && (
//                         <span className="admin-status-badge">Funds Released</span>
//                       )}
//                     {request.status === 'rejected' && (
//                         <span className="admin-status-badge" style={{background: '#fee2e2', color: '#991b1b'}}>Rejected</span>
//                       )}
//                   </div>
//                 </div>
//               </div>
//             )
//           })
//         ) : (
//           <div className="admin-no-projects">
//             <p>No pending milestone requests.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// const UsersTab = ({ users, formatCurrency, formatDate, handleViewUser, handleEditUser, handleDeleteUser, handleViewInvestments }) => (
//   <div className="admin-section">
//     <div className="admin-section-header">
//       <h2 className="admin-section-title">Users Management</h2>
//       <div className="admin-filter-buttons">
//         {['all', 'user', 'creator', 'investor', 'admin'].map((role) => (
//           <button
//             key={role}
//             className={`admin-filter-btn ${role === 'all' ? 'active' : ''}`}
//             onClick={() => {}}
//           >
//             {role.charAt(0).toUpperCase() + role.slice(1)}
//           </button>
//         ))}
//       </div>
//     </div>
    
//     <div className="admin-users-table">
//       <table>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Projects</th>
//             <th>Investments</th>
//             <th>Joined</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(user => (
//             <tr key={user._id}>
//               <td className="admin-user-name">
//                 <div className="admin-user-avatar">
//                   {user.name?.charAt(0)}
//                 </div>
//                 <span>{user.name}</span>
//               </td>
//               <td>{user.email}</td>
//               <td>
//                 <span className={`admin-role-badge admin-role-${user.role}`}>
//                   {user.role}
//                 </span>
//               </td>
//               <td>{user.projectsCount || 0}</td>
//               <td>{user.investmentsCount || 0}</td>
//               <td>{formatDate(user.createdAt)}</td>
//               <td>
//                 <span className={`admin-status-badge ${user.isActive ? 'admin-status-active' : 'admin-status-inactive'}`}>
//                   {user.isActive ? 'Active' : 'Inactive'}
//                 </span>
//               </td>
//               <td className="admin-actions">
//                 <button 
//                   className="admin-action-btn"
//                   onClick={() => handleViewUser(user)}
//                   title="View Details"
//                 >
//                   <FaEye />
//                 </button>
//                 {user.role === 'investor' && (
//                   <button 
//                     className="admin-action-btn"
//                     onClick={() => handleViewInvestments(user)}
//                     title="View Investments"
//                   >
//                     <FaDollarSign />
//                   </button>
//                 )}
//                 <button 
//                   className="admin-action-btn"
//                   onClick={() => handleEditUser(user)}
//                   title="Edit User"
//                 >
//                   <FaUserEdit />
//                 </button>
//                 <button 
//                   className="admin-action-btn admin-action-delete"
//                   onClick={() => handleDeleteUser(user)}
//                   title="Delete User"
//                 >
//                   <FaTrash />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   </div>
// );

// const TransactionsTab = ({ transactions, formatCurrency, formatDate }) => (
//   <div className="admin-section">
//     <div className="admin-section-header">
//       <h2 className="admin-section-title">Transactions</h2>
//       <div className="admin-filter-buttons">
//         {['all', 'investment', 'profit', 'fee', 'withdrawal'].map((type) => (
//           <button
//             key={type}
//             className={`admin-filter-btn ${type === 'all' ? 'active' : ''}`}
//             onClick={() => {}}
//           >
//             {type.charAt(0).toUpperCase() + type.slice(1)}
//           </button>
//         ))}
//         <button className="admin-btn admin-btn-outline">
//           <FaDownload /> Export
//         </button>
//       </div>
//     </div>
    
//     {transactions && transactions.length > 0 ? (
//       <div className="admin-transactions-table-container">
//         <table className="admin-transactions-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Date</th>
//               <th>Type</th>
//               <th>From</th>
//               <th>To</th>
//               <th>Project</th>
//               <th>Amount</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {transactions.map(transaction => (
//               <tr key={transaction._id}>
//                 <td className="admin-transaction-id">{transaction.transactionId?.substring(0, 8)}...</td>
//                 <td>{formatDate(transaction.createdAt)}</td>
//                 <td>
//                   <span className={`admin-transaction-type admin-type-${transaction.type}`}>
//                     {transaction.type}
//                   </span>
//                 </td>
//                 <td>{transaction.fromUserId?.name || 'System'}</td>
//                 <td>{transaction.toUserId?.name || 'System'}</td>
//                 <td>{transaction.projectId?.title || '-'}</td>
//                 <td className={transaction.type === 'investment' ? 'negative' : 'positive'}>
//                   {transaction.type === 'investment' ? '-' : '+'}{formatCurrency(transaction.amount)}
//                 </td>
//                 <td>
//                   <span className={`admin-status-badge ${transaction.status}`}>
//                     {transaction.status}
//                   </span>
//                 </td>
//                 <td className="admin-actions">
//                   <button 
//                     className="admin-action-btn"
//                     title="View Details"
//                   >
//                     <FaEye />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     ) : (
//       <div className="admin-empty-state">
//         <FaDollarSign className="admin-empty-state-icon" />
//         <h3>No Transactions Found</h3>
//         <p>There are no transactions in system yet.</p>
//       </div>
//     )}
//   </div>
// );

// const WalletsTab = ({ wallets, formatCurrency, formatDate, handleViewWalletDetails }) => (
//   <div className="admin-section">
//     <div className="admin-section-header">
//       <h2 className="admin-section-title">Wallet Management</h2>
//       <div className="admin-filter-buttons">
//         {['all', 'creator', 'investor'].map((type) => (
//           <button
//             key={type}
//             className={`admin-filter-btn ${type === 'all' ? 'active' : ''}`}
//             onClick={() => {}}
//           >
//             {type.charAt(0).toUpperCase() + type.slice(1)} Wallets
//           </button>
//         ))}
//         <button className="admin-btn admin-btn-outline">
//           <FaDownload /> Export
//         </button>
//       </div>
//     </div>
    
//     {wallets && wallets.length > 0 ? (
//       <div className="admin-wallets-table-container">
//         <table className="admin-wallets-table">
//           <thead>
//             <tr>
//               <th>Wallet ID</th>
//               <th>Owner</th>
//               <th>Type</th>
//               <th>Balance</th>
//               <th>Total Received</th>
//               <th>Total Sent</th>
//               <th>Status</th>
//               <th>Created</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {wallets.map(wallet => (
//               <tr key={wallet._id}>
//                 <td className="admin-wallet-id">{wallet._id?.substring(0, 8)}...</td>
//                 <td>
//                   <div className="admin-user-name">
//                     <div className="admin-user-avatar">
//                       {wallet.userId?.name?.charAt(0)}
//                     </div>
//                     <span>{wallet.userId?.name || 'Unknown'}</span>
//                   </div>
//                 </td>
//                 <td>
//                   <span className={`admin-role-badge admin-role-${wallet.userId?.role || 'user'}`}>
//                     {wallet.userId?.role || 'user'}
//                   </span>
//                 </td>
//                 <td className="admin-wallet-balance">
//                   {formatCurrency(wallet.balance)}
//                 </td>
//                 <td>{formatCurrency(wallet.totalReceived || 0)}</td>
//                 <td>{formatCurrency(wallet.totalSent || 0)}</td>
//                 <td>
//                   <span className={`admin-status-badge ${wallet.isActive ? 'admin-status-active' : 'admin-status-inactive'}`}>
//                     {wallet.isActive ? 'Active' : 'Inactive'}
//                   </span>
//                 </td>
//                 <td>{formatDate(wallet.createdAt)}</td>
//                 <td className="admin-actions">
//                   <button 
//                     className="admin-action-btn"
//                     onClick={() => handleViewWalletDetails(wallet)}
//                     title="View Wallet Details"
//                   >
//                     <FaEye />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     ) : (
//       <div className="admin-empty-state">
//         <FaWallet className="admin-empty-state-icon" />
//         <h3>No Wallets Found</h3>
//         <p>There are no wallets in system yet.</p>
//       </div>
//     )}
//   </div>
// );

// const NotificationsTab = ({ notifications, markAsRead, markAllAsRead }) => (
//   <div className="admin-section">
//     <div className="admin-section-header">
//       <h2 className="admin-section-title">Notifications</h2>
//       <div className="admin-filter-buttons">
//         <button 
//           className="admin-btn admin-btn-primary"
//           onClick={markAllAsRead}
//         >
//           Mark All as Read
//         </button>
//       </div>
//     </div>
    
//     {notifications && notifications.length > 0 ? (
//       <div className="admin-notifications-list">
//         {notifications.map(notification => (
//           <div 
//             key={notification._id} 
//             className={`admin-notification-item ${!notification.isRead ? 'unread' : ''}`}
//           >
//             <div className="admin-notification-header">
//               <div className="admin-notification-title">{notification.title}</div>
//               <div className="admin-notification-time">
//                 {new Date(notification.createdAt).toLocaleString()}
//               </div>
//             </div>
//             <div className="admin-notification-message">
//               {notification.message}
//             </div>
//             {notification.type === 'project_rejected' && notification.data?.adminNotes && (
//               <div className="admin-notification-reason">
//                 <strong>Reason:</strong> {notification.data.adminNotes}
//               </div>
//             )}
//             {notification.type === 'project_approved' && notification.data?.approvalMessage && (
//               <div className="admin-notification-reason">
//                 <strong>Message:</strong> {notification.data.approvalMessage}
//               </div>
//             )}
//             {!notification.isRead && (
//               <div className="admin-notification-actions">
//                 <button 
//                   className="admin-btn admin-btn-sm admin-btn-primary"
//                   onClick={() => markAsRead(notification._id)}
//                 >
//                   Mark as Read
//                 </button>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     ) : (
//       <div className="admin-empty-state">
//         <FaBell className="admin-empty-state-icon" />
//         <h3>No Notifications</h3>
//         <p>You don't have any notifications at the moment.</p>
//       </div>
//     )}
//   </div>
// );

// // --- MAIN COMPONENT ---

// const AdminDashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [dashboardData, setDashboardData] = useState(null);
//   const [projects, setProjects] = useState([]);
//   const [approvedProjects, setApprovedProjects] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [investors, setInvestors] = useState([]); // NEW STATE
//   const [transactions, setTransactions] = useState([]);
//   const [wallets, setWallets] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('pending');
//   const [roleFilter, setRoleFilter] = useState('all');
//   const [walletTypeFilter, setWalletTypeFilter] = useState('all');
//   const [transactionTypeFilter, setTransactionTypeFilter] = useState('all');
//   const [selectedProject, setSelectedProject] = useState(null);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [selectedUserForInvestments, setSelectedUserForInvestments] = useState(null);
//   const [selectedWallet, setSelectedWallet] = useState(null);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [showUserModal, setShowUserModal] = useState(false);
//   const [showUserInvestmentsModal, setShowUserInvestmentsModal] = useState(false);
//   const [showWalletDetailsModal, setShowWalletDetailsModal] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [notifications, setNotifications] = useState([]);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [searchInputFocused, setSearchInputFocused] = useState(false); // ADDED
  
//   // STATE FOR PROFIT DISTRIBUTION
//   const [showProfitModal, setShowProfitModal] = useState(false);
//   const [profitProject, setProfitProject] = useState(null);
//   // STATE FOR MILESTONES
//   const [milestoneRequests, setMilestoneRequests] = useState([]);

//   const notificationRef = useRef(null);
  
//   // Fetch dashboard data only once on mount
//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         setLoading(true);
//         const response = await adminAPI.getDashboard();
//         console.log('Dashboard data response:', response.data);
//         setDashboardData(response.data.data);
//       } catch (error) {
//         console.error('Error fetching dashboard data:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
    
//     fetchDashboardData();
//   }, []);
  
//   // Fetch notifications
//   useEffect(() => {
//     const fetchNotifications = async () => {
//       try {
//         const response = await adminAPI.getNotifications();
//         if (response.data && response.data.success) {
//           setNotifications(response.data.data);
//           setUnreadCount(response.data.data.filter(n => !n.isRead).length);
//         }
//       } catch (error) {
//         console.error('Error fetching notifications:', error);
//         setNotifications([]);
//         setUnreadCount(0);
//       }
//     };
    
//     fetchNotifications();
//   }, []);
  
//   // Fetch users when filters change
//   useEffect(() => {
//     if (activeTab === 'users') {
//       fetchUsers();
//     }
//   }, [activeTab, roleFilter, searchTerm]);
  
//   // Fetch projects when filters change
//   useEffect(() => {
//     if (activeTab === 'projects') {
//       fetchProjects();
//     }
//   }, [activeTab, statusFilter, searchTerm]);
  
//   // Fetch approved projects when tab changes
//   useEffect(() => {
//     if (activeTab === 'approved-projects') {
//       fetchApprovedProjects();
//     }
//   }, [activeTab]);
  
//   // Fetch transactions when tab or filters change
//   useEffect(() => {
//     if (activeTab === 'transactions') {
//       fetchTransactions();
//     }
//   }, [activeTab, transactionTypeFilter]);
  
//   // Fetch wallets when tab or filters change
//   useEffect(() => {
//     if (activeTab === 'wallets') {
//       fetchWallets();
//     }
//   }, [activeTab, walletTypeFilter]);
  
//   // Fetch milestones when tab changes
//   useEffect(() => {
//     if (activeTab === 'milestones') {
//       fetchMilestones();
//     }
//   }, [activeTab]);

//   // Fetch Investors when tab changes
//   useEffect(() => {
//     if (activeTab === 'investors') {
//       fetchInvestors();
//     }
//   }, [activeTab]);

//   // --- FETCH FUNCTIONS ---

//   const fetchUsers = async () => {
//     setLoading(true);
//     try {
//       const params = {};
//       if (roleFilter !== 'all') {
//         params.role = roleFilter;
//       }
//       if (searchTerm) {
//         params.search = searchTerm;
//       }
      
//       const response = await adminAPI.getUsers(params);
      
//       if (response.data && response.data.success) {
//         setUsers(response.data.data.users || []);
//       } else {
//         setUsers([]);
//       }
//     } catch (error) {
//       console.error('Error fetching users:', error);
//       setUsers([]);
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   const fetchProjects = async () => {
//     setLoading(true);
//     try {
//       const params = {};
//       if (statusFilter !== 'all') {
//         params.status = statusFilter;
//       }
//       if (searchTerm) {
//         params.search = searchTerm;
//       }
      
//       const response = await adminAPI.getProjects(params);
      
//       if (response.data && response.data.success) {
//         setProjects(response.data.data.projects || []);
//       } else {
//         setProjects([]);
//       }
//     } catch (error) {
//       console.error('Error fetching projects:', error);
//       setProjects([]);
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   const fetchApprovedProjects = async () => {
//     setLoading(true);
//     try {
//       const response = await adminAPI.getApprovedProjects();
      
//       if (response.data && response.data.success) {
//         setApprovedProjects(response.data.data.projects || []);
//       } else {
//         setApprovedProjects([]);
//       }
//     } catch (error) {
//       console.error('Error fetching approved projects:', error);
//       setApprovedProjects([]);
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   const fetchTransactions = async () => {
//     setLoading(true);
//     try {
//       // Mock data for now
//       setTransactions([
//         {
//           _id: '1',
//           transactionId: 'TXN_12345678',
//           type: 'investment',
//           amount: 5000,
//           status: 'completed',
//           createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
//           fromUserId: { name: 'John Investor' },
//           toUserId: { name: 'Jane Creator' },
//           projectId: { title: 'Tech Startup' }
//         }
//       ]);
//     } catch (error) {
//       console.error('Error fetching transactions:', error);
//       setTransactions([]);
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   const fetchWallets = async () => {
//     setLoading(true);
//     try {
//        setWallets([
//            {
//              _id: 'wallet_123',
//              userId: { name: 'John', role: 'creator' },
//              balance: 15000,
//              totalReceived: 25000,
//              totalSent: 10000,
//              isActive: true,
//              createdAt: new Date()
//            }
//          ]);
//     } catch (error) {
//       console.error('Error fetching wallets:', error);
//       setWallets([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchMilestones = async () => {
//     setLoading(true);
//     try {
//         const response = await adminAPI.getMilestones({ status: 'pending' });
//         console.log('🟢 Milestones response:', response.data);
        
//         if (response.data && response.data.success) {
//             // FIX: Access .data.milestones specifically (Array)
//             const dataPayload = response.data.data;
//             const milestonesArray = dataPayload.milestones; 
            
//             console.log('🟢 Extracted Milestones Array:', milestonesArray);
//             setMilestoneRequests(milestonesArray || []);
//         } else {
//             console.log('🔴 API unsuccessful or empty');
//             setMilestoneRequests([]);
//         }
//     } catch (error) {
//         console.error('🔴 Error fetching milestones:', error);
//         setMilestoneRequests([]);
//     } finally {
//         setLoading(false);
//     }
//   };

//   const fetchInvestors = async () => {
//     setLoading(true);
//     try {
//         const response = await adminAPI.getInvestments();
//         if (response.data && response.data.success) {
//             setInvestors(response.data.data.investments || []);
//         } else {
//             setInvestors([]);
//         }
//     } catch (error) {
//         console.error('Error fetching investments:', error);
//         setInvestors([]);
//     } finally {
//         setLoading(false);
//     }
//   };
  
//   // --- HANDLERS ---
  
//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };
  
//   const handleViewProject = (project) => {
//     if (!project) return;
//     setSelectedProject(project);
//     setShowReviewModal(true);
//   };
  
//   const handleDistributeProfits = (project) => {
//     setProfitProject(project);
//     setShowProfitModal(true);
//   };

//   const handleProfitSubmit = async () => {
//     alert('Profits distributed successfully! Investors and Creator have been notified.');
//     fetchProjects();
//     if (activeTab === 'approved-projects') fetchApprovedProjects();
//     // Refresh dashboard stats
//     const response = await adminAPI.getDashboard();
//     setDashboardData(response.data.data);
//   };

//   const handleViewUser = (user) => {
//     setSelectedUser(user);
//     setShowUserModal(true);
//   };
  
//   const handleViewInvestments = (user) => {
//     setSelectedUserForInvestments(user);
//     setShowUserInvestmentsModal(true);
//   };
  
//   const handleViewWalletDetails = (wallet) => {
//     setSelectedWallet(wallet);
//     setShowWalletDetailsModal(true);
//   };
  
//   const handleEditUser = (user) => {
//     console.log('Edit user:', user);
//   };
  
//   const handleDeleteUser = (user) => {
//     if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
//       console.log('Delete user:', user);
//     }
//   };
  
//   const handleStatusUpdate = async (projectId, status, adminNotes = '') => {
//     try {
//       await adminAPI.updateProjectStatus(projectId, status, adminNotes);
      
//       if (status === 'rejected') {
//         alert(`Project has been rejected successfully.`);
//       } else if (status === 'approved') {
//         alert('Project has been approved successfully.');
//       }
      
//       fetchProjects();
//       if (activeTab === 'approved-projects') {
//         fetchApprovedProjects();
//       }
//       const dashboardResponse = await adminAPI.getDashboard();
//       setDashboardData(dashboardResponse.data.data);
//       setShowReviewModal(false);
//     } catch (error) {
//       console.error('Error updating project status:', error);
//       alert(`Error updating project status: ${error.message || 'Unknown error'}`);
//     }
//   };
  
//   const handleActivateProject = async (projectId) => {
//     try {
//       await adminAPI.activateProject(projectId);
//       alert('Project has been activated successfully.');
      
//       fetchProjects();
//       if (activeTab === 'approved-projects') {
//         fetchApprovedProjects();
//       }
//       const dashboardResponse = await adminAPI.getDashboard();
//       setDashboardData(dashboardResponse.data.data);
//     } catch (error) {
//       console.error('Error activating project:', error);
//       alert(`Error activating project: ${error.message || 'Unknown error'}`);
//     }
//   };

//   const handleApproveMilestone = async (request) => {
//     if (!window.confirm(`Are you sure you want to approve and release funds ($${request.amount})?`)) {
//       return;
//     }
//     try {
//       await adminAPI.approveMilestone(request._id);
//       alert('Funds released successfully! Project updated if all milestones done.');
//       // Refresh everything
//       const dashboardResponse = await adminAPI.getDashboard();
//       setDashboardData(dashboardResponse.data.data);
//       fetchMilestones();
//       fetchProjects();
//       fetchApprovedProjects();
//     } catch (error) {
//       console.error('Error approving milestone:', error);
//       alert('Failed to approve milestone.');
//     }
//   };

//   const handleRejectMilestone = async (request) => {
//     const feedback = prompt('Please enter rejection reason:');
//     if (!feedback) return;

//     try {
//       await adminAPI.rejectMilestone(request._id, { feedback });
//       alert('Milestone rejected successfully.');
//       fetchMilestones();
//     } catch (error) {
//       console.error('Error rejecting milestone:', error);
//       alert('Failed to reject milestone.');
//     }
//   };
  
//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     }).format(amount);
//   };
  
//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//     });
//   };
  
//   const getStatusClass = (status) => {
//     switch (status) {
//       case 'approved': return 'dashboard-status-approved';
//       case 'rejected': return 'dashboard-status-rejected';
//       case 'pending': return 'dashboard-status-pending';
//       case 'active': return 'dashboard-status-active';
//       case 'completed': return 'dashboard-status-completed';
//       case 'failed': return 'dashboard-status-failed';
//       case 'funding': return 'dashboard-status-funding';
//       default: return '';
//     }
//   };
  
//   const markAsRead = async (id) => {
//     try {
//       await adminAPI.markNotificationAsRead(id);
//       setNotifications(notifications.map(n => 
//         n._id === id ? { ...n, isRead: true } : n
//       ));
//       setUnreadCount(prev => prev - 1);
//     } catch (error) {
//       console.error('Error marking notification as read:', error);
//     }
//   };
  
//   const markAllAsRead = async () => {
//     try {
//       await adminAPI.markAllNotificationsAsRead();
//       setNotifications(notifications.map(n => ({ ...n, isRead: true })));
//       setUnreadCount(0);
//     } catch (error) {
//       console.error('Error marking all notifications as read:', error);
//     }
//   };
  
//   const renderTabContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return (
//           <DashboardTab 
//             key="dashboard-tab"
//             dashboardData={dashboardData}
//             formatCurrency={formatCurrency}
//             getStatusClass={getStatusClass}
//             formatDate={formatDate}
//           />
//         );

//       case 'projects':
//         return (
//           <div className="admin-section">
//             <div className="admin-section-header">
//               <h2 className="admin-section-title">Project Review</h2>
//               <div className="admin-filter-buttons">
//                 {['pending', 'approved', 'active', 'rejected', 'all'].map((status) => (
//                   <button
//                     key={status}
//                     className={`admin-filter-btn ${statusFilter === status ? 'active' : ''}`}
//                     onClick={() => setStatusFilter(status)}
//                   >
//                     {status.charAt(0).toUpperCase() + status.slice(1)}
//                   </button>
//                 ))}
//               </div>
//             </div>
            
//             {loading ? (
//               <div className="admin-loading">
//                 <div className="admin-spinner"></div>
//                 <p>Loading projects...</p>
//               </div>
//             ) : projects.length === 0 ? (
//               <div className="admin-no-projects">
//                 <FaProjectDiagram className="admin-no-projects-icon" />
//                 <h3>No projects found</h3>
//                 <p>No projects match selected filter</p>
//               </div>
//             ) : (
//               <div className="admin-projects-grid">
//                 {projects.map((project) => (
//                   <div key={project._id} className="admin-project-card">
//                     <div className="admin-project-card-header">
//                       <h3 className="admin-project-title">{project.title}</h3>
//                       <span className={`admin-project-status ${getStatusClass(project.status)}`}>
//                         {project.status}
//                       </span>
//                     </div>
//                     <div className="admin-project-card-body">
//                       <p className="admin-project-description">
//                         {project.description.substring(0, 120)}...
//                       </p>
//                       <div className="admin-project-meta">
//                         <div className="admin-project-meta-item">
//                           <span className="admin-meta-label">Category:</span>
//                           <span>{project.category}</span>
//                         </div>
//                         <div className="admin-project-meta-item">
//                           <span className="admin-meta-label">Creator:</span>
//                           <span>{project.creatorId?.name || 'Unknown'}</span>
//                         </div>
//                         <div className="admin-project-meta-item">
//                           <span className="admin-meta-label">Funding Goal:</span>
//                           <span>{formatCurrency(project.fundingGoal)}</span>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="admin-project-card-footer">
//                       <button 
//                         className="admin-btn admin-btn-primary"
//                         onClick={() => handleViewProject(project)}
//                       >
//                         <FaEye /> Review Project
//                       </button>
                      
//                       {project.status === 'completed' && (
//                         <button 
//                           className="admin-btn admin-btn-outline" 
//                           style={{ borderColor: '#10b981', color: '#10b981' }}
//                           onClick={() => handleDistributeProfits(project)}
//                         >
//                           <FaCalculator /> Distribute Profits
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         );
        
//         case 'approved-projects':
//           return (
//             <ApprovedProjectsTab 
//               approvedProjects={approvedProjects}
//               formatCurrency={formatCurrency}
//               formatDate={formatDate}
//               handleViewProject={handleViewProject}
//               onDistributeProfits={handleDistributeProfits}
//             />
//           );

//         case 'users':
//           return (
//             <UsersTab 
//               users={users}
//               formatCurrency={formatCurrency}
//               formatDate={formatDate}
//               handleViewUser={handleViewUser}
//               handleEditUser={handleEditUser}
//               handleDeleteUser={handleDeleteUser}
//               handleViewInvestments={handleViewInvestments}
//             />
//           );

//         case 'wallets':
//           return (
//             <WalletsTab 
//               wallets={wallets}
//               formatCurrency={formatCurrency}
//               formatDate={formatDate}
//               handleViewWalletDetails={handleViewWalletDetails}
//             />
//           );

//         case 'transactions':
//           return (
//             <TransactionsTab 
//               transactions={transactions}
//               formatCurrency={formatCurrency}
//               formatDate={formatDate}
//             />
//           );

//         case 'milestones':
//           return (
//             <MilestonesTab 
//               key="milestones-tab"
//               requests={milestoneRequests}
//               handleApprove={handleApproveMilestone}
//               handleReject={handleRejectMilestone}
//               formatCurrency={formatCurrency}
//               formatDate={formatDate}
//               getStatusClass={getStatusClass}
//             />
//           );

//         case 'investors':
//           return (
//             <InvestorsTab 
//               key="investors-tab"
//               investors={investors}
//               formatCurrency={formatCurrency}
//               formatDate={formatDate}
//               getStatusClass={getStatusClass}
//             />
//           );

//         case 'notifications':
//           return (
//             <NotificationsTab 
//               key="notifications-tab"
//               notifications={notifications}
//               markAsRead={markAsRead}
//               markAllAsRead={markAllAsRead}
//             />
//           );

//       default:
//         return <div className="admin-section"><p>Tab under construction</p></div>;
//     }
//   };

//   if (loading) {
//     return (
//       <div className="admin-dashboard-container">
//         <div className="flex items-center justify-center h-screen">
//           <div className="text-center">
//             <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading dashboard...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="admin-dashboard-container">
//       {/* Mobile Menu Button */}
//       <button 
//         className="admin-mobile-menu-btn" 
//         onClick={() => setSidebarOpen(!sidebarOpen)}
//       >
//         {sidebarOpen ? <FaClose /> : <FaBars />}
//       </button>
      
//       {/* Sidebar */}
//       <div className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
//         <div className="admin-sidebar-header">
//           <div className="admin-logo">
//             <div className="admin-avatar">
//               {user?.name?.charAt(0) || 'U'}
//             </div>
//             <div>
//               <h2>{user?.name || 'User'}</h2>
//               <p>Administrator</p>
//             </div>
//           </div>
//         </div>
        
//         <nav>
//           <ul className="admin-nav-menu">
//             {[
//               { id: 'dashboard', icon: <FaHome />, label: 'Dashboard' },
//               { id: 'projects', icon: <FaProjectDiagram />, label: 'Projects' },
//               { id: 'approved-projects', icon: <FaCheckCircle />, label: 'Approved Projects' },
//               { id: 'milestones', icon: <FaRocket />, label: 'Milestones' },
//               { id: 'users', icon: <FaUsers />, label: 'Users' },
//               { id: 'investors', icon: <FaDollarSign />, label: 'Investors' }, // ADDED INVESTORS TAB
//               { id: 'wallets', icon: <FaWallet />, label: 'Wallets' },
//               { id: 'transactions', icon: <FaSearch />, label: 'Transactions' },
//               { id: 'notifications', icon: <FaBell />, label: 'Notifications' },
//             ].map((item) => (
//               <li key={`nav-${item.id}`} className="admin-nav-item">
//                 <button
//                   onClick={() => {
//                     setActiveTab(item.id);
//                     setSidebarOpen(false);
//                   }}
//                   className={`admin-nav-link ${activeTab === item.id ? 'active' : ''}`}
//                 >
//                   {item.icon}
//                   {item.label}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </nav>
        
//         <div className="admin-sidebar-footer">
//           <button className="admin-nav-link">
//             <FaCog />
//             Settings
//           </button>
//           <button className="admin-nav-link" onClick={handleLogout}>
//             <FaSignOutAlt />
//             Logout
//           </button>
//         </div>
//       </div>
      
//       {/* Main Content */}
//       <div className="admin-main-content">
//         <div className="admin-header">
//           <h1>Admin Dashboard</h1>
//           <div className="admin-header-actions">
//             {/* FIX: Added searchInputFocused logic to div */}
//             <div className={`admin-search-box ${searchInputFocused ? 'focused' : ''}`}>
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 onFocus={() => setSearchInputFocused(true)}
//                 onBlur={() => setSearchInputFocused(false)}
//               />
//               <FaSearch />
//             </div>
            
//             <div 
//               ref={notificationRef}
//               className={`admin-notification-bell ${showNotifications ? 'active' : ''}`}
//               onClick={() => setShowNotifications(!showNotifications)}
//             >
//               <FaBell />
//               {unreadCount > 0 && (
//                 <span className="admin-notification-badge">{unreadCount}</span>
//               )}

//               {showNotifications && (
//                 <div className="admin-notification-dropdown">
//                   <div className="admin-notification-header">
//                     <h3>Notifications</h3>
//                     {unreadCount > 0 && (
//                       <button onClick={(e) => {
//                         e.stopPropagation();
//                         markAllAsRead();
//                       }} className="admin-btn admin-btn-primary">
//                         Mark all as read
//                       </button>
//                     )}
//                   </div>
                  
//                   {notifications.length === 0 ? (
//                     <div className="admin-notification-item">
//                       <div className="admin-notification-message">No notifications</div>
//                     </div>
//                   ) : (
//                     notifications.map(notification => (
//                       <div key={`notification-${notification._id}`} className="admin-notification-item">
//                         <div className="admin-notification-title">{notification.title}</div>
//                         <div className="admin-notification-message">{notification.message}</div>
//                         <div className="admin-notification-time">
//                           {new Date(notification.createdAt).toLocaleString()}
//                         </div>
//                         {!notification.isRead && (
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               markAsRead(notification._id);
//                             }}
//                             className="admin-btn admin-btn-primary"
//                           >
//                             Mark as read
//                           </button>
//                         )}
//                       </div>
//                     ))
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
        
//         {/* Tab Content */}
//         {renderTabContent()}
//       </div>
      
//       {/* Project Review Modal */}
//       {showReviewModal && selectedProject && (
//         <ProjectReviewModal 
//           project={selectedProject}
//           onClose={() => setShowReviewModal(false)}
//           onStatusUpdate={handleStatusUpdate}
//           onActivateProject={handleActivateProject}
//           onDistributeProfits={handleDistributeProfits}
//         />
//       )}
      
//       {/* User Details Modal */}
//       {showUserModal && selectedUser && (
//         <UserDetailsModal 
//           user={selectedUser}
//           onClose={() => setShowUserModal(false)}
//         />
//       )}
      
//       {/* User Investments Modal */}
//       {showUserInvestmentsModal && selectedUserForInvestments && (
//         <UserInvestmentsModal 
//           user={selectedUserForInvestments}
//           onClose={() => setShowUserInvestmentsModal(false)}
//         />
//       )}
      
//       {/* Wallet Details Modal */}
//       {showWalletDetailsModal && selectedWallet && (
//         <div className="admin-modal-overlay">
//           <div className="admin-modal">
//             <div className="admin-modal-header">
//               <h2>Wallet Details</h2>
//               <button 
//                 className="admin-modal-close"
//                 onClick={() => setShowWalletDetailsModal(false)}
//               >
//                 <FaClose />
//               </button>
//             </div>
//             <div className="admin-modal-body">
//               <div className="admin-wallet-details">
//                 <div className="admin-wallet-info">
//                   <div className="admin-info-row">
//                     <span className="admin-info-label">Wallet ID:</span>
//                     <span className="admin-info-value">{selectedWallet._id}</span>
//                   </div>
//                   <div className="admin-info-row">
//                     <span className="admin-info-label">Owner:</span>
//                     <span className="admin-info-value">
//                       {selectedWallet.userId?.name} ({selectedWallet.userId?.email})
//                     </span>
//                   </div>
//                   <div className="admin-info-row">
//                     <span className="admin-info-label">Role:</span>
//                     <span className="admin-info-value">{selectedWallet.userId?.role}</span>
//                   </div>
//                   <div className="admin-info-row">
//                     <span className="admin-info-label">Status:</span>
//                     <span className={`admin-info-value ${selectedWallet.isActive ? 'admin-status-active' : 'admin-status-inactive'}`}>
//                       {selectedWallet.isActive ? 'Active' : 'Inactive'}
//                     </span>
//                   </div>
//                   <div className="admin-info-row">
//                     <span className="admin-info-label">Created:</span>
//                     <span className="admin-info-value">{formatDate(selectedWallet.createdAt)}</span>
//                   </div>
//                 </div>
                
//                 <div className="admin-wallet-balance-card">
//                   <h3>Current Balance</h3>
//                   <div className="admin-wallet-balance-amount">
//                     {formatCurrency(selectedWallet.balance)}
//                   </div>
//                 </div>
//               </div>
              
//               <div className="admin-modal-actions">
//                 <button 
//                   className="admin-btn admin-btn-outline"
//                   onClick={() => setShowWalletDetailsModal(false)}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* NEW PROFIT DISTRIBUTION MODAL */}
//       {showProfitModal && profitProject && (
//         <ProfitDistributionModal 
//           project={profitProject}
//           onClose={() => {
//             setShowProfitModal(false);
//             setProfitProject(null);
//           }}
//           onSuccess={handleProfitSubmit}
//           formatCurrency={formatCurrency}
//         />
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;


// src/components/dashboard/AdminDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminAPI } from '../services/api';
import ProjectReviewModal from '../components/admin/ProjectReviewModal';
import UserDetailsModal from '../components/admin/UserDetailsModal';
import UserInvestmentsModal from '../components/admin/UserInvestmentsModal';
import ApprovedProjectsTab from './ApprovedProjectsTab';

// Icons
import { 
  FaHome, FaUsers, FaProjectDiagram, FaDollarSign, 
  FaBell, FaCog, FaSignOutAlt, FaSearch, FaFilter, FaEllipsisV,
  FaCheck, FaTimes, FaEye, FaUserCheck, FaUserTimes, FaUserClock,
  FaBars, FaTimes as FaClose, FaUserEdit, FaTrash, FaDownload,
  FaCalendarAlt, FaArrowUp, FaArrowDown, FaExclamationTriangle,
  FaWallet, FaCheckCircle, FaCalculator, FaRocket, FaInfoCircle
} from 'react-icons/fa';
import './AdminDashboard.css';

// --- MODAL COMPONENT: Profit Distribution ---
const ProfitDistributionModal = ({ project, onClose, onSuccess, formatCurrency }) => {
  const [totalRevenue, setTotalRevenue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!totalRevenue || isNaN(totalRevenue) || parseFloat(totalRevenue) <= 0) {
      setError('Please enter a valid revenue amount');
      return;
    }

    setLoading(true);
    try {
      await adminAPI.distributeMarketSales(project._id, { totalRevenue: parseFloat(totalRevenue) });
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Profit distribution error:', err);
      setError(err.response?.data?.message || 'Failed to distribute');
    } finally {
      setLoading(false);
    }
  };

  // Calculate Preview
  const revenue = parseFloat(totalRevenue) || 0;
  const initialCost = project.fundingGoal || 0; 
  const netProfit = revenue > initialCost ? revenue - initialCost : 0;
  const creatorShare = netProfit > 0 ? netProfit * 0.5 : 0;
  const investorShare = netProfit > 0 ? netProfit * 0.5 : 0;
  const investorPayout = initialCost + investorShare;

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal" style={{ maxWidth: '600px' }}>
        <div className="admin-modal-header">
          <h2>Distribute Market Earnings</h2>
          <button className="admin-modal-close" onClick={onClose}>
            <FaClose />
          </button>
        </div>
        <div className="admin-modal-body">
          <p style={{ marginBottom: '20px', color: '#666' }}>
            Distribute earnings for <strong>{project.title}</strong>. 
            <br/><span style={{fontWeight: 'bold'}}>Note:</span> If revenue is less than initial funding, investors will be refunded and you receive nothing.
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                Total Revenue / Sales ($)
              </label>
              <div className="input-with-icon">
                 <FaDollarSign className="input-icon" />
                 <input
                    type="number"
                    className="admin-form-input"
                    value={totalRevenue}
                    onChange={(e) => setTotalRevenue(e.target.value)}
                    placeholder="e.g. 5000"
                    style={{ paddingLeft: '35px' }}
                    required
                  />
              </div>
            </div>

            {error && <div className="admin-error-message" style={{ color: 'red', marginBottom: '15px', padding: '10px', background: '#fee2e2', borderRadius: '4px' }}>{error}</div>}

            {/* PREVIEW TABLE */}
            {revenue > 0 && (
                <div className="admin-info-box" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '20px', borderRadius: '8px', marginBottom: '25px' }}>
                    <h4 style={{ marginTop: 0, marginBottom: '15px', borderBottom: '2px solid #ddd', paddingBottom: '10px' }}>Distribution Preview</h4>
                    
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '1.05em'}}>
                        <span>Total Revenue:</span>
                        <strong style={{color: '#10b981'}}>+ {formatCurrency(revenue)}</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '1.05em'}}>
                        <span>Initial Investment Cost:</span>
                        <strong style={{color: '#ef4444'}}>- {formatCurrency(initialCost)}</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px', marginTop: '15px', fontSize: '1.1em', borderTop: '1px dashed #ccc', paddingTop: '10px'}}>
                        <span><strong>Net Profit:</strong></span>
                        <strong style={{color: netProfit > 0 ? '#2563eb' : '#ef4444'}}>{formatCurrency(netProfit)}</strong>
                    </div>

                    {netProfit > 0 ? (
                        <>
                            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', paddingLeft: '20px', borderLeft: '3px solid #3b82f6'}}>
                                <span>Creator Share (50%):</span>
                                <strong style={{color: '#2563eb'}}>+ {formatCurrency(creatorShare)}</strong>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px', paddingLeft: '20px', borderLeft: '3px solid #8b5cf6'}}>
                                <span>Investors Profit Share (50%):</span>
                                <strong style={{color: '#8b5cf6'}}>+ {formatCurrency(investorShare)}</strong>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '15px', fontSize: '1em', color: '#555', paddingTop: '10px', borderTop: '1px solid #eee' }}>
                                <span>Investors Receive Back:</span>
                                <strong>{formatCurrency(initialCost + investorShare)} (Principal + Profit)</strong>
                            </div>
                        </>
                    ) : (
                         <div style={{textAlign: 'center', color: '#ef4444', marginTop: '10px'}}>
                             🚫 Loss Detected 🚫
                             <div style={{marginTop: '5px'}}>Investors will be refunded: {formatCurrency(initialCost)}</div>
                             <div>You will receive: $0</div>
                         </div>
                    )}
                </div>
            )}

            <div className="admin-modal-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" className="admin-btn admin-btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="admin-btn admin-btn-primary" disabled={loading || netProfit <= 0} style={{ minWidth: '160px' }}>
                {loading ? 'Processing...' : 'Distribute Earnings'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- TAB COMPONENTS ---

// 1. DASHBOARD TAB
const DashboardTab = ({ dashboardData, formatCurrency, getStatusClass, formatDate }) => {
  if (!dashboardData) return null;
  return (
    <div className="admin-section">
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-card-header">
            <div className="admin-stat-card-title">Total Projects</div>
            <div className="admin-stat-card-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
              <FaProjectDiagram />
            </div>
          </div>
          <div className="admin-stat-card-value">{dashboardData.stats?.totalProjects || 0}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card-header">
            <div className="admin-stat-card-title">Pending Review</div>
            <div className="admin-stat-card-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
              <FaUserClock />
            </div>
          </div>
          <div className="admin-stat-card-value">{dashboardData.projectStats?.pending || 0}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card-header">
            <div className="admin-stat-card-title">Total Users</div>
            <div className="admin-stat-card-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
              <FaUsers />
            </div>
          </div>
          <div className="admin-stat-card-value">{dashboardData.stats?.totalUsers || 0}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card-header">
            <div className="admin-stat-card-title">Total Funds</div>
            <div className="admin-stat-card-icon" style={{ background: 'rgba(139, 92, 246, 0.1)', color: 'var(--secondary)' }}>
              <FaDollarSign />
            </div>
          </div>
          <div className="admin-stat-card-value">{formatCurrency(dashboardData.financialOverview?.totalFundsRaised || 0)}</div>
        </div>
      </div>
      
      {/* Recent Activities */}
      <div className="admin-section">
        <h2 className="admin-section-title">Recent Activities</h2>
        <div className="admin-tab-content">
          <div className="admin-recent-activities">
            <div className="admin-activity-section">
              <h3>Recent Projects</h3>
              <div className="admin-activity-list">
                {dashboardData.recentActivities?.projects?.map(project => (
                  <div key={project._id} className="admin-activity-item">
                    <div className="admin-activity-title">{project.title}</div>
                    <div className="admin-activity-meta">
                      <span className={`admin-project-status ${getStatusClass(project.status)}`}>
                        {project.status}
                      </span>
                      <span>{formatDate(project.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="admin-activity-section">
              <h3>Recent Investments</h3>
              <div className="admin-activity-list">
                {dashboardData.recentActivities?.investments?.map(investment => (
                  <div key={investment._id} className="admin-activity-item">
                    <div className="admin-activity-title">
                      {investment.projectId?.title || 'Unknown Project'}
                    </div>
                    <div className="admin-activity-meta">
                      <span>{formatCurrency(investment.amount)}</span>
                      <span className={`admin-project-status ${getStatusClass(investment.status)}`}>
                        {investment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. USERS TAB
const UsersTab = ({ users, formatCurrency, formatDate, handleViewUser, handleEditUser, handleDeleteUser, handleViewInvestments }) => {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Users Management</h2>
        <div className="admin-filter-buttons">
          {['all', 'user', 'creator', 'investor', 'admin'].map((role) => (
            <button
              key={role}
              className={`admin-filter-btn ${role === 'all' ? 'active' : ''}`}
              onClick={() => {}} // Filter logic handled in parent effect
            >
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="admin-users-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Projects</th>
              <th>Investments</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td className="admin-user-name">
                  <div className="admin-user-avatar">
                    {user.name?.charAt(0)}
                  </div>
                  <span>{user.name}</span>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={`admin-role-badge admin-role-${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>{user.projectsCount || 0}</td>
                <td>{user.investmentsCount || 0}</td>
                <td>{formatDate(user.createdAt)}</td>
                <td>
                  <span className={`admin-status-badge ${user.isActive ? 'admin-status-active' : 'admin-status-inactive'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="admin-actions">
                  <button 
                    className="admin-action-btn"
                    onClick={() => handleViewUser(user)}
                    title="View Details"
                  >
                    <FaEye />
                  </button>
                  {user.role === 'investor' && (
                    <button 
                      className="admin-action-btn"
                      onClick={() => handleViewInvestments(user)}
                      title="View Investments"
                    >
                      <FaDollarSign />
                    </button>
                  )}
                  <button 
                    className="admin-action-btn"
                    onClick={() => handleEditUser(user)}
                    title="Edit User"
                  >
                    <FaUserEdit />
                  </button>
                  <button 
                    className="admin-action-btn admin-action-delete"
                    onClick={() => handleDeleteUser(user)}
                    title="Delete User"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 3. INVESTORS TAB
const InvestorsTab = ({ investors, formatCurrency, getStatusClass, formatDate }) => {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Investments Overview</h2>
        <div className="dashboard-badge">{investors.length} Investments</div>
      </div>
      <div className="admin-investors-table-container">
        <table className="admin-investors-table">
          <thead>
            <tr>
              <th>Investor Name</th>
              <th>Project</th>
              <th>Amount Invested</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {investors.length > 0 ? investors.map(inv => (
              <tr key={inv._id}>
                <td className="admin-user-name">
                  <div className="admin-user-avatar" style={{ width: '30px', height: '30px', fontSize: '12px' }}>
                    {inv.investorId?.name?.charAt(0)}
                  </div>
                  <span>{inv.investorId?.name}</span>
                </td>
                <td>
                  <span style={{ fontWeight: '500' }}>
                    {inv.projectId?.title}
                  </span>
                </td>
                <td style={{ color: '#10b981', fontWeight: 'bold' }}>
                  {formatCurrency(inv.amount)}
                </td>
                <td>{formatDate(inv.createdAt)}</td>
                <td>
                  <span className={`admin-status-badge ${getStatusClass(inv.status)}`}>
                    {inv.status}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: '#888' }}>
                  No investments found yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 4. MILESTONES TAB (UPDATED)
const MilestonesTab = ({ requests, handleApprove, handleReject, formatCurrency, formatDate, getStatusClass }) => {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Pending Milestone Releases</h2>
        <div style={{ fontSize: '0.9em', color: '#666', marginTop: '5px' }}>
            <FaInfoCircle style={{ marginRight: '5px' }} />
            Funds can only be released when Project Funding Goal is fully met.
        </div>
      </div>
      <div className="admin-milestone-requests">
        {requests && requests.length > 0 ? (
          requests.map((request) => {
            // Safety Check
            const project = request.project;
            const fundingGoal = project?.fundingGoal || 0;
            const currentFunding = project?.currentFunding || 0;
            const isGoalMet = currentFunding >= fundingGoal;
            const mIndex = request.milestoneIndex !== undefined ? request.milestoneIndex + 1 : '?';
            
            return (
              <div key={request._id} className="admin-milestone-request-card">
                <div className="admin-milestone-request-header">
                  <h3 className="admin-milestone-request-title">
                    {project?.title} - Milestone {mIndex}
                  </h3>
                  {/* GOAL STATUS INDICATOR */}
                  <span style={{ fontSize: '0.8em', marginLeft: '10px', color: isGoalMet ? '#10b981' : '#f59e0b' }}>
                    {isGoalMet ? '✅ Goal Met' : `⚠️ Goal: $${currentFunding} / $${fundingGoal}`}
                  </span>
                  <span className={`admin-status-badge ${getStatusClass(request.status)}`}>
                    {request.status}
                  </span>
                </div>
                <div className="admin-milestone-request-body">
                  <p><strong>Creator Notes:</strong> {request.description || 'No notes'}</p>
                  <div className="admin-milestone-request-amount">
                    Amount to Release: {formatCurrency(request.amount)}
                  </div>
                  {!isGoalMet && (
                      <div style={{ color: '#ef4444', marginTop: '10px', fontWeight: 'bold', padding: '5px', background: '#fee2e2', borderRadius: '4px' }}>
                          Funds cannot be released. Funding Goal (${fundingGoal}) is not yet reached (Current: ${currentFunding}).
                      </div>
                  )}
                </div>
                <div className="admin-milestone-request-footer">
                  <div className="admin-milestone-request-date">
                    Submitted: {formatDate(request.createdAt)}
                  </div>
                  <div className="admin-milestone-request-actions">
                    {request.status === 'pending' && (
                        <button 
                          className="admin-btn admin-btn-primary admin-btn-sm"
                          onClick={() => handleApprove(request)}
                          disabled={!isGoalMet}
                          style={{ opacity: isGoalMet ? 1 : 0.5, cursor: isGoalMet ? 'pointer' : 'not-allowed' }}
                          title={isGoalMet ? 'Release Funds' : 'Funding Goal Not Met'}
                        >
                          <FaCheck /> Approve
                        </button>
                    )}
                    {request.status === 'pending' && (
                        <button 
                          className="admin-btn admin-btn-outline admin-btn-sm"
                          style={{ borderColor: '#ef4444', color: '#ef4444' }}
                          onClick={() => handleReject(request)}
                        >
                          <FaTimes /> Reject
                        </button>
                    )}
                    {request.status === 'approved' && (
                        <span className="admin-status-badge">Funds Released</span>
                    )}
                    {request.status === 'rejected' && (
                        <span className="admin-status-badge" style={{background: '#fee2e2', color: '#991b1b'}}>Rejected</span>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="admin-no-projects">
            <p>No pending milestone requests.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// 5. TRANSACTIONS TAB
const TransactionsTab = ({ transactions, formatCurrency, formatDate }) => {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Transactions</h2>
      </div>
      {transactions && transactions.length > 0 ? (
        <div className="admin-transactions-table-container">
          <table className="admin-transactions-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t._id}>
                  <td>{t.transactionId?.substring(0, 8)}...</td>
                  <td>{formatDate(t.createdAt)}</td>
                  <td>
                    <span className={`admin-transaction-type admin-type-${t.type}`}>
                      {t.type.replace(/_/g, ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className={t.amount > 0 ? 'positive' : 'negative'}>
                    {t.amount > 0 ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                  <td>
                    <span className={`admin-status-badge ${getStatusClass(t.status)}`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="admin-empty-state">
          <FaDollarSign className="admin-empty-state-icon" />
          <h3>No Transactions Found</h3>
          <p>There are no transactions in system yet.</p>
        </div>
      )}
    </div>
  );
};

// 6. WALLET TAB
const WalletsTab = ({ wallets, formatCurrency, formatDate, handleViewWalletDetails }) => {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Wallet Management</h2>
      </div>
      {wallets && wallets.length > 0 ? (
        <div className="admin-wallets-table-container">
          <table className="admin-wallets-table">
            <thead>
              <tr>
                <th>Wallet ID</th>
                <th>Owner</th>
                <th>Type</th>
                <th>Balance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {wallets.map(wallet => (
                <tr key={wallet._id}>
                  <td>{wallet._id?.substring(0, 8)}...</td>
                  <td>
                    <div className="admin-user-name">
                      <div className="admin-user-avatar">
                        {wallet.userId?.name?.charAt(0)}
                      </div>
                      <span>{wallet.userId?.name || 'Unknown'}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`admin-role-badge admin-role-${wallet.userId?.role || 'user'}`}>
                      {wallet.userId?.role || 'user'}
                    </span>
                  </td>
                  <td className="admin-wallet-balance">
                    {formatCurrency(wallet.balance)}
                  </td>
                  <td>
                    <span className={`admin-status-badge ${wallet.isActive ? 'admin-status-active' : 'admin-status-inactive'}`}>
                      {wallet.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="admin-actions">
                    <button 
                      className="admin-action-btn"
                      onClick={() => handleViewWalletDetails(wallet)}
                      title="View Wallet Details"
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="admin-empty-state">
          <FaWallet className="admin-empty-state-icon" />
          <h3>No Wallets Found</h3>
          <p>There are no wallets in system yet.</p>
        </div>
      )}
    </div>
  );
};

// 7. NOTIFICATIONS TAB
const NotificationsTab = ({ notifications, markAsRead, markAllAsRead }) => {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Notifications</h2>
        <div className="dashboard-badge">{notifications.length} Notifications</div>
      </div>
      <div className="admin-notifications-list">
        {notifications.length > 0 ? (
          notifications.map(notification => (
            <div 
              key={notification._id} 
              className={`admin-notification-item ${!notification.isRead ? 'unread' : ''}`}
            >
              <div className="admin-notification-header">
                <div className="admin-notification-title">{notification.title}</div>
                <div className="admin-notification-time">
                  {new Date(notification.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="admin-notification-message">
                {notification.message}
              </div>
              {notification.type === 'project_rejected' && notification.data?.adminNotes && (
                <div className="admin-notification-reason">
                  <strong>Reason:</strong> {notification.data.adminNotes}
                </div>
              )}
              <div className="admin-notification-actions">
                <button 
                  className="admin-btn admin-btn-sm admin-btn-primary"
                  onClick={() => markAsRead(notification._id)}
                >
                  Mark as Read
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="admin-empty-state">
            <FaBell className="admin-empty-state-icon" />
            <h3>No Notifications</h3>
            <p>You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // State Variables
  const [dashboardData, setDashboardData] = useState(null);
  const [projects, setProjects] = useState([]);
  const [approvedProjects, setApprovedProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [investors, setInvestors] = useState([]); // NEW STATE
  const [transactions, setTransactions] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [roleFilter, setRoleFilter] = useState('all');
  const [walletTypeFilter, setWalletTypeFilter] = useState('all');
  const [transactionTypeFilter, setTransactionTypeFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedUserForInvestments, setSelectedUserForInvestments] = useState(null);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showUserInvestmentsModal, setShowUserInvestmentsModal] = useState(false);
  const [showWalletDetailsModal, setShowWalletDetailsModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchInputFocused, setSearchInputFocused] = useState(false);
  const [showProfitModal, setShowProfitModal] = useState(false);
  const [profitProject, setProfitProject] = useState(null);
  const [milestoneRequests, setMilestoneRequests] = useState([]);
  const notificationRef = useRef(null);

  // --- HANDLERS ---

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setShowReviewModal(true);
  };

  const handleDistributeProfits = (project) => {
    setProfitProject(project);
    setShowProfitModal(true);
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const handleViewInvestments = (user) => {
    setSelectedUserForInvestments(user);
    setShowUserInvestmentsModal(true);
  };

  const handleViewWalletDetails = (wallet) => {
    setSelectedWallet(wallet);
    setShowWalletDetailsModal(true);
  };

  const handleEditUser = (user) => {
    console.log('Edit user:', user);
  };

  const handleDeleteUser = (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      console.log('Delete user:', user);
    }
  };

  const handleApproveMilestone = async (request) => {
    if (!window.confirm(`Are you sure you want to approve and release funds ($${request.amount})?`)) return;
    try {
      await adminAPI.approveMilestone(request._id);
      alert('Funds released successfully!');
      fetchMilestones();
      fetchDashboardData();
      fetchProjects();
    } catch (error) {
      console.error('Error approving milestone:', error);
      alert('Failed to approve milestone.');
    }
  };

  const handleRejectMilestone = async (request) => {
    const feedback = prompt('Please enter rejection reason:');
    if (!feedback) return;
    try {
      await adminAPI.rejectMilestone(request._id, { feedback });
      alert('Milestone rejected successfully.');
      fetchMilestones();
    } catch (error) {
      console.error('Error rejecting milestone:', error);
      alert('Failed to reject milestone.');
    }
  };

  const handleSubmitMarketSales = async () => {
    alert('Market sales processed successfully!');
    fetchDashboardData();
    setShowProfitModal(false);
  };

  const handleStatusUpdate = async (projectId, status, adminNotes = '') => {
    try {
      await adminAPI.updateProjectStatus(projectId, status, adminNotes);
      
      if (status === 'rejected') {
        alert(`Project has been rejected successfully.`);
      } else if (status === 'approved') {
        alert('Project has been approved successfully.');
      }
      
      fetchProjects();
      fetchApprovedProjects();
      fetchDashboardData();
      setShowReviewModal(false);
    } catch (error) {
      console.error('Error updating project status:', error);
      alert(`Error updating project status: ${error.message || 'Unknown error'}`);
    }
  };

  const handleActivateProject = async (projectId) => {
    try {
      await adminAPI.activateProject(projectId);
      alert('Project has been activated successfully.');
      
      fetchProjects();
      fetchApprovedProjects();
      fetchDashboardData();
    } catch (error) {
      console.error('Error activating project:', error);
      alert(`Error activating project: ${error.message || 'Unknown error'}`);
    }
  };

  // Helper Functions
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    return dateString ? new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }) : 'N/A';
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'dashboard-status-active';
      case 'completed': return 'dashboard-status-completed';
      case 'pending': return 'dashboard-status-pending';
      case 'failed': return 'dashboard-status-failed';
      case 'rejected': return 'dashboard-status-rejected';
      case 'funding': return 'dashboard-status-funding';
      default: return '';
    }
  };

  const markAsRead = async (id) => {
    try {
      await adminAPI.markNotificationAsRead(id);
      setNotifications(notifications.map(n => 
        n._id === id ? { ...n, isRead: true } : n
      ));
      setUnreadCount(prev => prev - 1);
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await adminAPI.markAllNotificationsAsRead();
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  // --- FETCH FUNCTIONS ---

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDashboard();
      console.log('Dashboard data:', response.data);
      setDashboardData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getProjects({ status: statusFilter, search: searchTerm });
      if (response.data && response.data.success) {
        setProjects(response.data.data.projects || []);
      } else {
        setProjects([]);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchApprovedProjects = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getApprovedProjects();
      if (response.data && response.data.success) {
        setApprovedProjects(response.data.data.projects || []);
      } else {
        setApprovedProjects([]);
      }
    } catch (error) {
      console.error('Error fetching approved projects:', error);
      setApprovedProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = {};
      if (roleFilter !== 'all') params.role = roleFilter;
      if (searchTerm) params.search = searchTerm;

      const response = await adminAPI.getUsers(params);
      
      if (response.data && response.data.success) {
        setUsers(response.data.data.users || []);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchInvestors = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getInvestments();
      if (response.data && response.data.success) {
        setInvestors(response.data.data.investments || []);
      } else {
        setInvestors([]);
      }
    } catch (error) {
      console.error('Error fetching investors:', error);
      setInvestors([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchWallets = async () => {
    setLoading(true);
    try {
       const response = await adminAPI.getWallets();
       if (response.data && response.data.success) {
           setWallets(response.data.data.wallets || []);
       } else {
           setWallets([]);
       }
    } catch (error) {
      console.error('Error fetching wallets:', error);
      setWallets([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getTransactions({ type: transactionTypeFilter });
      if (response.data && response.data.success) {
        setTransactions(response.data.data.transactions || []);
      } else {
        setTransactions([]);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMilestones = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getMilestones({ status: 'pending' });
      console.log('Milestones response:', response.data);
      
      if (response.data && response.data.success) {
        const dataPayload = response.data.data;
        const milestonesArray = dataPayload.milestones || dataPayload || [];
        setMilestoneRequests(milestonesArray);
      } else {
        setMilestoneRequests([]);
      }
    } catch (error) {
      console.error('Error fetching milestones:', error);
      setMilestoneRequests([]);
    } finally {
      setLoading(false);
    }
  };

  // --- EFFECTS ---

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    const fetchNotifications = async () => {
      const response = await adminAPI.getNotifications();
      if (response.data && response.data.success) {
        setNotifications(response.data.data);
        setUnreadCount(response.data.data.filter(n => !n.isRead).length);
      } else {
        setNotifications([]);
        setUnreadCount(0);
      }
    };
    fetchNotifications();
  }, []);

  // Tab-Specific Fetches
  useEffect(() => {
    if (activeTab === 'projects') fetchProjects();
  }, [activeTab, statusFilter, searchTerm]);

  useEffect(() => {
    if (activeTab === 'approved-projects') fetchApprovedProjects();
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
  }, [activeTab, roleFilter, searchTerm]);

  useEffect(() => {
    if (activeTab === 'investors') fetchInvestors();
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'wallets') fetchWallets();
  }, [activeTab, walletTypeFilter]);

  useEffect(() => {
    if (activeTab === 'transactions') fetchTransactions();
  }, [activeTab, transactionTypeFilter]);

  useEffect(() => {
    if (activeTab === 'milestones') fetchMilestones();
  }, [activeTab]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target) &&
        !event.target.closest('.admin-notification-dropdown')
      ) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // --- RENDER TAB CONTENT ---
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardTab 
            key="dashboard-tab"
            dashboardData={dashboardData}
            formatCurrency={formatCurrency}
            getStatusClass={getStatusClass}
            formatDate={formatDate}
          />
        );

      case 'projects':
        return (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2 className="admin-section-title">Project Review</h2>
              <div className="admin-filter-buttons">
                {['pending', 'approved', 'active', 'rejected', 'all'].map((status) => (
                  <button
                    key={status}
                    className={`admin-filter-btn ${statusFilter === status ? 'active' : ''}`}
                    onClick={() => setStatusFilter(status)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            {loading ? (
              <div className="admin-loading">
                <div className="admin-spinner"></div>
                <p>Loading projects...</p>
              </div>
            ) : projects.length === 0 ? (
              <div className="admin-no-projects">
                <FaProjectDiagram className="admin-no-projects-icon" />
                <h3>No projects found</h3>
                <p>No projects match selected filter</p>
              </div>
            ) : (
              <div className="admin-projects-grid">
                {projects.map(project => (
                  <div key={project._id} className="admin-project-card">
                    <div className="admin-project-card-header">
                      <h3 className="admin-project-title">{project.title}</h3>
                      <span className={`admin-project-status ${getStatusClass(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="admin-project-card-body">
                      <p className="admin-project-description">
                        {project.description.substring(0, 120)}...
                      </p>
                      <div className="admin-project-meta">
                        <div className="admin-project-meta-item">
                          <span className="admin-meta-label">Category:</span>
                          <span>{project.category}</span>
                        </div>
                        <div className="admin-project-meta-item">
                          <span className="admin-meta-label">Creator:</span>
                          <span>{project.creatorId?.name || 'Unknown'}</span>
                        </div>
                        <div className="admin-project-meta-item">
                          <span className="admin-meta-label">Funding Goal:</span>
                          <span>{formatCurrency(project.fundingGoal)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="admin-project-card-footer">
                      <button 
                        className="admin-btn admin-btn-primary"
                        onClick={() => handleViewProject(project)}
                      >
                        <FaEye /> Review Project
                      </button>
                      
                      {project.status === 'completed' && (
                        <button 
                          className="admin-btn admin-btn-outline" 
                          style={{ borderColor: '#10b981', color: '#10b981' }}
                          onClick={() => handleDistributeProfits(project)}
                        >
                          <FaCalculator /> Distribute Profits
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
        
        case 'approved-projects':
          return (
            <ApprovedProjectsTab 
              approvedProjects={approvedProjects}
              formatCurrency={formatCurrency}
              formatDate={formatDate}
              handleViewProject={handleViewProject}
              onDistributeProfits={handleDistributeProfits}
            />
          );

      case 'users':
        return (
          <UsersTab 
            key="users-tab"
            users={users}
            formatCurrency={formatCurrency}
            formatDate={formatDate}
            handleViewUser={handleViewUser}
            handleEditUser={handleEditUser}
            handleDeleteUser={handleDeleteUser}
            handleViewInvestments={handleViewInvestments}
          />
        );

      case 'investors':
        return (
            <InvestorsTab 
              key="investors-tab"
              investors={investors}
              formatCurrency={formatCurrency}
              getStatusClass={getStatusClass}
              formatDate={formatDate}
            />
        );

      case 'wallets':
        return (
          <WalletsTab 
            key="wallets-tab"
            wallets={wallets}
            formatCurrency={formatCurrency}
            formatDate={formatDate}
            handleViewWalletDetails={handleViewWalletDetails}
          />
        );

      case 'transactions':
        return (
          <TransactionsTab 
            key="transactions-tab"
            transactions={transactions}
            formatCurrency={formatCurrency}
            formatDate={formatDate}
          />
        );

      case 'milestones':
        return (
          <MilestonesTab 
            key="milestones-tab"
            requests={milestoneRequests}
            handleApprove={handleApproveMilestone}
            handleReject={handleRejectMilestone}
            formatCurrency={formatCurrency}
            formatDate={formatDate}
            getStatusClass={getStatusClass}
          />
        );

      case 'notifications':
        return (
          <NotificationsTab 
            key="notifications-tab"
            notifications={notifications}
            markAsRead={markAsRead}
            markAllAsRead={markAllAsRead}
          />
        );

      default:
        return <div className="admin-section"><p>Tab under construction</p></div>;
    }
  };

  // Loading State
  if (loading && !dashboardData) { // Only show full screen loader on initial mount
    return (
      <div className="admin-dashboard-container">
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      <button className="admin-mobile-menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? <FaClose /> : <FaBars />}
      </button>

      <div className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <div className="admin-avatar">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <h2>{user?.name || 'User'}</h2>
              <p>Administrator</p>
            </div>
          </div>
        </div>

        <nav>
          <ul className="admin-nav-menu">
            {[
              { id: 'dashboard', icon: <FaHome />, label: 'Dashboard' },
              { id: 'projects', icon: <FaProjectDiagram />, label: 'Projects' },
              { id: 'approved-projects', icon: <FaCheckCircle />, label: 'Approved Projects' },
              { id: 'milestones', icon: <FaRocket />, label: 'Milestones' },
              { id: 'users', icon: <FaUsers />, label: 'Users' },
              { id: 'investors', icon: <FaDollarSign />, label: 'Investors' },
              { id: 'wallets', icon: <FaWallet />, label: 'Wallets' },
              { id: 'transactions', icon: <FaSearch />, label: 'Transactions' },
              { id: 'notifications', icon: <FaBell />, label: 'Notifications' },
            ].map((item) => (
              <li key={`nav-${item.id}`} className="admin-nav-item">
                <button
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`admin-nav-link ${activeTab === item.id ? 'active' : ''}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="admin-sidebar-footer">
          <button key="settings-btn" className="admin-nav-link"><FaCog /> Settings</button>
          <button key="logout-btn" className="admin-nav-link" onClick={handleLogout}><FaSignOutAlt /> Logout</button>
        </div>
      </div>

      <div className="admin-main-content">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <div className="admin-header-actions">
            <div className={`admin-search-box ${searchInputFocused ? 'focused' : ''}`}>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setSearchInputFocused(true)}
                onBlur={() => setSearchInputFocused(false)}
              />
              <FaSearch />
            </div>

            <div
              ref={notificationRef}
              className={`admin-notification-bell ${showNotifications ? 'active' : ''}`}
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <FaBell />
              {unreadCount > 0 && (
                <span className="admin-notification-badge">{unreadCount}</span>
              )}

              {showNotifications && (
                <div className="admin-notification-dropdown">
                  <div className="admin-notification-header">
                    <h3>Notifications</h3>
                    {unreadCount > 0 && (
                      <button onClick={(e) => {
                        e.stopPropagation();
                        markAllAsRead();
                      }} className="admin-btn admin-btn-primary">
                        Mark all as read
                      </button>
                    )}
                  </div>

                  {notifications.length === 0 ? (
                    <div key="no-notifications-dropdown" className="admin-notification-item">
                      <div className="admin-notification-message">No notifications</div>
                    </div>
                  ) : (
                    notifications.map(notification => (
                      <div key={`notification-${notification._id}`} className="admin-notification-item">
                        <div className="admin-notification-title">{notification.title}</div>
                        <div className="admin-notification-message">{notification.message}</div>
                        {notification.type === 'project_rejected' && notification.data?.adminNotes && (
                          <div className="admin-notification-reason">
                            <strong>Reason:</strong> {notification.data.adminNotes}
                          </div>
                        )}
                        <div className="admin-notification-time">
                          {new Date(notification.createdAt).toLocaleString()}
                        </div>
                        {!notification.isRead && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              markAsRead(notification._id);
                            }}
                            className="admin-btn admin-btn-primary"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {renderTabContent()}
      </div>

      {/* Modals */}
      {showReviewModal && selectedProject && (
        <ProjectReviewModal 
          project={selectedProject}
          onClose={() => setShowReviewModal(false)}
          onStatusUpdate={handleStatusUpdate}
          onActivateProject={handleActivateProject}
          onDistributeProfits={handleDistributeProfits}
        />
      )}

      {showUserModal && selectedUser && (
        <UserDetailsModal 
          user={selectedUser}
          onClose={() => setShowUserModal(false)}
        />
      )}

      {showUserInvestmentsModal && selectedUserForInvestments && (
        <UserInvestmentsModal 
          user={selectedUserForInvestments}
          onClose={() => setShowUserInvestmentsModal(false)}
        />
      )}

      {showWalletDetailsModal && selectedWallet && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>Wallet Details</h2>
              <button 
                className="admin-modal-close"
                onClick={() => setShowWalletDetailsModal(false)}
              >
                <FaClose />
              </button>
            </div>
            <div className="admin-modal-body">
              <div className="admin-wallet-details">
                <div className="admin-wallet-info">
                  <div className="admin-info-row">
                    <span className="admin-info-label">Wallet ID:</span>
                    <span className="admin-info-value">{selectedWallet._id}</span>
                  </div>
                  <div className="admin-info-row">
                    <span className="admin-info-label">Owner:</span>
                    <span className="admin-info-value">
                      {selectedWallet.userId?.name} ({selectedWallet.userId?.email})
                    </span>
                  </div>
                  <div className="admin-info-row">
                    <span className="admin-info-label">Role:</span>
                    <span className="admin-info-value">{selectedWallet.userId?.role}</span>
                  </div>
                  <div className="admin-info-row">
                    <span className="admin-info-label">Status:</span>
                    <span className={`admin-info-value ${selectedWallet.isActive ? 'admin-status-active' : 'admin-status-inactive'}`}>
                      {selectedWallet.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="admin-modal-actions">
              <button className="admin-btn admin-btn-outline" onClick={() => setShowWalletDetailsModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Market Sales Modal */}
      {showProfitModal && profitProject && (
        <ProfitDistributionModal 
          project={profitProject}
          onClose={() => {
            setShowProfitModal(false);
            setProfitProject(null);
          }}
          onSuccess={handleSubmitMarketSales}
          formatCurrency={formatCurrency}
        />
      )}
    </div>
  );
};

export default AdminDashboard;