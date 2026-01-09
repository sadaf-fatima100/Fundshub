// // // // // // // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // // // // // // import { FaTimes, FaTrash, FaEdit, FaDollarSign, FaCalendarAlt, FaUsers, FaChartLine, FaCheckCircle, FaClock, FaExclamationTriangle, FaSpinner } from 'react-icons/fa';
// // // // // // // // // // // // // // import { projectAPI } from '../../services/api';
// // // // // // // // // // // // // // import './ProjectDetails.css';

// // // // // // // // // // // // // // const ProjectDetails = ({ project, onClose, onDelete }) => {
// // // // // // // // // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // // // // // // // // //   const [error, setError] = useState(null);

// // // // // // // // // // // // // //   const handleDelete = async () => {
// // // // // // // // // // // // // //     if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
// // // // // // // // // // // // // //       setLoading(true);
// // // // // // // // // // // // // //       try {
// // // // // // // // // // // // // //         await projectAPI.delete(project._id);
// // // // // // // // // // // // // //         onDelete(project._id); // Notify parent component about deletion
// // // // // // // // // // // // // //         onClose(); // Close the modal
// // // // // // // // // // // // // //       } catch (error) {
// // // // // // // // // // // // // //         console.error('Error deleting project:', error);
// // // // // // // // // // // // // //         setError('Failed to delete project. Please try again.');
// // // // // // // // // // // // // //       } finally {
// // // // // // // // // // // // // //         setLoading(false);
// // // // // // // // // // // // // //       }
// // // // // // // // // // // // // //     }
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // // // // // // //       style: 'currency',
// // // // // // // // // // // // // //       currency: 'USD',
// // // // // // // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // // // // // // //     }).format(amount);
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // // // // // // //       year: 'numeric',
// // // // // // // // // // // // // //       month: 'long',
// // // // // // // // // // // // // //       day: 'numeric',
// // // // // // // // // // // // // //     });
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   const getStatusClass = (status) => {
// // // // // // // // // // // // // //     switch (status) {
// // // // // // // // // // // // // //       case 'active': return 'project-status-active';
// // // // // // // // // // // // // //       case 'completed': return 'project-status-completed';
// // // // // // // // // // // // // //       case 'pending': return 'project-status-pending';
// // // // // // // // // // // // // //       case 'failed': return 'project-status-failed';
// // // // // // // // // // // // // //       case 'funding': return 'project-status-funding';
// // // // // // // // // // // // // //       default: return '';
// // // // // // // // // // // // // //     }
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   const getStatusIcon = (status) => {
// // // // // // // // // // // // // //     switch (status) {
// // // // // // // // // // // // // //       case 'active': return <FaChartLine />;
// // // // // // // // // // // // // //       case 'completed': return <FaCheckCircle />;
// // // // // // // // // // // // // //       case 'pending': return <FaClock />;
// // // // // // // // // // // // // //       case 'failed': return <FaExclamationTriangle />;
// // // // // // // // // // // // // //       case 'funding': return <FaDollarSign />;
// // // // // // // // // // // // // //       default: return <FaClock />;
// // // // // // // // // // // // // //     }
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   return (
// // // // // // // // // // // // // //     <div className="project-details-overlay">
// // // // // // // // // // // // // //       <div className="project-details-modal">
// // // // // // // // // // // // // //         <div className="project-details-header">
// // // // // // // // // // // // // //           <h2>Project Details</h2>
// // // // // // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // // // // // //             <FaTimes />
// // // // // // // // // // // // // //           </button>
// // // // // // // // // // // // // //         </div>

// // // // // // // // // // // // // //         {error && (
// // // // // // // // // // // // // //           <div className="error-message">
// // // // // // // // // // // // // //             {error}
// // // // // // // // // // // // // //           </div>
// // // // // // // // // // // // // //         )}

// // // // // // // // // // // // // //         <div className="project-details-content">
// // // // // // // // // // // // // //           <div className="project-details-section">
// // // // // // // // // // // // // //             <div className="project-title-section">
// // // // // // // // // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // // // // // // // // //               <div className="project-status-container">
// // // // // // // // // // // // // //                 {getStatusIcon(project.status)}
// // // // // // // // // // // // // //                 <span className={`project-status ${getStatusClass(project.status)}`}>
// // // // // // // // // // // // // //                   {project.status}
// // // // // // // // // // // // // //                 </span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // //             <p className="project-description">{project.description}</p>
// // // // // // // // // // // // // //             <div className="project-meta">
// // // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // // //                 <FaCalendarAlt />
// // // // // // // // // // // // // //                 <span>Created: {formatDate(project.createdAt)}</span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // // //                 <FaCalendarAlt />
// // // // // // // // // // // // // //                 <span>End Date: {formatDate(project.duration?.endDate)}</span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // // //                 <FaDollarSign />
// // // // // // // // // // // // // //                 <span>Funding Goal: {formatCurrency(project.fundingGoal)}</span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // // //                 <FaDollarSign />
// // // // // // // // // // // // // //                 <span>Current Funding: {formatCurrency(project.currentFunding)}</span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // // //                 <FaUsers />
// // // // // // // // // // // // // //                 <span>Investors: {project.investorsCount || 0}</span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // // //                 <span>Category: {project.category}</span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // //           </div>

// // // // // // // // // // // // // //           <div className="project-details-section">
// // // // // // // // // // // // // //             <h4>Funding Progress</h4>
// // // // // // // // // // // // // //             <div className="progress-container">
// // // // // // // // // // // // // //               <div className="progress-bar">
// // // // // // // // // // // // // //                 <div 
// // // // // // // // // // // // // //                   className="progress-fill" 
// // // // // // // // // // // // // //                   style={{ width: `${project.progress}%` }}
// // // // // // // // // // // // // //                 ></div>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //               <div className="progress-stats">
// // // // // // // // // // // // // //                 <span className="progress-percentage">{project.progress}% funded</span>
// // // // // // // // // // // // // //                 <span className="progress-amount">
// // // // // // // // // // // // // //                   {formatCurrency(project.currentFunding)} of {formatCurrency(project.fundingGoal)}
// // // // // // // // // // // // // //                 </span>
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // //           </div>

// // // // // // // // // // // // // //           {project.milestones && project.milestones.length > 0 && (
// // // // // // // // // // // // // //             <div className="project-details-section">
// // // // // // // // // // // // // //               <h4>Milestones</h4>
// // // // // // // // // // // // // //               <div className="milestones-list">
// // // // // // // // // // // // // //                 {project.milestones.map((milestone, index) => (
// // // // // // // // // // // // // //                   <div key={index} className="milestone-item">
// // // // // // // // // // // // // //                     <div className="milestone-header">
// // // // // // // // // // // // // //                       <h5>{milestone.title}</h5>
// // // // // // // // // // // // // //                       <div className="milestone-status-container">
// // // // // // // // // // // // // //                         {getStatusIcon(milestone.status)}
// // // // // // // // // // // // // //                         <span className={`milestone-status ${getStatusClass(milestone.status)}`}>
// // // // // // // // // // // // // //                           {milestone.status}
// // // // // // // // // // // // // //                         </span>
// // // // // // // // // // // // // //                       </div>
// // // // // // // // // // // // // //                     </div>
// // // // // // // // // // // // // //                     <p className="milestone-description">{milestone.description}</p>
// // // // // // // // // // // // // //                     <div className="milestone-meta">
// // // // // // // // // // // // // //                       <div className="meta-item">
// // // // // // // // // // // // // //                         <FaDollarSign />
// // // // // // // // // // // // // //                         <span>Amount: {formatCurrency(milestone.amount)}</span>
// // // // // // // // // // // // // //                       </div>
// // // // // // // // // // // // // //                       <div className="meta-item">
// // // // // // // // // // // // // //                         <FaCalendarAlt />
// // // // // // // // // // // // // //                         <span>Estimated: {formatDate(milestone.estimatedCompletion)}</span>
// // // // // // // // // // // // // //                       </div>
// // // // // // // // // // // // // //                       {milestone.actualCompletion && (
// // // // // // // // // // // // // //                         <div className="meta-item">
// // // // // // // // // // // // // //                           <FaCalendarAlt />
// // // // // // // // // // // // // //                           <span>Completed: {formatDate(milestone.actualCompletion)}</span>
// // // // // // // // // // // // // //                         </div>
// // // // // // // // // // // // // //                       )}
// // // // // // // // // // // // // //                     </div>
// // // // // // // // // // // // // //                   </div>
// // // // // // // // // // // // // //                 ))}
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // //           )}

// // // // // // // // // // // // // //           {project.media && (project.media.images?.length > 0 || project.media.documents?.length > 0) && (
// // // // // // // // // // // // // //             <div className="project-details-section">
// // // // // // // // // // // // // //               <h4>Project Media</h4>
// // // // // // // // // // // // // //               <div className="media-section">
// // // // // // // // // // // // // //                 {project.media.images && project.media.images.length > 0 && (
// // // // // // // // // // // // // //                   <div className="media-subsection">
// // // // // // // // // // // // // //                     <h5>Images ({project.media.images.length})</h5>
// // // // // // // // // // // // // //                     <div className="media-grid">
// // // // // // // // // // // // // //                       {project.media.images.map((image, index) => (
// // // // // // // // // // // // // //                         <div key={index} className="media-item">
// // // // // // // // // // // // // //                           <div className="media-placeholder">
// // // // // // // // // // // // // //                             <span>📷</span>
// // // // // // // // // // // // // //                           </div>
// // // // // // // // // // // // // //                           <span className="media-name">Image {index + 1}</span>
// // // // // // // // // // // // // //                         </div>
// // // // // // // // // // // // // //                       ))}
// // // // // // // // // // // // // //                     </div>
// // // // // // // // // // // // // //                   </div>
// // // // // // // // // // // // // //                 )}
// // // // // // // // // // // // // //                 {project.media.documents && project.media.documents.length > 0 && (
// // // // // // // // // // // // // //                   <div className="media-subsection">
// // // // // // // // // // // // // //                     <h5>Documents ({project.media.documents.length})</h5>
// // // // // // // // // // // // // //                     <div className="document-list">
// // // // // // // // // // // // // //                       {project.media.documents.map((doc, index) => (
// // // // // // // // // // // // // //                         <div key={index} className="document-item">
// // // // // // // // // // // // // //                           <span>📄</span>
// // // // // // // // // // // // // //                           <span>Document {index + 1}</span>
// // // // // // // // // // // // // //                         </div>
// // // // // // // // // // // // // //                       ))}
// // // // // // // // // // // // // //                     </div>
// // // // // // // // // // // // // //                   </div>
// // // // // // // // // // // // // //                 )}
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // //           )}

// // // // // // // // // // // // // //           <div className="project-details-actions">
// // // // // // // // // // // // // //             {project.status === 'pending' && (
// // // // // // // // // // // // // //               <button 
// // // // // // // // // // // // // //                 className="delete-btn" 
// // // // // // // // // // // // // //                 onClick={handleDelete}
// // // // // // // // // // // // // //                 disabled={loading}
// // // // // // // // // // // // // //               >
// // // // // // // // // // // // // //                 {loading ? (
// // // // // // // // // // // // // //                   <>
// // // // // // // // // // // // // //                     <FaSpinner className="spinner" />
// // // // // // // // // // // // // //                     Deleting...
// // // // // // // // // // // // // //                   </>
// // // // // // // // // // // // // //                 ) : (
// // // // // // // // // // // // // //                   <>
// // // // // // // // // // // // // //                     <FaTrash />
// // // // // // // // // // // // // //                     Delete Project
// // // // // // // // // // // // // //                   </>
// // // // // // // // // // // // // //                 )}
// // // // // // // // // // // // // //               </button>
// // // // // // // // // // // // // //             )}
// // // // // // // // // // // // // //             <button className="close-btn-secondary" onClick={onClose}>
// // // // // // // // // // // // // //               Close
// // // // // // // // // // // // // //             </button>
// // // // // // // // // // // // // //           </div>
// // // // // // // // // // // // // //         </div>
// // // // // // // // // // // // // //       </div>
// // // // // // // // // // // // // //     </div>
// // // // // // // // // // // // // //   );
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // export default ProjectDetails;










// // // // // // // // // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // // // // // // import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaUser, FaExternalLinkAlt, FaArrowUp, FaArrowDown } from 'react-icons/fa';
// // // // // // // // // // // // // import { projectAPI, investorAPI } from '../../services/api';
// // // // // // // // // // // // // import './ProjectDetails.css';

// // // // // // // // // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // // // // // // // // //   const [projectDetails, setProjectDetails] = useState(null);
// // // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // // //   const [investmentAmount, setInvestmentAmount] = useState('');
// // // // // // // // // // // // //   const [investing, setInvesting] = useState(false);
  
// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     if (project) {
// // // // // // // // // // // // //       fetchProjectDetails();
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   }, [project]);
  
// // // // // // // // // // // // //   const fetchProjectDetails = async () => {
// // // // // // // // // // // // //     setLoading(true);
// // // // // // // // // // // // //     try {
// // // // // // // // // // // // //       // If we already have the full project object, use it
// // // // // // // // // // // // //       if (project.description && project.creatorId) {
// // // // // // // // // // // // //         setProjectDetails(project);
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         // Otherwise fetch the full details
// // // // // // // // // // // // //         const response = await projectAPI.getById(project._id);
// // // // // // // // // // // // //         if (response.data && response.data.success) {
// // // // // // // // // // // // //           setProjectDetails(response.data.data);
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     } catch (error) {
// // // // // // // // // // // // //       console.error('Error fetching project details:', error);
// // // // // // // // // // // // //     } finally {
// // // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   };
  
// // // // // // // // // // // // //   const handleInvest = async () => {
// // // // // // // // // // // // //     if (!investmentAmount || isNaN(investmentAmount) || parseFloat(investmentAmount) <= 0) {
// // // // // // // // // // // // //       alert('Please enter a valid investment amount');
// // // // // // // // // // // // //       return;
// // // // // // // // // // // // //     }
    
// // // // // // // // // // // // //     setInvesting(true);
// // // // // // // // // // // // //     try {
// // // // // // // // // // // // //       const investmentData = {
// // // // // // // // // // // // //         projectId: project._id,
// // // // // // // // // // // // //         amount: parseFloat(investmentAmount),
// // // // // // // // // // // // //         investmentType: 'equity',
// // // // // // // // // // // // //         expectedReturn: 20 // Default expected return
// // // // // // // // // // // // //       };
      
// // // // // // // // // // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // // // // //         alert('Investment successful!');
// // // // // // // // // // // // //         setInvestmentAmount('');
// // // // // // // // // // // // //         // Refresh project details
// // // // // // // // // // // // //         fetchProjectDetails();
        
// // // // // // // // // // // // //         // If onInvest callback is provided, call it
// // // // // // // // // // // // //         if (onInvest) {
// // // // // // // // // // // // //           onInvest(project._id, parseFloat(investmentAmount));
// // // // // // // // // // // // //         }
// // // // // // // // // // // // //       } else {
// // // // // // // // // // // // //         alert('Investment failed: ' + (response.data?.message || 'Unknown error'));
// // // // // // // // // // // // //       }
// // // // // // // // // // // // //     } catch (error) {
// // // // // // // // // // // // //       console.error('Error making investment:', error);
// // // // // // // // // // // // //       alert('Investment failed: ' + (error.response?.data?.message || error.message || 'Unknown error'));
// // // // // // // // // // // // //     } finally {
// // // // // // // // // // // // //       setInvesting(false);
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   };
  
// // // // // // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // // // // // //       style: 'currency',
// // // // // // // // // // // // //       currency: 'USD',
// // // // // // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // // // // // //     }).format(amount);
// // // // // // // // // // // // //   };
  
// // // // // // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // // // // // //       year: 'numeric',
// // // // // // // // // // // // //       month: 'short',
// // // // // // // // // // // // //       day: 'numeric',
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };
  
// // // // // // // // // // // // //   const fundingProgress = projectDetails ? 
// // // // // // // // // // // // //     (projectDetails.currentFunding / projectDetails.fundingGoal) * 100 : 0;
  
// // // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // // // // //         <div className="project-details-modal loading">
// // // // // // // // // // // // //           <div className="spinner"></div>
// // // // // // // // // // // // //           <p>Loading project details...</p>
// // // // // // // // // // // // //         </div>
// // // // // // // // // // // // //       </div>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }
  
// // // // // // // // // // // // //   if (!projectDetails) {
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // // // // // //           <p>Failed to load project details</p>
// // // // // // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // // // // // //         </div>
// // // // // // // // // // // // //       </div>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   }
  
// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <div className="project-details-modal-overlay" onClick={onClose}>
// // // // // // // // // // // // //       <div className="project-details-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // // // // // //         <div className="modal-header">
// // // // // // // // // // // // //           <h2>{projectDetails.title}</h2>
// // // // // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // // // // //             <FaTimes />
// // // // // // // // // // // // //           </button>
// // // // // // // // // // // // //         </div>
        
// // // // // // // // // // // // //         <div className="modal-content">
// // // // // // // // // // // // //           <div className="project-header">
// // // // // // // // // // // // //             <div className="project-status">
// // // // // // // // // // // // //               <span className={`status-badge status-${projectDetails.status}`}>
// // // // // // // // // // // // //                 {projectDetails.status}
// // // // // // // // // // // // //               </span>
// // // // // // // // // // // // //             </div>
// // // // // // // // // // // // //             <div className="project-category">{projectDetails.category}</div>
// // // // // // // // // // // // //           </div>
          
// // // // // // // // // // // // //           <div className="project-description">
// // // // // // // // // // // // //             <h3>Description</h3>
// // // // // // // // // // // // //             <p>{projectDetails.description}</p>
// // // // // // // // // // // // //           </div>
          
// // // // // // // // // // // // //           <div className="project-funding">
// // // // // // // // // // // // //             <h3>Funding Information</h3>
// // // // // // // // // // // // //             <div className="funding-stats">
// // // // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.fundingGoal)}</div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // // // //                 <div className="funding-label">Current Funding</div>
// // // // // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.currentFunding)}</div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // // // //                 <div className="funding-label">Progress</div>
// // // // // // // // // // // // //                 <div className="funding-value">{fundingProgress.toFixed(2)}%</div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             </div>
            
// // // // // // // // // // // // //             <div className="funding-bar">
// // // // // // // // // // // // //               <div 
// // // // // // // // // // // // //                 className="funding-progress" 
// // // // // // // // // // // // //                 style={{ width: `${fundingProgress}%` }}
// // // // // // // // // // // // //               ></div>
// // // // // // // // // // // // //             </div>
// // // // // // // // // // // // //           </div>
          
// // // // // // // // // // // // //           <div className="project-meta">
// // // // // // // // // // // // //             <h3>Project Details</h3>
// // // // // // // // // // // // //             <div className="meta-grid">
// // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // //                 <div className="meta-icon"><FaUser /></div>
// // // // // // // // // // // // //                 <div>
// // // // // // // // // // // // //                   <div className="meta-label">Creator</div>
// // // // // // // // // // // // //                   <div className="meta-value">{projectDetails.creatorId?.name || 'Unknown'}</div>
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // //                 <div className="meta-icon"><FaCalendarAlt /></div>
// // // // // // // // // // // // //                 <div>
// // // // // // // // // // // // //                   <div className="meta-label">Created</div>
// // // // // // // // // // // // //                   <div className="meta-value">{formatDate(projectDetails.createdAt)}</div>
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // // //                 <div className="meta-icon"><FaProjectDiagram /></div>
// // // // // // // // // // // // //                 <div>
// // // // // // // // // // // // //                   <div className="meta-label">Backers</div>
// // // // // // // // // // // // //                   <div className="meta-value">{projectDetails.backers || 0}</div>
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             </div>
// // // // // // // // // // // // //           </div>
          
// // // // // // // // // // // // //           {/* Investment Section */}
// // // // // // // // // // // // //           {onInvest && (
// // // // // // // // // // // // //             <div className="investment-section">
// // // // // // // // // // // // //               <h3>Invest in this Project</h3>
// // // // // // // // // // // // //               <div className="investment-form">
// // // // // // // // // // // // //                 <div className="form-group">
// // // // // // // // // // // // //                   <label htmlFor="investment-amount">Investment Amount (USD)</label>
// // // // // // // // // // // // //                   <input
// // // // // // // // // // // // //                     type="number"
// // // // // // // // // // // // //                     id="investment-amount"
// // // // // // // // // // // // //                     value={investmentAmount}
// // // // // // // // // // // // //                     onChange={(e) => setInvestmentAmount(e.target.value)}
// // // // // // // // // // // // //                     placeholder="Enter amount"
// // // // // // // // // // // // //                     min="1"
// // // // // // // // // // // // //                   />
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //                 <button 
// // // // // // // // // // // // //                   className="invest-btn"
// // // // // // // // // // // // //                   onClick={handleInvest}
// // // // // // // // // // // // //                   disabled={investing || !investmentAmount}
// // // // // // // // // // // // //                 >
// // // // // // // // // // // // //                   {investing ? 'Processing...' : 'Invest Now'}
// // // // // // // // // // // // //                 </button>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             </div>
// // // // // // // // // // // // //           )}
          
// // // // // // // // // // // // //           {/* Project Links */}
// // // // // // // // // // // // //           <div className="project-links">
// // // // // // // // // // // // //             <h3>External Links</h3>
// // // // // // // // // // // // //             {projectDetails.website && (
// // // // // // // // // // // // //               <a href={projectDetails.website} target="_blank" rel="noopener noreferrer">
// // // // // // // // // // // // //                 <FaExternalLinkAlt /> Visit Website
// // // // // // // // // // // // //               </a>
// // // // // // // // // // // // //             )}
// // // // // // // // // // // // //           </div>
// // // // // // // // // // // // //         </div>
// // // // // // // // // // // // //       </div>
// // // // // // // // // // // // //     </div>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default ProjectDetails;










// // // // // // // // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // // // // // import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaUser, FaExternalLinkAlt } from 'react-icons/fa';
// // // // // // // // // // // // import { projectAPI, investorAPI } from '../../services/api';
// // // // // // // // // // // // import './ProjectDetails.css';

// // // // // // // // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // // // // // // // //   const [projectDetails, setProjectDetails] = useState(null);
// // // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // // //   const [investmentAmount, setInvestmentAmount] = useState('');
// // // // // // // // // // // //   const [investing, setInvesting] = useState(false);
  
// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     if (project) {
// // // // // // // // // // // //       fetchProjectDetails();
// // // // // // // // // // // //     }
// // // // // // // // // // // //   }, [project]);
  
// // // // // // // // // // // //   const fetchProjectDetails = async () => {
// // // // // // // // // // // //     setLoading(true);
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       // If we already have the full project object, use it
// // // // // // // // // // // //       if (project.description && project.creatorId) {
// // // // // // // // // // // //         setProjectDetails(project);
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         // Otherwise fetch the full details
// // // // // // // // // // // //         const response = await projectAPI.getById(project._id || project.id);
// // // // // // // // // // // //         if (response.data && response.data.success) {
// // // // // // // // // // // //           setProjectDetails(response.data.data.project || response.data.data);
// // // // // // // // // // // //         }
// // // // // // // // // // // //       }
// // // // // // // // // // // //     } catch (error) {
// // // // // // // // // // // //       console.error('Error fetching project details:', error);
// // // // // // // // // // // //     } finally {
// // // // // // // // // // // //       setLoading(false);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   };
  
// // // // // // // // // // // //   const handleInvest = async () => {
// // // // // // // // // // // //     if (!investmentAmount || isNaN(investmentAmount) || parseFloat(investmentAmount) <= 0) {
// // // // // // // // // // // //       alert('Please enter a valid investment amount');
// // // // // // // // // // // //       return;
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     setInvesting(true);
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       const projectId = projectDetails._id || projectDetails.id || project._id || project.id;
// // // // // // // // // // // //       const investmentData = {
// // // // // // // // // // // //         projectId,
// // // // // // // // // // // //         amount: parseFloat(investmentAmount),
// // // // // // // // // // // //         investmentType: 'equity',
// // // // // // // // // // // //         expectedReturn: 20 // Default expected return
// // // // // // // // // // // //       };
      
// // // // // // // // // // // //       console.log('Making investment with data:', investmentData);
// // // // // // // // // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // // // //         alert('Investment successful!');
// // // // // // // // // // // //         setInvestmentAmount('');
// // // // // // // // // // // //         // Refresh project details
// // // // // // // // // // // //         fetchProjectDetails();
        
// // // // // // // // // // // //         // If onInvest callback is provided, call it
// // // // // // // // // // // //         if (onInvest) {
// // // // // // // // // // // //           onInvest(projectId, parseFloat(investmentAmount));
// // // // // // // // // // // //         }
// // // // // // // // // // // //       } else {
// // // // // // // // // // // //         alert('Investment failed: ' + (response.data?.message || 'Unknown error'));
// // // // // // // // // // // //       }
// // // // // // // // // // // //     } catch (error) {
// // // // // // // // // // // //       console.error('Error making investment:', error);
// // // // // // // // // // // //       alert('Investment failed: ' + (error.response?.data?.message || error.message || 'Unknown error'));
// // // // // // // // // // // //     } finally {
// // // // // // // // // // // //       setInvesting(false);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   };
  
// // // // // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // // // // //       style: 'currency',
// // // // // // // // // // // //       currency: 'USD',
// // // // // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // // // // //     }).format(amount);
// // // // // // // // // // // //   };
  
// // // // // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // // // // //       year: 'numeric',
// // // // // // // // // // // //       month: 'short',
// // // // // // // // // // // //       day: 'numeric',
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };
  
// // // // // // // // // // // //   const fundingProgress = projectDetails && projectDetails.fundingGoal && projectDetails.currentFunding ? 
// // // // // // // // // // // //     (projectDetails.currentFunding / projectDetails.fundingGoal) * 100 : 0;
  
// // // // // // // // // // // //   if (loading) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // // // //         <div className="project-details-modal loading">
// // // // // // // // // // // //           <div className="spinner"></div>
// // // // // // // // // // // //           <p>Loading project details...</p>
// // // // // // // // // // // //         </div>
// // // // // // // // // // // //       </div>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }
  
// // // // // // // // // // // //   if (!projectDetails) {
// // // // // // // // // // // //     return (
// // // // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // // // // //           <p>Failed to load project details</p>
// // // // // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // // // // //         </div>
// // // // // // // // // // // //       </div>
// // // // // // // // // // // //     );
// // // // // // // // // // // //   }
  
// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <div className="project-details-modal-overlay" onClick={onClose}>
// // // // // // // // // // // //       <div className="project-details-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // // // // //         <div className="modal-header">
// // // // // // // // // // // //           <h2>{projectDetails.title}</h2>
// // // // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // // // //             <FaTimes />
// // // // // // // // // // // //           </button>
// // // // // // // // // // // //         </div>
        
// // // // // // // // // // // //         <div className="modal-content">
// // // // // // // // // // // //           <div className="project-header">
// // // // // // // // // // // //             <div className="project-status">
// // // // // // // // // // // //               <span className={`status-badge status-${projectDetails.status}`}>
// // // // // // // // // // // //                 {projectDetails.status}
// // // // // // // // // // // //               </span>
// // // // // // // // // // // //             </div>
// // // // // // // // // // // //             <div className="project-category">{projectDetails.category}</div>
// // // // // // // // // // // //           </div>
          
// // // // // // // // // // // //           <div className="project-description">
// // // // // // // // // // // //             <h3>Description</h3>
// // // // // // // // // // // //             <p>{projectDetails.description}</p>
// // // // // // // // // // // //           </div>
          
// // // // // // // // // // // //           <div className="project-funding">
// // // // // // // // // // // //             <h3>Funding Information</h3>
// // // // // // // // // // // //             <div className="funding-stats">
// // // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.fundingGoal)}</div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // // //                 <div className="funding-label">Current Funding</div>
// // // // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.currentFunding)}</div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // // //                 <div className="funding-label">Progress</div>
// // // // // // // // // // // //                 <div className="funding-value">{fundingProgress.toFixed(2)}%</div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //             </div>
            
// // // // // // // // // // // //             <div className="funding-bar">
// // // // // // // // // // // //               <div 
// // // // // // // // // // // //                 className="funding-progress" 
// // // // // // // // // // // //                 style={{ width: `${fundingProgress}%` }}
// // // // // // // // // // // //               ></div>
// // // // // // // // // // // //             </div>
// // // // // // // // // // // //           </div>
          
// // // // // // // // // // // //           <div className="project-meta">
// // // // // // // // // // // //             <h3>Project Details</h3>
// // // // // // // // // // // //             <div className="meta-grid">
// // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // //                 <div className="meta-icon"><FaUser /></div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <div className="meta-label">Creator</div>
// // // // // // // // // // // //                   <div className="meta-value">{projectDetails.creatorId?.name || 'Unknown'}</div>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // //                 <div className="meta-icon"><FaCalendarAlt /></div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <div className="meta-label">Created</div>
// // // // // // // // // // // //                   <div className="meta-value">{formatDate(projectDetails.createdAt)}</div>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // // //                 <div className="meta-icon"><FaProjectDiagram /></div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <div className="meta-label">Backers</div>
// // // // // // // // // // // //                   <div className="meta-value">{projectDetails.backers || 0}</div>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //             </div>
// // // // // // // // // // // //           </div>
          
// // // // // // // // // // // //           {/* Investment Section */}
// // // // // // // // // // // //           {onInvest && (
// // // // // // // // // // // //             <div className="investment-section">
// // // // // // // // // // // //               <h3>Invest in this Project</h3>
// // // // // // // // // // // //               <div className="investment-form">
// // // // // // // // // // // //                 <div className="form-group">
// // // // // // // // // // // //                   <label htmlFor="investment-amount">Investment Amount (USD)</label>
// // // // // // // // // // // //                   <input
// // // // // // // // // // // //                     type="number"
// // // // // // // // // // // //                     id="investment-amount"
// // // // // // // // // // // //                     value={investmentAmount}
// // // // // // // // // // // //                     onChange={(e) => setInvestmentAmount(e.target.value)}
// // // // // // // // // // // //                     placeholder="Enter amount"
// // // // // // // // // // // //                     min="1"
// // // // // // // // // // // //                   />
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //                 <button 
// // // // // // // // // // // //                   className="invest-btn"
// // // // // // // // // // // //                   onClick={handleInvest}
// // // // // // // // // // // //                   disabled={investing || !investmentAmount}
// // // // // // // // // // // //                 >
// // // // // // // // // // // //                   {investing ? 'Processing...' : 'Invest Now'}
// // // // // // // // // // // //                 </button>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //             </div>
// // // // // // // // // // // //           )}
          
// // // // // // // // // // // //           {/* Project Links */}
// // // // // // // // // // // //           <div className="project-links">
// // // // // // // // // // // //             <h3>External Links</h3>
// // // // // // // // // // // //             {projectDetails.website && (
// // // // // // // // // // // //               <a href={projectDetails.website} target="_blank" rel="noopener noreferrer">
// // // // // // // // // // // //                 <FaExternalLinkAlt /> Visit Website
// // // // // // // // // // // //               </a>
// // // // // // // // // // // //             )}
// // // // // // // // // // // //           </div>
// // // // // // // // // // // //         </div>
// // // // // // // // // // // //       </div>
// // // // // // // // // // // //     </div>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ProjectDetails;



// // // // // // // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // // // // import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaUser, FaExternalLinkAlt, FaWallet } from 'react-icons/fa';
// // // // // // // // // // // import { projectAPI, investorAPI } from '../../services/api';
// // // // // // // // // // // import './ProjectDetails.css';

// // // // // // // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // // // // // // //   const [projectDetails, setProjectDetails] = useState(null);
// // // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // // //   const [error, setError] = useState(null);
// // // // // // // // // // //   const [investmentAmount, setInvestmentAmount] = useState('');
// // // // // // // // // // //   const [investing, setInvesting] = useState(false);
// // // // // // // // // // //   const [walletBalance, setWalletBalance] = useState(0);
// // // // // // // // // // //   const [showFundWalletModal, setShowFundWalletModal] = useState(false);
// // // // // // // // // // //   const [fundAmount, setFundAmount] = useState('');
  
// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     if (project) {
// // // // // // // // // // //       fetchProjectDetails();
// // // // // // // // // // //       fetchWalletBalance();
// // // // // // // // // // //     }
// // // // // // // // // // //   }, [project]);
  
// // // // // // // // // // //   const fetchWalletBalance = async () => {
// // // // // // // // // // //     try {
// // // // // // // // // // //       const response = await investorAPI.getWalletBalance();
// // // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // // // // //       }
// // // // // // // // // // //     } catch (error) {
// // // // // // // // // // //       console.error('Error fetching wallet balance:', error);
// // // // // // // // // // //     }
// // // // // // // // // // //   };
  
// // // // // // // // // // //   const fetchProjectDetails = async () => {
// // // // // // // // // // //     setLoading(true);
// // // // // // // // // // //     setError(null);
    
// // // // // // // // // // //     try {
// // // // // // // // // // //       // Always fetch the full details to ensure we have complete data
// // // // // // // // // // //       const projectId = project._id || project.id;
// // // // // // // // // // //       if (!projectId) {
// // // // // // // // // // //         throw new Error('Project ID is missing');
// // // // // // // // // // //       }
      
// // // // // // // // // // //       console.log('Fetching project details for ID:', projectId);
// // // // // // // // // // //       const response = await projectAPI.getById(projectId);
      
// // // // // // // // // // //       console.log('Project API response:', response); // Log the entire response
      
// // // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // // //         // Handle different possible response structures
// // // // // // // // // // //         let projectData;
        
// // // // // // // // // // //         if (response.data.data && response.data.data.project) {
// // // // // // // // // // //           projectData = response.data.data.project;
// // // // // // // // // // //         } else if (response.data.data) {
// // // // // // // // // // //           projectData = response.data.data;
// // // // // // // // // // //         } else if (response.data.project) {
// // // // // // // // // // //           projectData = response.data.project;
// // // // // // // // // // //         } else {
// // // // // // // // // // //           projectData = response.data;
// // // // // // // // // // //         }
        
// // // // // // // // // // //         if (projectData) {
// // // // // // // // // // //           setProjectDetails(projectData);
// // // // // // // // // // //         } else {
// // // // // // // // // // //           console.error('No project data found in response. Full response:', response);
// // // // // // // // // // //           throw new Error('No project data in response');
// // // // // // // // // // //         }
// // // // // // // // // // //       } else {
// // // // // // // // // // //         throw new Error(response.data?.message || 'Failed to fetch project details');
// // // // // // // // // // //       }
// // // // // // // // // // //     } catch (error) {
// // // // // // // // // // //       console.error('Error fetching project details:', error);
// // // // // // // // // // //       setError(error.message || 'Failed to load project details');
      
// // // // // // // // // // //       // If API fails, try to use the provided project data as fallback
// // // // // // // // // // //       if (project) {
// // // // // // // // // // //         console.log('Using provided project data as fallback');
// // // // // // // // // // //         setProjectDetails(project);
// // // // // // // // // // //       }
// // // // // // // // // // //     } finally {
// // // // // // // // // // //       setLoading(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   };
  
// // // // // // // // // // //   const handleFundWallet = async () => {
// // // // // // // // // // //     if (!fundAmount || isNaN(fundAmount) || parseFloat(fundAmount) <= 0) {
// // // // // // // // // // //       alert('Please enter a valid amount');
// // // // // // // // // // //       return;
// // // // // // // // // // //     }
    
// // // // // // // // // // //     try {
// // // // // // // // // // //       const response = await investorAPI.fundWallet(parseFloat(fundAmount));
      
// // // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // // //         alert('Wallet funded successfully!');
// // // // // // // // // // //         setFundAmount('');
// // // // // // // // // // //         setShowFundWalletModal(false);
// // // // // // // // // // //         // Update wallet balance
// // // // // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // // // // //       } else {
// // // // // // // // // // //         alert('Failed to fund wallet: ' + (response.data?.message || 'Unknown error'));
// // // // // // // // // // //       }
// // // // // // // // // // //     } catch (error) {
// // // // // // // // // // //       console.error('Error funding wallet:', error);
// // // // // // // // // // //       alert('Failed to fund wallet: ' + (error.response?.data?.message || error.message));
// // // // // // // // // // //     }
// // // // // // // // // // //   };
  
// // // // // // // // // // //   const handleInvest = async () => {
// // // // // // // // // // //     if (!investmentAmount || isNaN(investmentAmount) || parseFloat(investmentAmount) <= 0) {
// // // // // // // // // // //       alert('Please enter a valid investment amount');
// // // // // // // // // // //       return;
// // // // // // // // // // //     }
    
// // // // // // // // // // //     // Check if user has enough balance
// // // // // // // // // // //     if (parseFloat(investmentAmount) > walletBalance) {
// // // // // // // // // // //       alert('Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // // // // //       setShowFundWalletModal(true);
// // // // // // // // // // //       return;
// // // // // // // // // // //     }
    
// // // // // // // // // // //     setInvesting(true);
// // // // // // // // // // //     try {
// // // // // // // // // // //       const projectId = projectDetails._id || projectDetails.id;
// // // // // // // // // // //       const investmentData = {
// // // // // // // // // // //         projectId,
// // // // // // // // // // //         amount: parseFloat(investmentAmount),
// // // // // // // // // // //         investmentType: 'equity',
// // // // // // // // // // //         expectedReturn: 20 // Default expected return
// // // // // // // // // // //       };
      
// // // // // // // // // // //       console.log('Making investment with data:', investmentData);
// // // // // // // // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // // //         alert('Investment successful!');
// // // // // // // // // // //         setInvestmentAmount('');
// // // // // // // // // // //         // Refresh project details and wallet balance
// // // // // // // // // // //         fetchProjectDetails();
// // // // // // // // // // //         fetchWalletBalance();
        
// // // // // // // // // // //         // If onInvest callback is provided, call it
// // // // // // // // // // //         if (onInvest) {
// // // // // // // // // // //           onInvest(projectId, parseFloat(investmentAmount));
// // // // // // // // // // //         }
// // // // // // // // // // //       } else {
// // // // // // // // // // //         alert('Investment failed: ' + (response.data?.message || 'Unknown error'));
// // // // // // // // // // //       }
// // // // // // // // // // //     } catch (error) {
// // // // // // // // // // //       console.error('Error making investment:', error);
      
// // // // // // // // // // //       // Handle specific error messages
// // // // // // // // // // //       if (error.response && error.response.data && error.response.data.message) {
// // // // // // // // // // //         if (error.response.data.message.includes('Already invested')) {
// // // // // // // // // // //           alert('You have already invested in this project. You can only invest once per project.');
// // // // // // // // // // //         } else if (error.response.data.message.includes('Insufficient wallet balance')) {
// // // // // // // // // // //           alert('Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // // // // //           setShowFundWalletModal(true);
// // // // // // // // // // //         } else {
// // // // // // // // // // //           alert('Investment failed: ' + error.response.data.message);
// // // // // // // // // // //         }
// // // // // // // // // // //       } else {
// // // // // // // // // // //         alert('Investment failed: ' + (error.message || 'Unknown error'));
// // // // // // // // // // //       }
// // // // // // // // // // //     } finally {
// // // // // // // // // // //       setInvesting(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   };
  
// // // // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // // // //     if (amount === undefined || amount === null || isNaN(amount)) {
// // // // // // // // // // //       return '$0';
// // // // // // // // // // //     }
// // // // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // // // //       style: 'currency',
// // // // // // // // // // //       currency: 'USD',
// // // // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // // // //     }).format(amount);
// // // // // // // // // // //   };
  
// // // // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // // // //     if (!dateString) return 'N/A';
// // // // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // // // //       year: 'numeric',
// // // // // // // // // // //       month: 'short',
// // // // // // // // // // //       day: 'numeric',
// // // // // // // // // // //     });
// // // // // // // // // // //   };
  
// // // // // // // // // // //   const fundingProgress = projectDetails && projectDetails.fundingGoal && projectDetails.currentFunding ? 
// // // // // // // // // // //     (projectDetails.currentFunding / projectDetails.fundingGoal) * 100 : 0;
  
// // // // // // // // // // //   if (loading) {
// // // // // // // // // // //     return (
// // // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // // //         <div className="project-details-modal loading">
// // // // // // // // // // //           <div className="spinner"></div>
// // // // // // // // // // //           <p>Loading project details...</p>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>
// // // // // // // // // // //     );
// // // // // // // // // // //   }
  
// // // // // // // // // // //   if (error && !projectDetails) {
// // // // // // // // // // //     return (
// // // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // // // //           <p>Error: {error}</p>
// // // // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>
// // // // // // // // // // //     );
// // // // // // // // // // //   }
  
// // // // // // // // // // //   if (!projectDetails) {
// // // // // // // // // // //     return (
// // // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // // // //           <p>Failed to load project details</p>
// // // // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>
// // // // // // // // // // //     );
// // // // // // // // // // //   }
  
// // // // // // // // // // //   return (
// // // // // // // // // // //     <div className="project-details-modal-overlay" onClick={onClose}>
// // // // // // // // // // //       <div className="project-details-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // // // //         <div className="modal-header">
// // // // // // // // // // //           <h2>{projectDetails.title || 'Untitled Project'}</h2>
// // // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // // //             <FaTimes />
// // // // // // // // // // //           </button>
// // // // // // // // // // //         </div>
        
// // // // // // // // // // //         <div className="modal-content">
// // // // // // // // // // //           <div className="project-header">
// // // // // // // // // // //             <div className="project-status">
// // // // // // // // // // //               <span className={`status-badge status-${projectDetails.status || 'unknown'}`}>
// // // // // // // // // // //                 {projectDetails.status || 'Unknown'}
// // // // // // // // // // //               </span>
// // // // // // // // // // //             </div>
// // // // // // // // // // //             <div className="project-category">{projectDetails.category || 'Uncategorized'}</div>
// // // // // // // // // // //           </div>
          
// // // // // // // // // // //           <div className="project-description">
// // // // // // // // // // //             <h3>Description</h3>
// // // // // // // // // // //             <p>{projectDetails.description || 'No description available'}</p>
// // // // // // // // // // //           </div>
          
// // // // // // // // // // //           <div className="project-funding">
// // // // // // // // // // //             <h3>Funding Information</h3>
// // // // // // // // // // //             <div className="funding-stats">
// // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.fundingGoal)}</div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // //                 <div className="funding-label">Current Funding</div>
// // // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.currentFunding)}</div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // // //                 <div className="funding-label">Progress</div>
// // // // // // // // // // //                 <div className="funding-value">{fundingProgress.toFixed(2)}%</div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             </div>
            
// // // // // // // // // // //             <div className="funding-bar">
// // // // // // // // // // //               <div 
// // // // // // // // // // //                 className="funding-progress" 
// // // // // // // // // // //                 style={{ width: `${fundingProgress}%` }}
// // // // // // // // // // //               ></div>
// // // // // // // // // // //             </div>
// // // // // // // // // // //           </div>
          
// // // // // // // // // // //           <div className="project-meta">
// // // // // // // // // // //             <h3>Project Details</h3>
// // // // // // // // // // //             <div className="meta-grid">
// // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // //                 <div className="meta-icon"><FaUser /></div>
// // // // // // // // // // //                 <div>
// // // // // // // // // // //                   <div className="meta-label">Creator</div>
// // // // // // // // // // //                   <div className="meta-value">
// // // // // // // // // // //                     {projectDetails.creatorId?.name || 
// // // // // // // // // // //                      projectDetails.creator?.name || 
// // // // // // // // // // //                      'Unknown'}
// // // // // // // // // // //                   </div>
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // //                 <div className="meta-icon"><FaCalendarAlt /></div>
// // // // // // // // // // //                 <div>
// // // // // // // // // // //                   <div className="meta-label">Created</div>
// // // // // // // // // // //                   <div className="meta-value">{formatDate(projectDetails.createdAt)}</div>
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="meta-item">
// // // // // // // // // // //                 <div className="meta-icon"><FaProjectDiagram /></div>
// // // // // // // // // // //                 <div>
// // // // // // // // // // //                   <div className="meta-label">Backers</div>
// // // // // // // // // // //                   <div className="meta-value">{projectDetails.backers || 0}</div>
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             </div>
// // // // // // // // // // //           </div>
          
// // // // // // // // // // //           {/* Wallet Information */}
// // // // // // // // // // //           <div className="wallet-info">
// // // // // // // // // // //             <h3>Your Wallet</h3>
// // // // // // // // // // //             <div className="wallet-balance">
// // // // // // // // // // //               <div className="wallet-label">Available Balance</div>
// // // // // // // // // // //               <div className="wallet-amount">{formatCurrency(walletBalance)}</div>
// // // // // // // // // // //               <button 
// // // // // // // // // // //                 className="fund-wallet-btn"
// // // // // // // // // // //                 onClick={() => setShowFundWalletModal(true)}
// // // // // // // // // // //               >
// // // // // // // // // // //                 <FaWallet /> Fund Wallet
// // // // // // // // // // //               </button>
// // // // // // // // // // //             </div>
// // // // // // // // // // //             <p className="wallet-note">This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // // // // //           </div>
          
// // // // // // // // // // //           {/* Investment Section */}
// // // // // // // // // // //           {onInvest && (
// // // // // // // // // // //             <div className="investment-section">
// // // // // // // // // // //               <h3>Invest in this Project</h3>
// // // // // // // // // // //               <div className="investment-form">
// // // // // // // // // // //                 <div className="form-group">
// // // // // // // // // // //                   <label htmlFor="investment-amount">Investment Amount (USD)</label>
// // // // // // // // // // //                   <input
// // // // // // // // // // //                     type="number"
// // // // // // // // // // //                     id="investment-amount"
// // // // // // // // // // //                     value={investmentAmount}
// // // // // // // // // // //                     onChange={(e) => setInvestmentAmount(e.target.value)}
// // // // // // // // // // //                     placeholder="Enter amount"
// // // // // // // // // // //                     min="1"
// // // // // // // // // // //                     max={walletBalance}
// // // // // // // // // // //                   />
// // // // // // // // // // //                   {parseFloat(investmentAmount) > walletBalance && investmentAmount && (
// // // // // // // // // // //                     <p className="insufficient-funds">Insufficient funds in your wallet</p>
// // // // // // // // // // //                   )}
// // // // // // // // // // //                 </div>
// // // // // // // // // // //                 <button 
// // // // // // // // // // //                   className="invest-btn"
// // // // // // // // // // //                   onClick={handleInvest}
// // // // // // // // // // //                   disabled={investing || !investmentAmount || parseFloat(investmentAmount) > walletBalance}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   {investing ? 'Processing...' : 'Invest Now'}
// // // // // // // // // // //                 </button>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             </div>
// // // // // // // // // // //           )}
          
// // // // // // // // // // //           {/* Project Links */}
// // // // // // // // // // //           <div className="project-links">
// // // // // // // // // // //             <h3>External Links</h3>
// // // // // // // // // // //             {projectDetails.website && (
// // // // // // // // // // //               <a href={projectDetails.website} target="_blank" rel="noopener noreferrer">
// // // // // // // // // // //                 <FaExternalLinkAlt /> Visit Website
// // // // // // // // // // //               </a>
// // // // // // // // // // //             )}
// // // // // // // // // // //           </div>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>
      
// // // // // // // // // // //       {/* Fund Wallet Modal */}
// // // // // // // // // // //       {showFundWalletModal && (
// // // // // // // // // // //         <div className="fund-wallet-modal-overlay" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // // // // //           <div className="fund-wallet-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // // // //             <div className="modal-header">
// // // // // // // // // // //               <h2>Fund Your Wallet</h2>
// // // // // // // // // // //               <button className="close-btn" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // // // // //                 <FaTimes />
// // // // // // // // // // //               </button>
// // // // // // // // // // //             </div>
            
// // // // // // // // // // //             <div className="modal-content">
// // // // // // // // // // //               <div className="form-group">
// // // // // // // // // // //                 <label htmlFor="fund-amount">Amount (USD)</label>
// // // // // // // // // // //                 <input
// // // // // // // // // // //                   type="number"
// // // // // // // // // // //                   id="fund-amount"
// // // // // // // // // // //                   value={fundAmount}
// // // // // // // // // // //                   onChange={(e) => setFundAmount(e.target.value)}
// // // // // // // // // // //                   placeholder="Enter amount"
// // // // // // // // // // //                   min="1"
// // // // // // // // // // //                 />
// // // // // // // // // // //               </div>
              
// // // // // // // // // // //               <div className="wallet-note">
// // // // // // // // // // //                 <p>This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // // // // //               </div>
              
// // // // // // // // // // //               <div className="modal-actions">
// // // // // // // // // // //                 <button 
// // // // // // // // // // //                   className="btn btn-secondary"
// // // // // // // // // // //                   onClick={() => setShowFundWalletModal(false)}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Cancel
// // // // // // // // // // //                 </button>
// // // // // // // // // // //                 <button 
// // // // // // // // // // //                   className="btn btn-primary"
// // // // // // // // // // //                   onClick={handleFundWallet}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Fund Wallet
// // // // // // // // // // //                 </button>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             </div>
// // // // // // // // // // //           </div>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       )}
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // };

// // // // // // // // // // // export default ProjectDetails;







// // // // // // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // // // import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaUser, FaExternalLinkAlt, FaWallet, FaSpinner, FaExclamationTriangle } from 'react-icons/fa';
// // // // // // // // // // import { projectAPI, investorAPI } from '../../services/api';
// // // // // // // // // // import './ProjectDetails.css';

// // // // // // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // // // // // //   const [projectDetails, setProjectDetails] = useState(null);
// // // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // // //   const [error, setError] = useState(null);
// // // // // // // // // //   const [investmentAmount, setInvestmentAmount] = useState('');
// // // // // // // // // //   const [investing, setInvesting] = useState(false);
// // // // // // // // // //   const [walletBalance, setWalletBalance] = useState(0);
// // // // // // // // // //   const [showFundWalletModal, setShowFundWalletModal] = useState(false);
// // // // // // // // // //   const [fundAmount, setFundAmount] = useState('');
  
// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     if (project) {
// // // // // // // // // //       fetchProjectDetails();
// // // // // // // // // //       fetchWalletBalance();
// // // // // // // // // //     }
// // // // // // // // // //   }, [project]);
  
// // // // // // // // // //   const fetchWalletBalance = async () => {
// // // // // // // // // //     try {
// // // // // // // // // //       const response = await investorAPI.getWalletBalance();
// // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // // // //       }
// // // // // // // // // //     } catch (error) {
// // // // // // // // // //       console.error('Error fetching wallet balance:', error);
// // // // // // // // // //     }
// // // // // // // // // //   };
  
// // // // // // // // // //   const fetchProjectDetails = async () => {
// // // // // // // // // //     setLoading(true);
// // // // // // // // // //     setError(null);
    
// // // // // // // // // //     try {
// // // // // // // // // //       // Always fetch the full details to ensure we have complete data
// // // // // // // // // //       const projectId = project._id || project.id;
// // // // // // // // // //       if (!projectId) {
// // // // // // // // // //         throw new Error('Project ID is missing');
// // // // // // // // // //       }
      
// // // // // // // // // //       console.log('Fetching project details for ID:', projectId);
// // // // // // // // // //       const response = await projectAPI.getById(projectId);
      
// // // // // // // // // //       console.log('Project API response:', response);
      
// // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // //         // Handle different possible response structures
// // // // // // // // // //         let projectData;
        
// // // // // // // // // //         if (response.data.data && response.data.data.project) {
// // // // // // // // // //           projectData = response.data.data.project;
// // // // // // // // // //         } else if (response.data.data) {
// // // // // // // // // //           projectData = response.data.data;
// // // // // // // // // //         } else if (response.data.project) {
// // // // // // // // // //           projectData = response.data.project;
// // // // // // // // // //         } else {
// // // // // // // // // //           projectData = response.data;
// // // // // // // // // //         }
        
// // // // // // // // // //         if (projectData) {
// // // // // // // // // //           setProjectDetails(projectData);
// // // // // // // // // //         } else {
// // // // // // // // // //           console.error('No project data found in response. Full response:', response);
// // // // // // // // // //           throw new Error('No project data in response');
// // // // // // // // // //         }
// // // // // // // // // //       } else {
// // // // // // // // // //         throw new Error(response.data?.message || 'Failed to fetch project details');
// // // // // // // // // //       }
// // // // // // // // // //     } catch (error) {
// // // // // // // // // //       console.error('Error fetching project details:', error);
// // // // // // // // // //       setError(error.message || 'Failed to load project details');
      
// // // // // // // // // //       // If API fails, try to use the provided project data as fallback
// // // // // // // // // //       if (project) {
// // // // // // // // // //         console.log('Using provided project data as fallback');
// // // // // // // // // //         setProjectDetails(project);
// // // // // // // // // //       }
// // // // // // // // // //     } finally {
// // // // // // // // // //       setLoading(false);
// // // // // // // // // //     }
// // // // // // // // // //   };
  
// // // // // // // // // //   const handleFundWallet = async () => {
// // // // // // // // // //     if (!fundAmount || isNaN(fundAmount) || parseFloat(fundAmount) <= 0) {
// // // // // // // // // //       alert('Please enter a valid amount');
// // // // // // // // // //       return;
// // // // // // // // // //     }
    
// // // // // // // // // //     try {
// // // // // // // // // //       const response = await investorAPI.fundWallet(parseFloat(fundAmount));
      
// // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // //         alert('Wallet funded successfully!');
// // // // // // // // // //         setFundAmount('');
// // // // // // // // // //         setShowFundWalletModal(false);
// // // // // // // // // //         // Update wallet balance
// // // // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // // // //       } else {
// // // // // // // // // //         alert('Failed to fund wallet: ' + (response.data?.message || 'Unknown error'));
// // // // // // // // // //       }
// // // // // // // // // //     } catch (error) {
// // // // // // // // // //       console.error('Error funding wallet:', error);
// // // // // // // // // //       alert('Failed to fund wallet: ' + (error.response?.data?.message || error.message));
// // // // // // // // // //     }
// // // // // // // // // //   };
  
// // // // // // // // // //   const handleInvest = async () => {
// // // // // // // // // //     if (!investmentAmount || isNaN(investmentAmount) || parseFloat(investmentAmount) <= 0) {
// // // // // // // // // //       alert('Please enter a valid investment amount');
// // // // // // // // // //       return;
// // // // // // // // // //     }
    
// // // // // // // // // //     // Check if user has enough balance
// // // // // // // // // //     if (parseFloat(investmentAmount) > walletBalance) {
// // // // // // // // // //       alert('Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // // // //       setShowFundWalletModal(true);
// // // // // // // // // //       return;
// // // // // // // // // //     }
    
// // // // // // // // // //     setInvesting(true);
// // // // // // // // // //     try {
// // // // // // // // // //       const projectId = projectDetails._id || projectDetails.id;
// // // // // // // // // //       const investmentData = {
// // // // // // // // // //         projectId,
// // // // // // // // // //         amount: parseFloat(investmentAmount),
// // // // // // // // // //         investmentType: 'equity',
// // // // // // // // // //         expectedReturn: 20 // Default expected return
// // // // // // // // // //       };
      
// // // // // // // // // //       console.log('Making investment with data:', investmentData);
// // // // // // // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // // //         alert('Investment successful!');
// // // // // // // // // //         setInvestmentAmount('');
// // // // // // // // // //         // Refresh project details and wallet balance
// // // // // // // // // //         fetchProjectDetails();
// // // // // // // // // //         fetchWalletBalance();
        
// // // // // // // // // //         // If onInvest callback is provided, call it
// // // // // // // // // //         if (onInvest) {
// // // // // // // // // //           onInvest(projectId, parseFloat(investmentAmount));
// // // // // // // // // //         }
// // // // // // // // // //       } else {
// // // // // // // // // //         alert('Investment failed: ' + (response.data?.message || 'Unknown error'));
// // // // // // // // // //       }
// // // // // // // // // //     } catch (error) {
// // // // // // // // // //       console.error('Error making investment:', error);
      
// // // // // // // // // //       // Handle specific error messages
// // // // // // // // // //       if (error.response && error.response.data && error.response.data.message) {
// // // // // // // // // //         if (error.response.data.message.includes('Already invested')) {
// // // // // // // // // //           alert('You have already invested in this project. You can only invest once per project.');
// // // // // // // // // //         } else if (error.response.data.message.includes('Insufficient wallet balance')) {
// // // // // // // // // //           alert('Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // // // //           setShowFundWalletModal(true);
// // // // // // // // // //         } else {
// // // // // // // // // //           alert('Investment failed: ' + error.response.data.message);
// // // // // // // // // //         }
// // // // // // // // // //       } else {
// // // // // // // // // //         alert('Investment failed: ' + (error.message || 'Unknown error'));
// // // // // // // // // //       }
// // // // // // // // // //     } finally {
// // // // // // // // // //       setInvesting(false);
// // // // // // // // // //     }
// // // // // // // // // //   };
  
// // // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // // //     if (amount === undefined || amount === null || isNaN(amount)) {
// // // // // // // // // //       return '$0';
// // // // // // // // // //     }
// // // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // // //       style: 'currency',
// // // // // // // // // //       currency: 'USD',
// // // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // // //     }).format(amount);
// // // // // // // // // //   };
  
// // // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // // //     if (!dateString) return 'N/A';
// // // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // // //       year: 'numeric',
// // // // // // // // // //       month: 'short',
// // // // // // // // // //       day: 'numeric',
// // // // // // // // // //     });
// // // // // // // // // //   };
  
// // // // // // // // // //   const fundingProgress = projectDetails && projectDetails.fundingGoal && projectDetails.currentFunding ? 
// // // // // // // // // //     (projectDetails.currentFunding / projectDetails.fundingGoal) * 100 : 0;
  
// // // // // // // // // //   if (loading) {
// // // // // // // // // //     return (
// // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // //         <div className="project-details-modal loading">
// // // // // // // // // //           <div className="spinner"></div>
// // // // // // // // // //           <p>Loading project details...</p>
// // // // // // // // // //         </div>
// // // // // // // // // //       </div>
// // // // // // // // // //     );
// // // // // // // // // //   }
  
// // // // // // // // // //   if (error && !projectDetails) {
// // // // // // // // // //     return (
// // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // // //           <div className="error-icon">
// // // // // // // // // //             <FaExclamationTriangle />
// // // // // // // // // //           </div>
// // // // // // // // // //           <h3>Error</h3>
// // // // // // // // // //           <p>{error}</p>
// // // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // // //         </div>
// // // // // // // // // //       </div>
// // // // // // // // // //     );
// // // // // // // // // //   }
  
// // // // // // // // // //   if (!projectDetails) {
// // // // // // // // // //     return (
// // // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // // //           <div className="error-icon">
// // // // // // // // // //             <FaExclamationTriangle />
// // // // // // // // // //           </div>
// // // // // // // // // //           <h3>No Data Available</h3>
// // // // // // // // // //           <p>Unable to load project details. Please try again later.</p>
// // // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // // //         </div>
// // // // // // // // // //       </div>
// // // // // // // // // //     );
// // // // // // // // // //   }
  
// // // // // // // // // //   return (
// // // // // // // // // //     <div className="project-details-modal-overlay" onClick={onClose}>
// // // // // // // // // //       <div className="project-details-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // // //         <div className="modal-header">
// // // // // // // // // //           <h2>{projectDetails.title || 'Untitled Project'}</h2>
// // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // //             <FaTimes />
// // // // // // // // // //           </button>
// // // // // // // // // //         </div>
        
// // // // // // // // // //         <div className="modal-content">
// // // // // // // // // //           <div className="project-header">
// // // // // // // // // //             <div className="project-status">
// // // // // // // // // //               <span className={`status-badge status-${projectDetails.status || 'unknown'}`}>
// // // // // // // // // //                 {projectDetails.status || 'Unknown'}
// // // // // // // // // //               </span>
// // // // // // // // // //             </div>
// // // // // // // // // //             <div className="project-category">{projectDetails.category || 'Uncategorized'}</div>
// // // // // // // // // //           </div>
          
// // // // // // // // // //           <div className="project-description">
// // // // // // // // // //             <h3>Description</h3>
// // // // // // // // // //             <p>{projectDetails.description || 'No description available'}</p>
// // // // // // // // // //           </div>
          
// // // // // // // // // //           <div className="project-funding">
// // // // // // // // // //             <h3>Funding Information</h3>
// // // // // // // // // //             <div className="funding-stats">
// // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.fundingGoal)}</div>
// // // // // // // // // //               </div>
// // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // //                 <div className="funding-label">Current Funding</div>
// // // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.currentFunding)}</div>
// // // // // // // // // //               </div>
// // // // // // // // // //               <div className="funding-stat">
// // // // // // // // // //                 <div className="funding-label">Progress</div>
// // // // // // // // // //                 <div className="funding-value">{fundingProgress.toFixed(2)}%</div>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="funding-bar">
// // // // // // // // // //               <div 
// // // // // // // // // //                 className="funding-progress" 
// // // // // // // // // //                 style={{ width: `${fundingProgress}%` }}
// // // // // // // // // //               ></div>
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
          
// // // // // // // // // //           <div className="project-meta">
// // // // // // // // // //             <h3>Project Details</h3>
// // // // // // // // // //             <div className="meta-grid">
// // // // // // // // // //               <div className="meta-item">
// // // // // // // // // //                 <div className="meta-icon"><FaUser /></div>
// // // // // // // // // //                 <div>
// // // // // // // // // //                   <div className="meta-label">Creator</div>
// // // // // // // // // //                   <div className="meta-value">
// // // // // // // // // //                     {projectDetails.creatorId?.name || 
// // // // // // // // // //                      projectDetails.creator?.name || 
// // // // // // // // // //                      'Unknown'}
// // // // // // // // // //                   </div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
// // // // // // // // // //               <div className="meta-item">
// // // // // // // // // //                 <div className="meta-icon"><FaCalendarAlt /></div>
// // // // // // // // // //                 <div>
// // // // // // // // // //                   <div className="meta-label">Created</div>
// // // // // // // // // //                   <div className="meta-value">{formatDate(projectDetails.createdAt)}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
// // // // // // // // // //               <div className="meta-item">
// // // // // // // // // //                 <div className="meta-icon"><FaProjectDiagram /></div>
// // // // // // // // // //                 <div>
// // // // // // // // // //                   <div className="meta-label">Backers</div>
// // // // // // // // // //                   <div className="meta-value">{projectDetails.backers || 0}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
          
// // // // // // // // // //           {/* Wallet Information */}
// // // // // // // // // //           <div className="wallet-info">
// // // // // // // // // //             <h3>Your Wallet</h3>
// // // // // // // // // //             <div className="wallet-balance">
// // // // // // // // // //               <div className="wallet-label">Available Balance</div>
// // // // // // // // // //               <div className="wallet-amount">{formatCurrency(walletBalance)}</div>
// // // // // // // // // //               <button 
// // // // // // // // // //                 className="fund-wallet-btn"
// // // // // // // // // //                 onClick={() => setShowFundWalletModal(true)}
// // // // // // // // // //               >
// // // // // // // // // //                 <FaWallet /> Fund Wallet
// // // // // // // // // //               </button>
// // // // // // // // // //             </div>
// // // // // // // // // //             <p className="wallet-note">This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // // // //           </div>
          
// // // // // // // // // //           {/* Investment Section */}
// // // // // // // // // //           {onInvest && (
// // // // // // // // // //             <div className="investment-section">
// // // // // // // // // //               <h3>Invest in this Project</h3>
// // // // // // // // // //               <div className="investment-form">
// // // // // // // // // //                 <div className="form-group">
// // // // // // // // // //                   <label htmlFor="investment-amount">Investment Amount (USD)</label>
// // // // // // // // // //                   <input
// // // // // // // // // //                     type="number"
// // // // // // // // // //                     id="investment-amount"
// // // // // // // // // //                     value={investmentAmount}
// // // // // // // // // //                     onChange={(e) => setInvestmentAmount(e.target.value)}
// // // // // // // // // //                     placeholder="Enter amount"
// // // // // // // // // //                     min="1"
// // // // // // // // // //                     max={walletBalance}
// // // // // // // // // //                   />
// // // // // // // // // //                   {parseFloat(investmentAmount) > walletBalance && investmentAmount && (
// // // // // // // // // //                     <p className="insufficient-funds">Insufficient funds in your wallet</p>
// // // // // // // // // //                   )}
// // // // // // // // // //                 </div>
// // // // // // // // // //                 <button 
// // // // // // // // // //                   className="invest-btn"
// // // // // // // // // //                   onClick={handleInvest}
// // // // // // // // // //                   disabled={investing || !investmentAmount || parseFloat(investmentAmount) > walletBalance}
// // // // // // // // // //                 >
// // // // // // // // // //                   {investing ? (
// // // // // // // // // //                     <>
// // // // // // // // // //                       <FaSpinner className="spinner" />
// // // // // // // // // //                       Processing...
// // // // // // // // // //                     </>
// // // // // // // // // //                   ) : (
// // // // // // // // // //                     'Invest Now'
// // // // // // // // // //                   )}
// // // // // // // // // //                 </button>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
// // // // // // // // // //           )}
          
// // // // // // // // // //           {/* Project Links */}
// // // // // // // // // //           <div className="project-links">
// // // // // // // // // //             <h3>External Links</h3>
// // // // // // // // // //             {projectDetails.website && (
// // // // // // // // // //               <a href={projectDetails.website} target="_blank" rel="noopener noreferrer">
// // // // // // // // // //                 <FaExternalLinkAlt /> Visit Website
// // // // // // // // // //               </a>
// // // // // // // // // //             )}
// // // // // // // // // //           </div>
// // // // // // // // // //         </div>
// // // // // // // // // //       </div>
      
// // // // // // // // // //       {/* Fund Wallet Modal */}
// // // // // // // // // //       {showFundWalletModal && (
// // // // // // // // // //         <div className="fund-wallet-modal-overlay" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // // // //           <div className="fund-wallet-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // // //             <div className="modal-header">
// // // // // // // // // //               <h2>Fund Your Wallet</h2>
// // // // // // // // // //               <button className="close-btn" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // // // //                 <FaTimes />
// // // // // // // // // //               </button>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="modal-content">
// // // // // // // // // //               <div className="form-group">
// // // // // // // // // //                 <label htmlFor="fund-amount">Amount (USD)</label>
// // // // // // // // // //                 <input
// // // // // // // // // //                   type="number"
// // // // // // // // // //                   id="fund-amount"
// // // // // // // // // //                   value={fundAmount}
// // // // // // // // // //                   onChange={(e) => setFundAmount(e.target.value)}
// // // // // // // // // //                   placeholder="Enter amount"
// // // // // // // // // //                   min="1"
// // // // // // // // // //                 />
// // // // // // // // // //               </div>
              
// // // // // // // // // //               <div className="wallet-note">
// // // // // // // // // //                 <p>This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // // // //               </div>
              
// // // // // // // // // //               <div className="modal-actions">
// // // // // // // // // //                 <button 
// // // // // // // // // //                   className="btn btn-secondary"
// // // // // // // // // //                   onClick={() => setShowFundWalletModal(false)}
// // // // // // // // // //                 >
// // // // // // // // // //                   Cancel
// // // // // // // // // //                 </button>
// // // // // // // // // //                 <button 
// // // // // // // // // //                   className="btn btn-primary"
// // // // // // // // // //                   onClick={handleFundWallet}
// // // // // // // // // //                 >
// // // // // // // // // //                   Fund Wallet
// // // // // // // // // //                 </button>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
// // // // // // // // // //         </div>
// // // // // // // // // //       )}
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // };

// // // // // // // // // // export default ProjectDetails;






// // // // // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // // // // // import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaUser, FaExternalLinkAlt, FaWallet, FaSpinner, FaExclamationTriangle } from 'react-icons/fa';
// // // // // // // // // import { projectAPI, investorAPI } from '../../services/api';
// // // // // // // // // import './ProjectDetails.css';

// // // // // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // // // // //   const [projectDetails, setProjectDetails] = useState(null);
// // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // //   const [error, setError] = useState(null);
// // // // // // // // //   const [investmentAmount, setInvestmentAmount] = useState('');
// // // // // // // // //   const [investing, setInvesting] = useState(false);
// // // // // // // // //   const [walletBalance, setWalletBalance] = useState(0);
// // // // // // // // //   const [showFundWalletModal, setShowFundWalletModal] = useState(false);
// // // // // // // // //   const [fundAmount, setFundAmount] = useState('');
  
// // // // // // // // //   // Ref to prevent double-clicks
// // // // // // // // //   const isProcessingRef = useRef(false);
  
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     if (project) {
// // // // // // // // //       fetchProjectDetails();
// // // // // // // // //       fetchWalletBalance();
// // // // // // // // //     }
// // // // // // // // //   }, [project]);
  
// // // // // // // // //   const fetchWalletBalance = async () => {
// // // // // // // // //     try {
// // // // // // // // //       const response = await investorAPI.getWalletBalance();
// // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // // //       }
// // // // // // // // //     } catch (error) {
// // // // // // // // //       console.error('Error fetching wallet balance:', error);
// // // // // // // // //     }
// // // // // // // // //   };
  
// // // // // // // // //   const fetchProjectDetails = async () => {
// // // // // // // // //     setLoading(true);
// // // // // // // // //     setError(null);
    
// // // // // // // // //     try {
// // // // // // // // //       // Always fetch the full details to ensure we have complete data
// // // // // // // // //       const projectId = project._id || project.id;
// // // // // // // // //       if (!projectId) {
// // // // // // // // //         throw new Error('Project ID is missing');
// // // // // // // // //       }
      
// // // // // // // // //       console.log('Fetching project details for ID:', projectId);
// // // // // // // // //       const response = await projectAPI.getById(projectId);
      
// // // // // // // // //       console.log('Project API response:', response);
      
// // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // //         // Handle different possible response structures
// // // // // // // // //         let projectData;
        
// // // // // // // // //         if (response.data.data && response.data.data.project) {
// // // // // // // // //           projectData = response.data.data.project;
// // // // // // // // //         } else if (response.data.data) {
// // // // // // // // //           projectData = response.data.data;
// // // // // // // // //         } else if (response.data.project) {
// // // // // // // // //           projectData = response.data.project;
// // // // // // // // //         } else {
// // // // // // // // //           projectData = response.data;
// // // // // // // // //         }
        
// // // // // // // // //         if (projectData) {
// // // // // // // // //           setProjectDetails(projectData);
// // // // // // // // //         } else {
// // // // // // // // //           console.error('No project data found in response. Full response:', response);
// // // // // // // // //           throw new Error('No project data in response');
// // // // // // // // //         }
// // // // // // // // //       } else {
// // // // // // // // //         throw new Error(response.data?.message || 'Failed to fetch project details');
// // // // // // // // //       }
// // // // // // // // //     } catch (error) {
// // // // // // // // //       console.error('Error fetching project details:', error);
// // // // // // // // //       setError(error.message || 'Failed to load project details');
      
// // // // // // // // //       // If API fails, try to use the provided project data as fallback
// // // // // // // // //       if (project) {
// // // // // // // // //         console.log('Using provided project data as fallback');
// // // // // // // // //         setProjectDetails(project);
// // // // // // // // //       }
// // // // // // // // //     } finally {
// // // // // // // // //       setLoading(false);
// // // // // // // // //     }
// // // // // // // // //   };
  
// // // // // // // // //   const handleFundWallet = async () => {
// // // // // // // // //     if (!fundAmount || isNaN(fundAmount) || parseFloat(fundAmount) <= 0) {
// // // // // // // // //       alert('Please enter a valid amount');
// // // // // // // // //       return;
// // // // // // // // //     }
    
// // // // // // // // //     try {
// // // // // // // // //       const response = await investorAPI.fundWallet(parseFloat(fundAmount));
      
// // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // //         alert('Wallet funded successfully!');
// // // // // // // // //         setFundAmount('');
// // // // // // // // //         setShowFundWalletModal(false);
// // // // // // // // //         // Update wallet balance
// // // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // // //       } else {
// // // // // // // // //         alert('Failed to fund wallet: ' + (response.data?.message || 'Unknown error'));
// // // // // // // // //       }
// // // // // // // // //     } catch (error) {
// // // // // // // // //       console.error('Error funding wallet:', error);
// // // // // // // // //       alert('Failed to fund wallet: ' + (error.response?.data?.message || error.message));
// // // // // // // // //     }
// // // // // // // // //   };
  
// // // // // // // // //   const handleInvest = async () => {
// // // // // // // // //     // Prevent multiple clicks
// // // // // // // // //     if (isProcessingRef.current) {
// // // // // // // // //       console.log('Investment already processing, ignoring duplicate click');
// // // // // // // // //       return;
// // // // // // // // //     }
    
// // // // // // // // //     if (!investmentAmount || isNaN(investmentAmount) || parseFloat(investmentAmount) <= 0) {
// // // // // // // // //       alert('Please enter a valid investment amount');
// // // // // // // // //       return;
// // // // // // // // //     }
    
// // // // // // // // //     // Check if user has enough balance
// // // // // // // // //     if (parseFloat(investmentAmount) > walletBalance) {
// // // // // // // // //       alert('Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // // //       setShowFundWalletModal(true);
// // // // // // // // //       return;
// // // // // // // // //     }
    
// // // // // // // // //     isProcessingRef.current = true;
// // // // // // // // //     setInvesting(true);
    
// // // // // // // // //     try {
// // // // // // // // //       const projectId = projectDetails._id || projectDetails.id;
// // // // // // // // //       const investmentData = {
// // // // // // // // //         projectId,
// // // // // // // // //         amount: parseFloat(investmentAmount),
// // // // // // // // //         investmentType: 'equity',
// // // // // // // // //         expectedReturn: 20 // Default expected return
// // // // // // // // //       };
      
// // // // // // // // //       console.log('Making investment with data:', investmentData);
// // // // // // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // // // // // //       // Only show success if the API actually returned success
// // // // // // // // //       if (response.data && response.data.success) {
// // // // // // // // //         alert('Investment successful!');
// // // // // // // // //         setInvestmentAmount('');
// // // // // // // // //         // Refresh project details and wallet balance
// // // // // // // // //         fetchProjectDetails();
// // // // // // // // //         fetchWalletBalance();
        
// // // // // // // // //         // If onInvest callback is provided, call it
// // // // // // // // //         if (onInvest) {
// // // // // // // // //           onInvest(projectId, parseFloat(investmentAmount));
// // // // // // // // //         }
// // // // // // // // //       } else {
// // // // // // // // //         // Handle the case where backend returned an error
// // // // // // // // //         const errorMessage = response.data?.message || 'Investment failed';
        
// // // // // // // // //         // Special handling for "already invested" message
// // // // // // // // //         if (errorMessage.includes('already invested')) {
// // // // // // // // //           // Check if we should refresh data anyway
// // // // // // // // //           fetchProjectDetails();
// // // // // // // // //           fetchWalletBalance();
// // // // // // // // //         }
        
// // // // // // // // //         alert('Investment failed: ' + errorMessage);
// // // // // // // // //       }
// // // // // // // // //     } catch (error) {
// // // // // // // // //       console.error('Error making investment:', error);
      
// // // // // // // // //       // Handle specific error messages
// // // // // // // // //       if (error.response && error.response.data && error.response.data.message) {
// // // // // // // // //         const errorMessage = error.response.data.message;
        
// // // // // // // // //         if (errorMessage.includes('Already invested')) {
// // // // // // // // //           alert('You have already invested in this project. You can only invest once per project.');
// // // // // // // // //           // Refresh data to show current state
// // // // // // // // //           fetchProjectDetails();
// // // // // // // // //           fetchWalletBalance();
// // // // // // // // //         } else if (errorMessage.includes('Insufficient wallet balance')) {
// // // // // // // // //           alert('Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // // //           setShowFundWalletModal(true);
// // // // // // // // //           // Refresh wallet balance
// // // // // // // // //           fetchWalletBalance();
// // // // // // // // //         } else {
// // // // // // // // //           alert('Investment failed: ' + errorMessage);
// // // // // // // // //         }
// // // // // // // // //       } else {
// // // // // // // // //         alert('Investment failed: ' + (error.message || 'Unknown error'));
// // // // // // // // //       }
// // // // // // // // //     } finally {
// // // // // // // // //       setInvesting(false);
// // // // // // // // //       // Reset processing flag after a delay to prevent rapid successive clicks
// // // // // // // // //       setTimeout(() => {
// // // // // // // // //         isProcessingRef.current = false;
// // // // // // // // //       }, 1000);
// // // // // // // // //     }
// // // // // // // // //   };
  
// // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // //     if (amount === undefined || amount === null || isNaN(amount)) {
// // // // // // // // //       return '$0';
// // // // // // // // //     }
// // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // //       style: 'currency',
// // // // // // // // //       currency: 'USD',
// // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // //     }).format(amount);
// // // // // // // // //   };
  
// // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // //     if (!dateString) return 'N/A';
// // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // //       year: 'numeric',
// // // // // // // // //       month: 'short',
// // // // // // // // //       day: 'numeric',
// // // // // // // // //     });
// // // // // // // // //   };
  
// // // // // // // // //   const fundingProgress = projectDetails && projectDetails.fundingGoal && projectDetails.currentFunding ? 
// // // // // // // // //     (projectDetails.currentFunding / projectDetails.fundingGoal) * 100 : 0;
  
// // // // // // // // //   if (loading) {
// // // // // // // // //     return (
// // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // //         <div className="project-details-modal loading">
// // // // // // // // //           <div className="spinner"></div>
// // // // // // // // //           <p>Loading project details...</p>
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //     );
// // // // // // // // //   }
  
// // // // // // // // //   if (error && !projectDetails) {
// // // // // // // // //     return (
// // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // //           <div className="error-icon">
// // // // // // // // //             <FaExclamationTriangle />
// // // // // // // // //           </div>
// // // // // // // // //           <h3>Error</h3>
// // // // // // // // //           <p>{error}</p>
// // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //     );
// // // // // // // // //   }
  
// // // // // // // // //   if (!projectDetails) {
// // // // // // // // //     return (
// // // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // // //         <div className="project-details-modal error">
// // // // // // // // //           <div className="error-icon">
// // // // // // // // //             <FaExclamationTriangle />
// // // // // // // // //           </div>
// // // // // // // // //           <h3>No Data Available</h3>
// // // // // // // // //           <p>Unable to load project details. Please try again later.</p>
// // // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //     );
// // // // // // // // //   }
  
// // // // // // // // //   return (
// // // // // // // // //     <div className="project-details-modal-overlay" onClick={onClose}>
// // // // // // // // //       <div className="project-details-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // //         <div className="modal-header">
// // // // // // // // //           <h2>{projectDetails.title || 'Untitled Project'}</h2>
// // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // //             <FaTimes />
// // // // // // // // //           </button>
// // // // // // // // //         </div>
        
// // // // // // // // //         <div className="modal-content">
// // // // // // // // //           <div className="project-header">
// // // // // // // // //             <div className="project-status">
// // // // // // // // //               <span className={`status-badge status-${projectDetails.status || 'unknown'}`}>
// // // // // // // // //                 {projectDetails.status || 'Unknown'}
// // // // // // // // //               </span>
// // // // // // // // //             </div>
// // // // // // // // //             <div className="project-category">{projectDetails.category || 'Uncategorized'}</div>
// // // // // // // // //           </div>
          
// // // // // // // // //           <div className="project-description">
// // // // // // // // //             <h3>Description</h3>
// // // // // // // // //             <p>{projectDetails.description || 'No description available'}</p>
// // // // // // // // //           </div>
          
// // // // // // // // //           <div className="project-funding">
// // // // // // // // //             <h3>Funding Information</h3>
// // // // // // // // //             <div className="funding-stats">
// // // // // // // // //               <div className="funding-stat">
// // // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.fundingGoal)}</div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="funding-stat">
// // // // // // // // //                 <div className="funding-label">Current Funding</div>
// // // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.currentFunding)}</div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="funding-stat">
// // // // // // // // //                 <div className="funding-label">Progress</div>
// // // // // // // // //                 <div className="funding-value">{fundingProgress.toFixed(2)}%</div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="funding-bar">
// // // // // // // // //               <div 
// // // // // // // // //                 className="funding-progress" 
// // // // // // // // //                 style={{ width: `${fundingProgress}%` }}
// // // // // // // // //               ></div>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
          
// // // // // // // // //           <div className="project-meta">
// // // // // // // // //             <h3>Project Details</h3>
// // // // // // // // //             <div className="meta-grid">
// // // // // // // // //               <div className="meta-item">
// // // // // // // // //                 <div className="meta-icon"><FaUser /></div>
// // // // // // // // //                 <div>
// // // // // // // // //                   <div className="meta-label">Creator</div>
// // // // // // // // //                   <div className="meta-value">
// // // // // // // // //                     {projectDetails.creatorId?.name || 
// // // // // // // // //                      projectDetails.creator?.name || 
// // // // // // // // //                      'Unknown'}
// // // // // // // // //                   </div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="meta-item">
// // // // // // // // //                 <div className="meta-icon"><FaCalendarAlt /></div>
// // // // // // // // //                 <div>
// // // // // // // // //                   <div className="meta-label">Created</div>
// // // // // // // // //                   <div className="meta-value">{formatDate(projectDetails.createdAt)}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="meta-item">
// // // // // // // // //                 <div className="meta-icon"><FaProjectDiagram /></div>
// // // // // // // // //                 <div>
// // // // // // // // //                   <div className="meta-label">Backers</div>
// // // // // // // // //                   <div className="meta-value">{projectDetails.backers || 0}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
          
// // // // // // // // //           {/* Wallet Information */}
// // // // // // // // //           <div className="wallet-info">
// // // // // // // // //             <h3>Your Wallet</h3>
// // // // // // // // //             <div className="wallet-balance">
// // // // // // // // //               <div className="wallet-label">Available Balance</div>
// // // // // // // // //               <div className="wallet-amount">{formatCurrency(walletBalance)}</div>
// // // // // // // // //               <button 
// // // // // // // // //                 className="fund-wallet-btn"
// // // // // // // // //                 onClick={() => setShowFundWalletModal(true)}
// // // // // // // // //               >
// // // // // // // // //                 <FaWallet /> Fund Wallet
// // // // // // // // //               </button>
// // // // // // // // //             </div>
// // // // // // // // //             <p className="wallet-note">This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // // //           </div>
          
// // // // // // // // //           {/* Investment Section */}
// // // // // // // // //           {onInvest && (
// // // // // // // // //             <div className="investment-section">
// // // // // // // // //               <h3>Invest in this Project</h3>
// // // // // // // // //               <div className="investment-form">
// // // // // // // // //                 <div className="form-group">
// // // // // // // // //                   <label htmlFor="investment-amount">Investment Amount (USD)</label>
// // // // // // // // //                   <input
// // // // // // // // //                     type="number"
// // // // // // // // //                     id="investment-amount"
// // // // // // // // //                     value={investmentAmount}
// // // // // // // // //                     onChange={(e) => setInvestmentAmount(e.target.value)}
// // // // // // // // //                     placeholder="Enter amount"
// // // // // // // // //                     min="1"
// // // // // // // // //                     max={walletBalance}
// // // // // // // // //                   />
// // // // // // // // //                   {parseFloat(investmentAmount) > walletBalance && investmentAmount && (
// // // // // // // // //                     <p className="insufficient-funds">Insufficient funds in your wallet</p>
// // // // // // // // //                   )}
// // // // // // // // //                 </div>
// // // // // // // // //                 <button 
// // // // // // // // //                   className="invest-btn"
// // // // // // // // //                   onClick={handleInvest}
// // // // // // // // //                   disabled={investing || !investmentAmount || parseFloat(investmentAmount) > walletBalance}
// // // // // // // // //                 >
// // // // // // // // //                   {investing ? (
// // // // // // // // //                     <>
// // // // // // // // //                       <FaSpinner className="spinner" />
// // // // // // // // //                       Processing...
// // // // // // // // //                     </>
// // // // // // // // //                   ) : (
// // // // // // // // //                     'Invest Now'
// // // // // // // // //                   )}
// // // // // // // // //                 </button>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
// // // // // // // // //           )}
          
// // // // // // // // //           {/* Project Links */}
// // // // // // // // //           <div className="project-links">
// // // // // // // // //             <h3>External Links</h3>
// // // // // // // // //             {projectDetails.website && (
// // // // // // // // //               <a href={projectDetails.website} target="_blank" rel="noopener noreferrer">
// // // // // // // // //                 <FaExternalLinkAlt /> Visit Website
// // // // // // // // //               </a>
// // // // // // // // //             )}
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //       </div>
      
// // // // // // // // //       {/* Fund Wallet Modal */}
// // // // // // // // //       {showFundWalletModal && (
// // // // // // // // //         <div className="fund-wallet-modal-overlay" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // // //           <div className="fund-wallet-modal" onClick={e => e.stopPropagation()}>
// // // // // // // // //             <div className="modal-header">
// // // // // // // // //               <h2>Fund Your Wallet</h2>
// // // // // // // // //               <button className="close-btn" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // // //                 <FaTimes />
// // // // // // // // //               </button>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="modal-content">
// // // // // // // // //               <div className="form-group">
// // // // // // // // //                 <label htmlFor="fund-amount">Amount (USD)</label>
// // // // // // // // //                 <input
// // // // // // // // //                   type="number"
// // // // // // // // //                   id="fund-amount"
// // // // // // // // //                   value={fundAmount}
// // // // // // // // //                   onChange={(e) => setFundAmount(e.target.value)}
// // // // // // // // //                   placeholder="Enter amount"
// // // // // // // // //                   min="1"
// // // // // // // // //                 />
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="wallet-note">
// // // // // // // // //                 <p>This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="modal-actions">
// // // // // // // // //                 <button 
// // // // // // // // //                   className="btn btn-secondary"
// // // // // // // // //                   onClick={() => setShowFundWalletModal(false)}
// // // // // // // // //                 >
// // // // // // // // //                   Cancel
// // // // // // // // //                 </button>
// // // // // // // // //                 <button 
// // // // // // // // //                   className="btn btn-primary"
// // // // // // // // //                   onClick={handleFundWallet}
// // // // // // // // //                 >
// // // // // // // // //                   Fund Wallet
// // // // // // // // //                 </button>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //       )}
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default ProjectDetails;












// // // // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // // // // import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaUser, FaExternalLinkAlt, FaWallet, FaSpinner, FaExclamationTriangle, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
// // // // // // // // import { projectAPI, investorAPI } from '../../services/api';
// // // // // // // // import './ProjectDetails.css';

// // // // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // // // //   const [projectDetails, setProjectDetails] = useState(null);
// // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // //   const [error, setError] = useState(null);
// // // // // // // //   const [investmentAmount, setInvestmentAmount] = useState('');
// // // // // // // //   const [investing, setInvesting] = useState(false);
// // // // // // // //   const [walletBalance, setWalletBalance] = useState(0);
// // // // // // // //   const [showFundWalletModal, setShowFundWalletModal] = useState(false);
// // // // // // // //   const [fundAmount, setFundAmount] = useState('');
// // // // // // // //   const [showInvestmentModal, setShowInvestmentModal] = useState(false);
// // // // // // // //   const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  
// // // // // // // //   // Ref to prevent double-clicks
// // // // // // // //   const isProcessingRef = useRef(false);
  
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (project) {
// // // // // // // //       fetchProjectDetails();
// // // // // // // //       fetchWalletBalance();
// // // // // // // //     }
// // // // // // // //   }, [project]);
  
// // // // // // // //   const fetchWalletBalance = async () => {
// // // // // // // //     try {
// // // // // // // //       const response = await investorAPI.getWalletBalance();
// // // // // // // //       if (response.data && response.data.success) {
// // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // //       }
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Error fetching wallet balance:', error);
// // // // // // // //     }
// // // // // // // //   };
  
// // // // // // // //   const fetchProjectDetails = async () => {
// // // // // // // //     setLoading(true);
// // // // // // // //     setError(null);
    
// // // // // // // //     try {
// // // // // // // //       const projectId = project._id || project.id;
// // // // // // // //       if (!projectId) {
// // // // // // // //         throw new Error('Project ID is missing');
// // // // // // // //       }
      
// // // // // // // //       console.log('Fetching project details for ID:', projectId);
// // // // // // // //       const response = await projectAPI.getById(projectId);
      
// // // // // // // //       if (response.data && response.data.success) {
// // // // // // // //         let projectData;
        
// // // // // // // //         if (response.data.data && response.data.data.project) {
// // // // // // // //           projectData = response.data.data.project;
// // // // // // // //         } else if (response.data.data) {
// // // // // // // //           projectData = response.data.data;
// // // // // // // //         } else if (response.data.project) {
// // // // // // // //           projectData = response.data.project;
// // // // // // // //         } else {
// // // // // // // //           projectData = response.data;
// // // // // // // //         }
        
// // // // // // // //         if (projectData) {
// // // // // // // //           setProjectDetails(projectData);
// // // // // // // //         } else {
// // // // // // // //           throw new Error('No project data in response');
// // // // // // // //         }
// // // // // // // //       } else {
// // // // // // // //         throw new Error(response.data?.message || 'Failed to fetch project details');
// // // // // // // //       }
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Error fetching project details:', error);
// // // // // // // //       setError(error.message || 'Failed to load project details');
      
// // // // // // // //       if (project) {
// // // // // // // //         setProjectDetails(project);
// // // // // // // //       }
// // // // // // // //     } finally {
// // // // // // // //       setLoading(false);
// // // // // // // //     }
// // // // // // // //   };
  
// // // // // // // //   const handleFundWallet = async () => {
// // // // // // // //     if (!fundAmount || isNaN(fundAmount) || parseFloat(fundAmount) <= 0) {
// // // // // // // //       showNotification('error', 'Please enter a valid amount');
// // // // // // // //       return;
// // // // // // // //     }
    
// // // // // // // //     try {
// // // // // // // //       const response = await investorAPI.fundWallet(parseFloat(fundAmount));
      
// // // // // // // //       if (response.data && response.data.success) {
// // // // // // // //         showNotification('success', 'Wallet funded successfully!');
// // // // // // // //         setFundAmount('');
// // // // // // // //         setShowFundWalletModal(false);
// // // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // // //       } else {
// // // // // // // //         showNotification('error', 'Failed to fund wallet: ' + (response.data?.message || 'Unknown error'));
// // // // // // // //       }
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Error funding wallet:', error);
// // // // // // // //       showNotification('error', 'Failed to fund wallet: ' + (error.response?.data?.message || error.message));
// // // // // // // //     }
// // // // // // // //   };
  
// // // // // // // //   const handleInvest = async () => {
// // // // // // // //     if (isProcessingRef.current) {
// // // // // // // //       return;
// // // // // // // //     }
    
// // // // // // // //     if (!investmentAmount || isNaN(investmentAmount) || parseFloat(investmentAmount) <= 0) {
// // // // // // // //       showNotification('error', 'Please enter a valid investment amount');
// // // // // // // //       return;
// // // // // // // //     }
    
// // // // // // // //     if (parseFloat(investmentAmount) > walletBalance) {
// // // // // // // //       showNotification('error', 'Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // //       setShowFundWalletModal(true);
// // // // // // // //       return;
// // // // // // // //     }
    
// // // // // // // //     isProcessingRef.current = true;
// // // // // // // //     setInvesting(true);
    
// // // // // // // //     try {
// // // // // // // //       const projectId = projectDetails._id || projectDetails.id;
// // // // // // // //       const investmentData = {
// // // // // // // //         projectId,
// // // // // // // //         amount: parseFloat(investmentAmount),
// // // // // // // //         investmentType: 'equity',
// // // // // // // //         expectedReturn: 20
// // // // // // // //       };
      
// // // // // // // //       console.log('Making investment with data:', investmentData);
// // // // // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // // // // //       if (response.data && response.data.success) {
// // // // // // // //         showNotification('success', 'Investment successful! Your investment has been processed.');
// // // // // // // //         setInvestmentAmount('');
// // // // // // // //         fetchProjectDetails();
// // // // // // // //         fetchWalletBalance();
        
// // // // // // // //         if (onInvest) {
// // // // // // // //           onInvest(projectId, parseFloat(investmentAmount));
// // // // // // // //         }
        
// // // // // // // //         // Close modal after successful investment
// // // // // // // //         setTimeout(() => {
// // // // // // // //           onClose();
// // // // // // // //         }, 2000);
// // // // // // // //       } else {
// // // // // // // //         const errorMessage = response.data?.message || 'Investment failed';
        
// // // // // // // //         if (errorMessage.includes('already invested')) {
// // // // // // // //           showNotification('warning', 'You have already invested in this project. You can only invest once per project.');
// // // // // // // //         } else {
// // // // // // // //           showNotification('error', 'Investment failed: ' + errorMessage);
// // // // // // // //         }
        
// // // // // // // //         fetchProjectDetails();
// // // // // // // //         fetchWalletBalance();
// // // // // // // //       }
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Error making investment:', error);
      
// // // // // // // //       if (error.response && error.response.data && error.response.data.message) {
// // // // // // // //         const errorMessage = error.response.data.message;
        
// // // // // // // //         if (errorMessage.includes('Already invested')) {
// // // // // // // //           showNotification('warning', 'You have already invested in this project. You can only invest once per project.');
// // // // // // // //         } else if (errorMessage.includes('Insufficient wallet balance')) {
// // // // // // // //           showNotification('error', 'Insufficient wallet balance. Please fund your wallet first.');
// // // // // // // //           setShowFundWalletModal(true);
// // // // // // // //         } else {
// // // // // // // //           showNotification('error', 'Investment failed: ' + errorMessage);
// // // // // // // //         }
// // // // // // // //       } else {
// // // // // // // //         showNotification('error', 'Investment failed: ' + (error.message || 'Unknown error'));
// // // // // // // //       }
      
// // // // // // // //       fetchProjectDetails();
// // // // // // // //       fetchWalletBalance();
// // // // // // // //     } finally {
// // // // // // // //       setInvesting(false);
// // // // // // // //       setTimeout(() => {
// // // // // // // //         isProcessingRef.current = false;
// // // // // // // //       }, 1000);
// // // // // // // //     }
// // // // // // // //   };
  
// // // // // // // //   const showNotification = (type, message) => {
// // // // // // // //     setNotification({ show: true, type, message });
// // // // // // // //     setTimeout(() => {
// // // // // // // //       setNotification({ show: false, type: '', message: '' });
// // // // // // // //     }, 5000);
// // // // // // // //   };
  
// // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // //     if (amount === undefined || amount === null || isNaN(amount)) {
// // // // // // // //       return '$0';
// // // // // // // //     }
// // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // //       style: 'currency',
// // // // // // // //       currency: 'USD',
// // // // // // // //       minimumFractionDigits: 0,
// // // // // // // //       maximumFractionDigits: 0,
// // // // // // // //     }).format(amount);
// // // // // // // //   };
  
// // // // // // // //   const formatDate = (dateString) => {
// // // // // // // //     if (!dateString) return 'N/A';
// // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // //       year: 'numeric',
// // // // // // // //       month: 'short',
// // // // // // // //       day: 'numeric',
// // // // // // // //     });
// // // // // // // //   };
  
// // // // // // // //   const fundingProgress = projectDetails && projectDetails.fundingGoal && projectDetails.currentFunding ? 
// // // // // // // //     (projectDetails.currentFunding / projectDetails.fundingGoal) * 100 : 0;
  
// // // // // // // //   // Check if user has already invested in this project
// // // // // // // //   const hasInvested = projectDetails && projectDetails.investments && 
// // // // // // // //     projectDetails.investments.some(inv => inv.investorId === localStorage.getItem('userId'));
  
// // // // // // // //   if (loading) {
// // // // // // // //     return (
// // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // //         <div className="project-details-modal loading">
// // // // // // // //           <div className="spinner"></div>
// // // // // // // //           <p>Loading project details...</p>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     );
// // // // // // // //   }
  
// // // // // // // //   if (error && !projectDetails) {
// // // // // // // //     return (
// // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // //         <div className="project-details-modal error">
// // // // // // // //           <div className="error-icon">
// // // // // // // //             <FaExclamationTriangle />
// // // // // // // //           </div>
// // // // // // // //           <h3>Error</h3>
// // // // // // // //           <p>{error}</p>
// // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     );
// // // // // // // //   }
  
// // // // // // // //   if (!projectDetails) {
// // // // // // // //     return (
// // // // // // // //       <div className="project-details-modal-overlay">
// // // // // // // //         <div className="project-details-modal error">
// // // // // // // //           <div className="error-icon">
// // // // // // // //             <FaExclamationTriangle />
// // // // // // // //           </div>
// // // // // // // //           <h3>No Data Available</h3>
// // // // // // // //           <p>Unable to load project details. Please try again later.</p>
// // // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     );
// // // // // // // //   }
  
// // // // // // // //   return (
// // // // // // // //     <div className="project-details-modal-overlay" onClick={onClose}>
// // // // // // // //       <div className="project-details-modal" onClick={e => e.stopPropagation()}>
// // // // // // // //         {/* Notification */}
// // // // // // // //         {notification.show && (
// // // // // // // //           <div className={`notification notification-${notification.type}`}>
// // // // // // // //             <div className="notification-icon">
// // // // // // // //               {notification.type === 'success' && <FaCheckCircle />}
// // // // // // // //               {notification.type === 'error' && <FaExclamationTriangle />}
// // // // // // // //               {notification.type === 'warning' && <FaInfoCircle />}
// // // // // // // //             </div>
// // // // // // // //             <div className="notification-message">
// // // // // // // //               {notification.message}
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         )}
        
// // // // // // // //         <div className="modal-header">
// // // // // // // //           <h2>{projectDetails.title || 'Untitled Project'}</h2>
// // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // //             <FaTimes />
// // // // // // // //           </button>
// // // // // // // //         </div>
        
// // // // // // // //         <div className="modal-content">
// // // // // // // //           <div className="project-header">
// // // // // // // //             <div className="project-status">
// // // // // // // //               <span className={`status-badge status-${projectDetails.status || 'unknown'}`}>
// // // // // // // //                 {projectDetails.status || 'Unknown'}
// // // // // // // //               </span>
// // // // // // // //             </div>
// // // // // // // //             <div className="project-category">{projectDetails.category || 'Uncategorized'}</div>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="project-description">
// // // // // // // //             <h3>Description</h3>
// // // // // // // //             <p>{projectDetails.description || 'No description available'}</p>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="project-funding">
// // // // // // // //             <h3>Funding Information</h3>
// // // // // // // //             <div className="funding-stats">
// // // // // // // //               <div className="funding-stat">
// // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.fundingGoal)}</div>
// // // // // // // //               </div>
// // // // // // // //               <div className="funding-stat">
// // // // // // // //                 <div className="funding-label">Current Funding</div>
// // // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.currentFunding)}</div>
// // // // // // // //               </div>
// // // // // // // //               <div className="funding-stat">
// // // // // // // //                 <div className="funding-label">Progress</div>
// // // // // // // //                 <div className="funding-value">{fundingProgress.toFixed(2)}%</div>
// // // // // // // //               </div>
// // // // // // // //             </div>
            
// // // // // // // //             <div className="funding-bar">
// // // // // // // //               <div 
// // // // // // // //                 className="funding-progress" 
// // // // // // // //                 style={{ width: `${fundingProgress}%` }}
// // // // // // // //               ></div>
// // // // // // // //             </div>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="project-meta">
// // // // // // // //             <h3>Project Details</h3>
// // // // // // // //             <div className="meta-grid">
// // // // // // // //               <div className="meta-item">
// // // // // // // //                 <div className="meta-icon"><FaUser /></div>
// // // // // // // //                 <div>
// // // // // // // //                   <div className="meta-label">Creator</div>
// // // // // // // //                   <div className="meta-value">
// // // // // // // //                     {projectDetails.creatorId?.name || 
// // // // // // // //                      projectDetails.creator?.name || 
// // // // // // // //                      'Unknown'}
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //               <div className="meta-item">
// // // // // // // //                 <div className="meta-icon"><FaCalendarAlt /></div>
// // // // // // // //                 <div>
// // // // // // // //                   <div className="meta-label">Created</div>
// // // // // // // //                   <div className="meta-value">{formatDate(projectDetails.createdAt)}</div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //               <div className="meta-item">
// // // // // // // //                 <div className="meta-icon"><FaProjectDiagram /></div>
// // // // // // // //                 <div>
// // // // // // // //                   <div className="meta-label">Backers</div>
// // // // // // // //                   <div className="meta-value">{projectDetails.backers || 0}</div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           </div>
          
// // // // // // // //           {/* Wallet Information */}
// // // // // // // //           <div className="wallet-info">
// // // // // // // //             <h3>Your Wallet</h3>
// // // // // // // //             <div className="wallet-balance">
// // // // // // // //               <div className="wallet-label">Available Balance</div>
// // // // // // // //               <div className="wallet-amount">{formatCurrency(walletBalance)}</div>
// // // // // // // //               <button 
// // // // // // // //                 className="fund-wallet-btn"
// // // // // // // //                 onClick={() => setShowFundWalletModal(true)}
// // // // // // // //               >
// // // // // // // //                 <FaWallet /> Fund Wallet
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //             <p className="wallet-note">This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // //           </div>
          
// // // // // // // //           {/* Investment Section */}
// // // // // // // //           {onInvest && (
// // // // // // // //             <div className="investment-section">
// // // // // // // //               <h3>Invest in this Project</h3>
              
// // // // // // // //               {hasInvested ? (
// // // // // // // //                 <div className="already-invested">
// // // // // // // //                   <div className="already-invested-icon">
// // // // // // // //                     <FaCheckCircle />
// // // // // // // //                   </div>
// // // // // // // //                   <p>You have already invested in this project.</p>
// // // // // // // //                   <p>Your investment: {formatCurrency(
// // // // // // // //                     projectDetails.investments.find(inv => inv.investorId === localStorage.getItem('userId'))?.amount || 0
// // // // // // // //                   )}</p>
// // // // // // // //                 </div>
// // // // // // // //               ) : (
// // // // // // // //                 <div className="investment-form">
// // // // // // // //                   <div className="form-group">
// // // // // // // //                     <label htmlFor="investment-amount">Investment Amount (USD)</label>
// // // // // // // //                     <input
// // // // // // // //                       type="number"
// // // // // // // //                       id="investment-amount"
// // // // // // // //                       value={investmentAmount}
// // // // // // // //                       onChange={(e) => setInvestmentAmount(e.target.value)}
// // // // // // // //                       placeholder="Enter amount"
// // // // // // // //                       min="1"
// // // // // // // //                       max={walletBalance}
// // // // // // // //                     />
// // // // // // // //                     {parseFloat(investmentAmount) > walletBalance && investmentAmount && (
// // // // // // // //                       <p className="insufficient-funds">Insufficient funds in your wallet</p>
// // // // // // // //                     )}
// // // // // // // //                   </div>
// // // // // // // //                   <button 
// // // // // // // //                     className="invest-btn"
// // // // // // // //                     onClick={() => setShowInvestmentModal(true)}
// // // // // // // //                     disabled={investing || !investmentAmount || parseFloat(investmentAmount) > walletBalance}
// // // // // // // //                   >
// // // // // // // //                     {investing ? (
// // // // // // // //                       <>
// // // // // // // //                         <FaSpinner className="spinner" />
// // // // // // // //                         Processing...
// // // // // // // //                       </>
// // // // // // // //                     ) : (
// // // // // // // //                       'Invest Now'
// // // // // // // //                     )}
// // // // // // // //                   </button>
// // // // // // // //                 </div>
// // // // // // // //               )}
// // // // // // // //             </div>
// // // // // // // //           )}
          
// // // // // // // //           {/* Project Links */}
// // // // // // // //           <div className="project-links">
// // // // // // // //             <h3>External Links</h3>
// // // // // // // //             {projectDetails.website && (
// // // // // // // //               <a href={projectDetails.website} target="_blank" rel="noopener noreferrer">
// // // // // // // //                 <FaExternalLinkAlt /> Visit Website
// // // // // // // //               </a>
// // // // // // // //             )}
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>
      
// // // // // // // //       {/* Investment Confirmation Modal */}
// // // // // // // //       {showInvestmentModal && (
// // // // // // // //         <div className="investment-modal-overlay" onClick={() => setShowInvestmentModal(false)}>
// // // // // // // //           <div className="investment-modal" onClick={e => e.stopPropagation()}>
// // // // // // // //             <div className="modal-header">
// // // // // // // //               <h2>Confirm Investment</h2>
// // // // // // // //               <button className="close-btn" onClick={() => setShowInvestmentModal(false)}>
// // // // // // // //                 <FaTimes />
// // // // // // // //               </button>
// // // // // // // //             </div>
            
// // // // // // // //             <div className="modal-content">
// // // // // // // //               <div className="investment-summary">
// // // // // // // //                 <h3>Investment Summary</h3>
// // // // // // // //                 <div className="summary-item">
// // // // // // // //                   <span className="summary-label">Project:</span>
// // // // // // // //                   <span className="summary-value">{projectDetails.title}</span>
// // // // // // // //                 </div>
// // // // // // // //                 <div className="summary-item">
// // // // // // // //                   <span className="summary-label">Investment Amount:</span>
// // // // // // // //                   <span className="summary-value">{formatCurrency(parseFloat(investmentAmount))}</span>
// // // // // // // //                 </div>
// // // // // // // //                 <div className="summary-item">
// // // // // // // //                   <span className="summary-label">Expected Return:</span>
// // // // // // // //                   <span className="summary-value">20%</span>
// // // // // // // //                 </div>
// // // // // // // //                 <div className="summary-item">
// // // // // // // //                   <span className="summary-label">Wallet Balance After:</span>
// // // // // // // //                   <span className="summary-value">{formatCurrency(walletBalance - parseFloat(investmentAmount))}</span>
// // // // // // // //                 </div>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="investment-disclaimer">
// // // // // // // //                 <FaInfoCircle />
// // // // // // // //                 <p>This is a demo investment. No real money will be transferred.</p>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="modal-actions">
// // // // // // // //                 <button 
// // // // // // // //                   className="btn btn-secondary"
// // // // // // // //                   onClick={() => setShowInvestmentModal(false)}
// // // // // // // //                 >
// // // // // // // //                   Cancel
// // // // // // // //                 </button>
// // // // // // // //                 <button 
// // // // // // // //                   className="btn btn-primary"
// // // // // // // //                   onClick={handleInvest}
// // // // // // // //                 >
// // // // // // // //                   Confirm Investment
// // // // // // // //                 </button>
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
      
// // // // // // // //       {/* Fund Wallet Modal */}
// // // // // // // //       {showFundWalletModal && (
// // // // // // // //         <div className="fund-wallet-modal-overlay" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // //           <div className="fund-wallet-modal" onClick={e => e.stopPropagation()}>
// // // // // // // //             <div className="modal-header">
// // // // // // // //               <h2>Fund Your Wallet</h2>
// // // // // // // //               <button className="close-btn" onClick={() => setShowFundWalletModal(false)}>
// // // // // // // //                 <FaTimes />
// // // // // // // //               </button>
// // // // // // // //             </div>
            
// // // // // // // //             <div className="modal-content">
// // // // // // // //               <div className="form-group">
// // // // // // // //                 <label htmlFor="fund-amount">Amount (USD)</label>
// // // // // // // //                 <input
// // // // // // // //                   type="number"
// // // // // // // //                   id="fund-amount"
// // // // // // // //                   value={fundAmount}
// // // // // // // //                   onChange={(e) => setFundAmount(e.target.value)}
// // // // // // // //                   placeholder="Enter amount"
// // // // // // // //                   min="1"
// // // // // // // //                 />
// // // // // // // //               </div>
              
// // // // // // // //               <div className="wallet-note">
// // // // // // // //                 <p>This is a demo wallet. Funds added here are not real money.</p>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="modal-actions">
// // // // // // // //                 <button 
// // // // // // // //                   className="btn btn-secondary"
// // // // // // // //                   onClick={() => setShowFundWalletModal(false)}
// // // // // // // //                 >
// // // // // // // //                   Cancel
// // // // // // // //                 </button>
// // // // // // // //                 <button 
// // // // // // // //                   className="btn btn-primary"
// // // // // // // //                   onClick={handleFundWallet}
// // // // // // // //                 >
// // // // // // // //                   Fund Wallet
// // // // // // // //                 </button>
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default ProjectDetails;






// // // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // // // import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaUser, FaExternalLinkAlt, FaWallet, FaSpinner, FaExclamationTriangle, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
// // // // // // // import { projectAPI, investorAPI } from '../../services/api';
// // // // // // // import './ProjectDetails.css';

// // // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // // //   const [projectDetails, setProjectDetails] = useState(null);
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [error, setError] = useState(null);
// // // // // // //   const [investmentAmount, setInvestmentAmount] = useState('');
// // // // // // //   const [investing, setInvesting] = useState(false);
// // // // // // //   const [walletBalance, setWalletBalance] = useState(0);
// // // // // // //   const [showFundWalletModal, setShowFundWalletModal] = useState(false);
// // // // // // //   const [fundAmount, setFundAmount] = useState('');
// // // // // // //   const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  
// // // // // // //   // Ref to prevent double-clicks
// // // // // // //   const isProcessingRef = useRef(false);
  
// // // // // // //   useEffect(() => {
// // // // // // //     if (project) {
// // // // // // //       fetchProjectDetails();
// // // // // // //       fetchWalletBalance();
// // // // // // //     }
// // // // // // //   }, [project]);
  
// // // // // // //   const fetchWalletBalance = async () => {
// // // // // // //     try {
// // // // // // //       const response = await investorAPI.getWalletBalance();
// // // // // // //       if (response.data && response.data.success) {
// // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Error fetching wallet balance:', error);
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   const fetchProjectDetails = async () => {
// // // // // // //     setLoading(true);
// // // // // // //     setError(null);
    
// // // // // // //     try {
// // // // // // //       const projectId = project._id || project.id;
// // // // // // //       if (!projectId) {
// // // // // // //         throw new Error('Project ID is missing');
// // // // // // //       }
      
// // // // // // //       console.log('Fetching project details for ID:', projectId);
// // // // // // //       const response = await projectAPI.getById(projectId);
      
// // // // // // //       if (response.data && response.data.success) {
// // // // // // //         let projectData;
        
// // // // // // //         if (response.data.data && response.data.data.project) {
// // // // // // //           projectData = response.data.data.project;
// // // // // // //         } else if (response.data.data) {
// // // // // // //           projectData = response.data.data;
// // // // // // //         } else if (response.data.project) {
// // // // // // //           projectData = response.data.project;
// // // // // // //         } else {
// // // // // // //           projectData = response.data;
// // // // // // //         }
        
// // // // // // //         if (projectData) {
// // // // // // //           setProjectDetails(projectData);
// // // // // // //         } else {
// // // // // // //           throw new Error('No project data in response');
// // // // // // //         }
// // // // // // //       } else {
// // // // // // //         throw new Error(response.data?.message || 'Failed to fetch project details');
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Error fetching project details:', error);
// // // // // // //       setError(error.message || 'Failed to load project details');
      
// // // // // // //       if (project) {
// // // // // // //         setProjectDetails(project);
// // // // // // //       }
// // // // // // //     } finally {
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   const showNotificationMessage = (type, message) => {
// // // // // // //     setNotification({ show: true, type, message });
// // // // // // //     setTimeout(() => setNotification({ show: false, type: '', message: '' }), 5000);
// // // // // // //   };
  
// // // // // // //   const handleFundWallet = async () => {
// // // // // // //     if (!fundAmount || isNaN(fundAmount) || parseFloat(fundAmount) <= 0) {
// // // // // // //       showNotificationMessage('error', 'Please enter a valid amount');
// // // // // // //       return;
// // // // // // //     }
    
// // // // // // //     try {
// // // // // // //       const response = await investorAPI.fundWallet(parseFloat(fundAmount));
      
// // // // // // //       if (response.data && response.data.success) {
// // // // // // //         showNotificationMessage('success', 'Wallet funded successfully!');
// // // // // // //         setFundAmount('');
// // // // // // //         setShowFundWalletModal(false);
// // // // // // //         setWalletBalance(response.data.data.balance);
// // // // // // //       } else {
// // // // // // //         showNotificationMessage('error', 'Failed to fund wallet: ' + (response.data?.message || 'Unknown error'));
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Error funding wallet:', error);
// // // // // // //       showNotificationMessage('error', 'Failed to fund wallet: ' + (error.response?.data?.message || error.message));
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   const handleInvest = async () => {
// // // // // // //     if (isProcessingRef.current) {
// // // // // // //       console.log('Investment already processing, ignoring duplicate click');
// // // // // // //       return;
// // // // // // //     }
    
// // // // // // //     if (!investmentAmount || isNaN(investmentAmount) || parseFloat(investmentAmount) <= 0) {
// // // // // // //       showNotificationMessage('error', 'Please enter a valid investment amount');
// // // // // // //       return;
// // // // // // //     }
    
// // // // // // //     if (parseFloat(investmentAmount) > walletBalance) {
// // // // // // //       showNotificationMessage('error', 'Insufficient wallet balance. Please fund your wallet first.');
// // // // // // //       setShowFundWalletModal(true);
// // // // // // //       return;
// // // // // // //     }
    
// // // // // // //     isProcessingRef.current = true;
// // // // // // //     setInvesting(true);
    
// // // // // // //     try {
// // // // // // //       const projectId = projectDetails._id || projectDetails.id;
// // // // // // //       const investmentData = {
// // // // // // //         projectId,
// // // // // // //         amount: parseFloat(investmentAmount),
// // // // // // //         investmentType: 'equity',
// // // // // // //         expectedReturn: 20
// // // // // // //       };
      
// // // // // // //       console.log('Making investment with data:', investmentData);
// // // // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // // // //       if (response.data && response.data.success) {
// // // // // // //         showNotificationMessage('success', 'Investment successful! Your investment has been processed.');
// // // // // // //         setInvestmentAmount('');
// // // // // // //         fetchProjectDetails();
// // // // // // //         fetchWalletBalance();
        
// // // // // // //         if (onInvest) {
// // // // // // //           onInvest(projectId, parseFloat(investmentAmount));
// // // // // // //         }
// // // // // // //       } else {
// // // // // // //         const errorMessage = response.data?.message || 'Investment failed';
        
// // // // // // //         if (errorMessage.includes('already invested')) {
// // // // // // //           showNotificationMessage('info', 'You have already invested in this project. You can only invest once per project.');
// // // // // // //           fetchProjectDetails();
// // // // // // //           fetchWalletBalance();
// // // // // // //         } else {
// // // // // // //           showNotificationMessage('error', 'Investment failed: ' + errorMessage);
// // // // // // //         }
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Error making investment:', error);
      
// // // // // // //       if (error.response && error.response.data && error.response.data.message) {
// // // // // // //         const errorMessage = error.response.data.message;
        
// // // // // // //         if (errorMessage.includes('Already invested')) {
// // // // // // //           showNotificationMessage('info', 'You have already invested in this project. You can only invest once per project.');
// // // // // // //           fetchProjectDetails();
// // // // // // //           fetchWalletBalance();
// // // // // // //         } else if (errorMessage.includes('Insufficient wallet balance')) {
// // // // // // //           showNotificationMessage('error', 'Insufficient wallet balance. Please fund your wallet first.');
// // // // // // //           setShowFundWalletModal(true);
// // // // // // //           fetchWalletBalance();
// // // // // // //         } else {
// // // // // // //           showNotificationMessage('error', 'Investment failed: ' + errorMessage);
// // // // // // //         }
// // // // // // //       } else {
// // // // // // //         showNotificationMessage('error', 'Investment failed: ' + (error.message || 'Unknown error'));
// // // // // // //       }
// // // // // // //     } finally {
// // // // // // //       setInvesting(false);
// // // // // // //       setTimeout(() => {
// // // // // // //         isProcessingRef.current = false;
// // // // // // //       }, 1000);
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   const formatCurrency = (amount) => {
// // // // // // //     if (amount === undefined || amount === null || isNaN(amount)) {
// // // // // // //       return '$0';
// // // // // // //     }
// // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // //       style: 'currency',
// // // // // // //       currency: 'USD',
// // // // // // //       minimumFractionDigits: 0,
// // // // // // //       maximumFractionDigits: 0,
// // // // // // //     }).format(amount);
// // // // // // //   };
  
// // // // // // //   const formatDate = (dateString) => {
// // // // // // //     if (!dateString) return 'N/A';
// // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // //       year: 'numeric',
// // // // // // //       month: 'short',
// // // // // // //       day: 'numeric',
// // // // // // //     });
// // // // // // //   };
  
// // // // // // //   const fundingProgress = projectDetails && projectDetails.fundingGoal && projectDetails.currentFunding ? 
// // // // // // //     (projectDetails.currentFunding / projectDetails.fundingGoal) * 100 : 0;
  
// // // // // // //   if (loading) {
// // // // // // //     return (
// // // // // // //       <div className="project-details-modal-overlay">
// // // // // // //         <div className="project-details-modal loading">
// // // // // // //           <div className="spinner"></div>
// // // // // // //           <p>Loading project details...</p>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     );
// // // // // // //   }
  
// // // // // // //   if (error && !projectDetails) {
// // // // // // //     return (
// // // // // // //       <div className="project-details-modal-overlay">
// // // // // // //         <div className="project-details-modal error">
// // // // // // //           <div className="error-icon">
// // // // // // //             <FaExclamationTriangle />
// // // // // // //           </div>
// // // // // // //           <h3>Error</h3>
// // // // // // //           <p>{error}</p>
// // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     );
// // // // // // //   }
  
// // // // // // //   if (!projectDetails) {
// // // // // // //     return (
// // // // // // //       <div className="project-details-modal-overlay">
// // // // // // //         <div className="project-details-modal error">
// // // // // // //           <div className="error-icon">
// // // // // // //             <FaExclamationTriangle />
// // // // // // //           </div>
// // // // // // //           <h3>No Data Available</h3>
// // // // // // //           <p>Unable to load project details. Please try again later.</p>
// // // // // // //           <button onClick={onClose}>Close</button>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     );
// // // // // // //   }
  
// // // // // // //   return (
// // // // // // //     <div className="project-details-modal-overlay" onClick={onClose}>
// // // // // // //       <div className="project-details-modal" onClick={e => e.stopPropagation()}>
// // // // // // //         {/* Notification Toast */}
// // // // // // //         {notification.show && (
// // // // // // //           <div className={`notification-toast ${notification.type}`}>
// // // // // // //             <div className="notification-icon">
// // // // // // //               {notification.type === 'success' && <FaCheckCircle />}
// // // // // // //               {notification.type === 'error' && <FaExclamationTriangle />}
// // // // // // //               {notification.type === 'info' && <FaInfoCircle />}
// // // // // // //             </div>
// // // // // // //             <div className="notification-message">{notification.message}</div>
// // // // // // //           </div>
// // // // // // //         )}
        
// // // // // // //         <div className="modal-header">
// // // // // // //           <h2>{projectDetails.title || 'Untitled Project'}</h2>
// // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // //             <FaTimes />
// // // // // // //           </button>
// // // // // // //         </div>
        
// // // // // // //         <div className="modal-content">
// // // // // // //           <div className="project-header">
// // // // // // //             <div className="project-status">
// // // // // // //               <span className={`status-badge status-${projectDetails.status || 'unknown'}`}>
// // // // // // //                 {projectDetails.status || 'Unknown'}
// // // // // // //               </span>
// // // // // // //             </div>
// // // // // // //             <div className="project-category">{projectDetails.category || 'Uncategorized'}</div>
// // // // // // //           </div>
          
// // // // // // //           <div className="project-description">
// // // // // // //             <h3>Description</h3>
// // // // // // //             <p>{projectDetails.description || 'No description available'}</p>
// // // // // // //           </div>
          
// // // // // // //           <div className="project-funding">
// // // // // // //             <h3>Funding Information</h3>
// // // // // // //             <div className="funding-stats">
// // // // // // //               <div className="funding-stat">
// // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.fundingGoal)}</div>
// // // // // // //               </div>
// // // // // // //               <div className="funding-stat">
// // // // // // //                 <div className="funding-label">Current Funding</div>
// // // // // // //                 <div className="funding-value">{formatCurrency(projectDetails.currentFunding)}</div>
// // // // // // //               </div>
// // // // // // //               <div className="funding-stat">
// // // // // // //                 <div className="funding-label">Progress</div>
// // // // // // //                 <div className="funding-value">{fundingProgress.toFixed(2)}%</div>
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             <div className="funding-bar">
// // // // // // //               <div 
// // // // // // //                 className="funding-progress" 
// // // // // // //                 style={{ width: `${fundingProgress}%` }}
// // // // // // //               ></div>
// // // // // // //             </div>
// // // // // // //           </div>
          
// // // // // // //           <div className="project-meta">
// // // // // // //             <h3>Project Details</h3>
// // // // // // //             <div className="meta-grid">
// // // // // // //               <div className="meta-item">
// // // // // // //                 <div className="meta-icon"><FaUser /></div>
// // // // // // //                 <div>
// // // // // // //                   <div className="meta-label">Creator</div>
// // // // // // //                   <div className="meta-value">
// // // // // // //                     {projectDetails.creatorId?.name || 
// // // // // // //                      projectDetails.creator?.name || 
// // // // // // //                      'Unknown'}
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //               <div className="meta-item">
// // // // // // //                 <div className="meta-icon"><FaCalendarAlt /></div>
// // // // // // //                 <div>
// // // // // // //                   <div className="meta-label">Created</div>
// // // // // // //                   <div className="meta-value">{formatDate(projectDetails.createdAt)}</div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //               <div className="meta-item">
// // // // // // //                 <div className="meta-icon"><FaProjectDiagram /></div>
// // // // // // //                 <div>
// // // // // // //                   <div className="meta-label">Backers</div>
// // // // // // //                   <div className="meta-value">{projectDetails.backers || 0}</div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>
          
// // // // // // //           {/* Wallet Information */}
// // // // // // //           <div className="wallet-info">
// // // // // // //             <h3>Your Wallet</h3>
// // // // // // //             <div className="wallet-balance">
// // // // // // //               <div className="wallet-label">Available Balance</div>
// // // // // // //               <div className="wallet-amount">{formatCurrency(walletBalance)}</div>
// // // // // // //               <button 
// // // // // // //                 className="fund-wallet-btn"
// // // // // // //                 onClick={() => setShowFundWalletModal(true)}
// // // // // // //               >
// // // // // // //                 <FaWallet /> Fund Wallet
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //             <p className="wallet-note">This is a demo wallet. Funds added here are not real money.</p>
// // // // // // //           </div>
          
// // // // // // //           {/* Investment Section */}
// // // // // // //           {onInvest && (
// // // // // // //             <div className="investment-section">
// // // // // // //               <h3>Invest in this Project</h3>
// // // // // // //               <div className="investment-form">
// // // // // // //                 <div className="form-group">
// // // // // // //                   <label htmlFor="investment-amount">Investment Amount (USD)</label>
// // // // // // //                   <input
// // // // // // //                     type="number"
// // // // // // //                     id="investment-amount"
// // // // // // //                     value={investmentAmount}
// // // // // // //                     onChange={(e) => setInvestmentAmount(e.target.value)}
// // // // // // //                     placeholder="Enter amount"
// // // // // // //                     min="1"
// // // // // // //                     max={walletBalance}
// // // // // // //                   />
// // // // // // //                   {parseFloat(investmentAmount) > walletBalance && investmentAmount && (
// // // // // // //                     <p className="insufficient-funds">Insufficient funds in your wallet</p>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //                 <button 
// // // // // // //                   className="invest-btn"
// // // // // // //                   onClick={handleInvest}
// // // // // // //                   disabled={investing || !investmentAmount || parseFloat(investmentAmount) > walletBalance}
// // // // // // //                 >
// // // // // // //                   {investing ? (
// // // // // // //                     <>
// // // // // // //                       <FaSpinner className="spinner" />
// // // // // // //                       Processing...
// // // // // // //                     </>
// // // // // // //                   ) : (
// // // // // // //                     'Invest Now'
// // // // // // //                   )}
// // // // // // //                 </button>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           )}
          
// // // // // // //           {/* Project Links */}
// // // // // // //           <div className="project-links">
// // // // // // //             <h3>External Links</h3>
// // // // // // //             {projectDetails.website && (
// // // // // // //               <a href={projectDetails.website} target="_blank" rel="noopener noreferrer">
// // // // // // //                 <FaExternalLinkAlt /> Visit Website
// // // // // // //               </a>
// // // // // // //             )}
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
      
// // // // // // //       {/* Fund Wallet Modal */}
// // // // // // //       {showFundWalletModal && (
// // // // // // //         <div className="fund-wallet-modal-overlay" onClick={() => setShowFundWalletModal(false)}>
// // // // // // //           <div className="fund-wallet-modal" onClick={e => e.stopPropagation()}>
// // // // // // //             <div className="modal-header">
// // // // // // //               <h2>Fund Your Wallet</h2>
// // // // // // //               <button className="close-btn" onClick={() => setShowFundWalletModal(false)}>
// // // // // // //                 <FaTimes />
// // // // // // //               </button>
// // // // // // //             </div>
            
// // // // // // //             <div className="modal-content">
// // // // // // //               <div className="form-group">
// // // // // // //                 <label htmlFor="fund-amount">Amount (USD)</label>
// // // // // // //                 <input
// // // // // // //                   type="number"
// // // // // // //                   id="fund-amount"
// // // // // // //                   value={fundAmount}
// // // // // // //                   onChange={(e) => setFundAmount(e.target.value)}
// // // // // // //                   placeholder="Enter amount"
// // // // // // //                   min="1"
// // // // // // //                 />
// // // // // // //               </div>
              
// // // // // // //               <div className="wallet-note">
// // // // // // //                 <p>This is a demo wallet. Funds added here are not real money.</p>
// // // // // // //               </div>
              
// // // // // // //               <div className="modal-actions">
// // // // // // //                 <button 
// // // // // // //                   className="btn btn-secondary"
// // // // // // //                   onClick={() => setShowFundWalletModal(false)}
// // // // // // //                 >
// // // // // // //                   Cancel
// // // // // // //                 </button>
// // // // // // //                 <button 
// // // // // // //                   className="btn btn-primary"
// // // // // // //                   onClick={handleFundWallet}
// // // // // // //                 >
// // // // // // //                   Fund Wallet
// // // // // // //                 </button>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default ProjectDetails;



// // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import { FaTimes, FaEdit, FaTrash, FaEye, FaCalendarAlt, FaUsers, FaDollarSign, FaChartLine, FaExclamationTriangle, FaCheckCircle, FaClock } from 'react-icons/fa';
// // // // // // import { creatorAPI } from '../../services/api';
// // // // // // import './ProjectDetails.css';

// // // // // // const ProjectDetails = ({ project, onClose, onDelete }) => {
// // // // // //   const [loading, setLoading] = useState(false);
// // // // // //   const [error, setError] = useState(null);
// // // // // //   const [milestones, setMilestones] = useState([]);
// // // // // //   const [investments, setInvestments] = useState([]);
// // // // // //   const [activeTab, setActiveTab] = useState('overview');

// // // // // //   useEffect(() => {
// // // // // //     if (project) {
// // // // // //       fetchProjectDetails();
// // // // // //     }
// // // // // //   }, [project]);

// // // // // //   const fetchProjectDetails = async () => {
// // // // // //     setLoading(true);
// // // // // //     try {
// // // // // //       // Fetch milestones for this project
// // // // // //       const milestonesResponse = await creatorAPI.getMilestoneRequests();
// // // // // //       if (milestonesResponse.data && milestonesResponse.data.success) {
// // // // // //         // Filter milestones for this project
// // // // // //         const projectMilestones = milestonesResponse.data.data.filter(
// // // // // //           m => m.project && m.project._id === project._id
// // // // // //         );
// // // // // //         setMilestones(projectMilestones);
// // // // // //       }

// // // // // //       // Fetch investments for this project
// // // // // //       // Note: You might need to adjust this endpoint based on your API
// // // // // //       const investmentsResponse = await creatorAPI.getProjects();
// // // // // //       if (investmentsResponse.data && investmentsResponse.data.success) {
// // // // // //         // Find the project in the list to get investments
// // // // // //         const projectWithInvestments = investmentsResponse.data.data.find(
// // // // // //           p => p._id === project._id
// // // // // //         );
// // // // // //         if (projectWithInvestments && projectWithInvestments.investments) {
// // // // // //           setInvestments(projectWithInvestments.investments);
// // // // // //         }
// // // // // //       }
// // // // // //     } catch (error) {
// // // // // //       console.error('Error fetching project details:', error);
// // // // // //       setError('Failed to load project details');
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const handleDeleteProject = async () => {
// // // // // //     if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
// // // // // //       setLoading(true);
// // // // // //       try {
// // // // // //         const response = await creatorAPI.deleteProject(project._id);
// // // // // //         if (response.data && response.data.success) {
// // // // // //           onDelete(project._id);
// // // // // //           onClose();
// // // // // //         } else {
// // // // // //           setError('Failed to delete project');
// // // // // //         }
// // // // // //       } catch (error) {
// // // // // //         console.error('Error deleting project:', error);
// // // // // //         setError('Failed to delete project');
// // // // // //       } finally {
// // // // // //         setLoading(false);
// // // // // //       }
// // // // // //     }
// // // // // //   };

// // // // // //   const formatCurrency = (amount) => {
// // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // //       style: 'currency',
// // // // // //       currency: 'USD',
// // // // // //       minimumFractionDigits: 0,
// // // // // //       maximumFractionDigits: 0,
// // // // // //     }).format(amount);
// // // // // //   };

// // // // // //   const formatDate = (dateString) => {
// // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // //       year: 'numeric',
// // // // // //       month: 'short',
// // // // // //       day: 'numeric',
// // // // // //     });
// // // // // //   };

// // // // // //   const getStatusClass = (status) => {
// // // // // //     switch (status) {
// // // // // //       case 'active': return 'status-active';
// // // // // //       case 'completed': return 'status-completed';
// // // // // //       case 'pending': return 'status-pending';
// // // // // //       case 'failed': return 'status-failed';
// // // // // //       case 'funding': return 'status-funding';
// // // // // //       default: return '';
// // // // // //     }
// // // // // //   };

// // // // // //   if (!project) return null;

// // // // // //   return (
// // // // // //     <div className="project-details-overlay">
// // // // // //       <div className="project-details-modal">
// // // // // //         <div className="project-details-header">
// // // // // //           <h2>{project.title}</h2>
// // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // //             <FaTimes />
// // // // // //           </button>
// // // // // //         </div>

// // // // // //         <div className="project-details-content">
// // // // // //           <div className="project-details-meta">
// // // // // //             <div className="project-meta-item">
// // // // // //               <span className="meta-label">Category:</span>
// // // // // //               <span className="meta-value">{project.category}</span>
// // // // // //             </div>
// // // // // //             <div className="project-meta-item">
// // // // // //               <span className="meta-label">Status:</span>
// // // // // //               <span className={`meta-value status ${getStatusClass(project.status)}`}>
// // // // // //                 {project.status}
// // // // // //               </span>
// // // // // //             </div>
// // // // // //             <div className="project-meta-item">
// // // // // //               <span className="meta-label">Created:</span>
// // // // // //               <span className="meta-value">{formatDate(project.createdAt)}</span>
// // // // // //             </div>
// // // // // //             <div className="project-meta-item">
// // // // // //               <span className="meta-label">Funding Goal:</span>
// // // // // //               <span className="meta-value">{formatCurrency(project.fundingGoal)}</span>
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           <div className="project-details-tabs">
// // // // // //             <button 
// // // // // //               className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
// // // // // //               onClick={() => setActiveTab('overview')}
// // // // // //             >
// // // // // //               Overview
// // // // // //             </button>
// // // // // //             <button 
// // // // // //               className={`tab-btn ${activeTab === 'milestones' ? 'active' : ''}`}
// // // // // //               onClick={() => setActiveTab('milestones')}
// // // // // //             >
// // // // // //               Milestones
// // // // // //             </button>
// // // // // //             <button 
// // // // // //               className={`tab-btn ${activeTab === 'investments' ? 'active' : ''}`}
// // // // // //               onClick={() => setActiveTab('investments')}
// // // // // //             >
// // // // // //               Investments
// // // // // //             </button>
// // // // // //           </div>

// // // // // //           <div className="project-details-body">
// // // // // //             {loading && (
// // // // // //               <div className="loading-container">
// // // // // //                 <div className="spinner"></div>
// // // // // //                 <p>Loading...</p>
// // // // // //               </div>
// // // // // //             )}

// // // // // //             {error && (
// // // // // //               <div className="error-container">
// // // // // //                 <FaExclamationTriangle className="error-icon" />
// // // // // //                 <p>{error}</p>
// // // // // //               </div>
// // // // // //             )}

// // // // // //             {!loading && !error && (
// // // // // //               <>
// // // // // //                 {activeTab === 'overview' && (
// // // // // //                   <div className="project-overview">
// // // // // //                     <div className="project-description">
// // // // // //                       <h3>Description</h3>
// // // // // //                       <p>{project.description}</p>
// // // // // //                     </div>

// // // // // //                     <div className="project-stats">
// // // // // //                       <div className="stat-card">
// // // // // //                         <div className="stat-icon">
// // // // // //                           <FaDollarSign />
// // // // // //                         </div>
// // // // // //                         <div className="stat-content">
// // // // // //                           <div className="stat-value">{formatCurrency(project.currentFunding || 0)}</div>
// // // // // //                           <div className="stat-label">Current Funding</div>
// // // // // //                         </div>
// // // // // //                       </div>

// // // // // //                       <div className="stat-card">
// // // // // //                         <div className="stat-icon">
// // // // // //                           <FaUsers />
// // // // // //                         </div>
// // // // // //                         <div className="stat-content">
// // // // // //                           <div className="stat-value">{project.investorsCount || 0}</div>
// // // // // //                           <div className="stat-label">Investors</div>
// // // // // //                         </div>
// // // // // //                       </div>

// // // // // //                       <div className="stat-card">
// // // // // //                         <div className="stat-icon">
// // // // // //                           <FaChartLine />
// // // // // //                         </div>
// // // // // //                         <div className="stat-content">
// // // // // //                           <div className="stat-value">{project.progress || 0}%</div>
// // // // // //                           <div className="stat-label">Progress</div>
// // // // // //                         </div>
// // // // // //                       </div>

// // // // // //                       <div className="stat-card">
// // // // // //                         <div className="stat-icon">
// // // // // //                           <FaCalendarAlt />
// // // // // //                         </div>
// // // // // //                         <div className="stat-content">
// // // // // //                           <div className="stat-value">{formatDate(project.deadline)}</div>
// // // // // //                           <div className="stat-label">Deadline</div>
// // // // // //                         </div>
// // // // // //                       </div>
// // // // // //                     </div>

// // // // // //                     <div className="project-progress">
// // // // // //                       <h3>Funding Progress</h3>
// // // // // //                       <div className="progress-bar-container">
// // // // // //                         <div 
// // // // // //                           className="progress-bar-fill" 
// // // // // //                           style={{ width: `${project.progress || 0}%` }}
// // // // // //                         ></div>
// // // // // //                       </div>
// // // // // //                       <div className="progress-info">
// // // // // //                         <span>{formatCurrency(project.currentFunding || 0)} raised</span>
// // // // // //                         <span>{formatCurrency(project.fundingGoal)} goal</span>
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   </div>
// // // // // //                 )}

// // // // // //                 {activeTab === 'milestones' && (
// // // // // //                   <div className="project-milestones">
// // // // // //                     <h3>Milestones</h3>
// // // // // //                     {milestones.length > 0 ? (
// // // // // //                       <div className="milestones-list">
// // // // // //                         {milestones.map((milestone) => (
// // // // // //                           <div key={milestone._id} className="milestone-card">
// // // // // //                             <div className="milestone-header">
// // // // // //                               <h4>{milestone.title || `Milestone ${milestone.milestoneNumber}`}</h4>
// // // // // //                               <span className={`status ${getStatusClass(milestone.status)}`}>
// // // // // //                                 {milestone.status}
// // // // // //                               </span>
// // // // // //                             </div>
// // // // // //                             <div className="milestone-body">
// // // // // //                               <p>{milestone.description}</p>
// // // // // //                               <div className="milestone-amount">
// // // // // //                                 {formatCurrency(milestone.amount)}
// // // // // //                               </div>
// // // // // //                             </div>
// // // // // //                             <div className="milestone-footer">
// // // // // //                               <div className="milestone-date">
// // // // // //                                 {formatDate(milestone.createdAt)}
// // // // // //                               </div>
// // // // // //                             </div>
// // // // // //                           </div>
// // // // // //                         ))}
// // // // // //                       </div>
// // // // // //                     ) : (
// // // // // //                       <div className="no-milestones">
// // // // // //                         <FaClock className="no-data-icon" />
// // // // // //                         <p>No milestones found for this project</p>
// // // // // //                       </div>
// // // // // //                     )}
// // // // // //                   </div>
// // // // // //                 )}

// // // // // //                 {activeTab === 'investments' && (
// // // // // //                   <div className="project-investments">
// // // // // //                     <h3>Investments</h3>
// // // // // //                     {investments.length > 0 ? (
// // // // // //                       <div className="investments-list">
// // // // // //                         {investments.map((investment) => (
// // // // // //                           <div key={investment._id} className="investment-card">
// // // // // //                             <div className="investment-header">
// // // // // //                               <h4>{investment.investor?.name || 'Anonymous Investor'}</h4>
// // // // // //                               <span className={`status ${getStatusClass(investment.status)}`}>
// // // // // //                                 {investment.status}
// // // // // //                               </span>
// // // // // //                             </div>
// // // // // //                             <div className="investment-body">
// // // // // //                               <div className="investment-amount">
// // // // // //                                 {formatCurrency(investment.amount)}
// // // // // //                               </div>
// // // // // //                               <div className="investment-date">
// // // // // //                                 {formatDate(investment.createdAt)}
// // // // // //                               </div>
// // // // // //                             </div>
// // // // // //                           </div>
// // // // // //                         ))}
// // // // // //                       </div>
// // // // // //                     ) : (
// // // // // //                       <div className="no-investments">
// // // // // //                         <FaUsers className="no-data-icon" />
// // // // // //                         <p>No investments found for this project</p>
// // // // // //                       </div>
// // // // // //                     )}
// // // // // //                   </div>
// // // // // //                 )}
// // // // // //               </>
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         <div className="project-details-footer">
// // // // // //           <button className="btn btn-danger" onClick={handleDeleteProject}>
// // // // // //             <FaTrash /> Delete Project
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default ProjectDetails;




// // // src/components/dashboard/ProjectDetails.jsx
// // import React, { useState, useEffect } from 'react';
// // import { FaTimes, FaEdit, FaTrash, FaEye, FaCalendarAlt, FaUsers, FaDollarSign, FaChartLine, FaExclamationTriangle, FaCheckCircle, FaClock } from 'react-icons/fa';
// // import { creatorAPI } from '../../services/api';
// // import './ProjectDetails.css';

// // const ProjectDetails = ({ project, onClose, onDelete }) => {
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState(null);
// //   const [milestones, setMilestones] = useState([]);
// //   const [investments, setInvestments] = useState([]);
// //   const [activeTab, setActiveTab] = useState('overview');

// //   useEffect(() => {
// //     if (project) {
// //       fetchProjectDetails();
// //     }
// //   }, [project]);

// //   const fetchProjectDetails = async () => {
// //     setLoading(true);
// //     try {
// //       // Fetch milestones for this project
// //       const milestonesResponse = await creatorAPI.getMilestoneRequests();
// //       if (milestonesResponse.data && milestonesResponse.data.success) {
// //         // Add null check before filtering
// //         const milestonesData = milestonesResponse.data.data || [];
// //         // Filter milestones for this project
// //         const projectMilestones = milestonesData.filter(
// //           m => m.project && m.project._id === project._id
// //         );
// //         setMilestones(projectMilestones);
// //       }

// //       // Fetch investments for this project
// //       const investmentsResponse = await creatorAPI.getProjects();
// //       if (investmentsResponse.data && investmentsResponse.data.success) {
// //         // Add null check before finding
// //         const projectsData = investmentsResponse.data.data || [];
// //         // Find the project in the list to get investments
// //         const projectWithInvestments = projectsData.find(
// //           p => p._id === project._id
// //         );
// //         if (projectWithInvestments && projectWithInvestments.investments) {
// //           setInvestments(projectWithInvestments.investments);
// //         }
// //       }
// //     } catch (error) {
// //       console.error('Error fetching project details:', error);
// //       setError('Failed to load project details');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleDeleteProject = async () => {
// //     if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
// //       setLoading(true);
// //       try {
// //         const response = await creatorAPI.deleteProject(project._id);
// //         if (response.data && response.data.success) {
// //           onDelete(project._id);
// //           onClose();
// //         } else {
// //           setError('Failed to delete project');
// //         }
// //       } catch (error) {
// //         console.error('Error deleting project:', error);
// //         setError('Failed to delete project');
// //       } finally {
// //         setLoading(false);
// //       }
// //     }
// //   };

// //   const formatCurrency = (amount) => {
// //     return new Intl.NumberFormat('en-US', {
// //       style: 'currency',
// //       currency: 'USD',
// //       minimumFractionDigits: 0,
// //       maximumFractionDigits: 0,
// //     }).format(amount);
// //   };

// //   const formatDate = (dateString) => {
// //     return new Date(dateString).toLocaleDateString('en-US', {
// //       year: 'numeric',
// //       month: 'short',
// //       day: 'numeric',
// //     });
// //   };

// //   const getStatusClass = (status) => {
// //     switch (status) {
// //       case 'active': return 'status-active';
// //       case 'completed': return 'status-completed';
// //       case 'pending': return 'status-pending';
// //       case 'failed': return 'status-failed';
// //       case 'funding': return 'status-funding';
// //       default: return '';
// //     }
// //   };

// //   if (!project) return null;

// //   return (
// //     <div className="project-details-modal-overlay">
// //       <div className="project-details-modal">
// //         <div className="modal-header">
// //           <h2>{project.title}</h2>
// //           <button className="close-btn" onClick={onClose}>
// //             <FaTimes />
// //           </button>
// //         </div>

// //         <div className="modal-content">
// //           <div className="project-header">
// //             <div className="project-status">
// //               <span className={`status-badge ${getStatusClass(project.status)}`}>
// //                 {project.status}
// //               </span>
// //             </div>
// //             <div className="project-category">{project.category}</div>
// //           </div>

// //           <div className="project-description">
// //             <h3>Description</h3>
// //             <p>{project.description}</p>
// //           </div>

// //           <div className="project-funding">
// //             <h3>Funding Information</h3>
// //             <div className="funding-stats">
// //               <div className="funding-stat">
// //                 <div className="funding-label">Current Funding</div>
// //                 <div className="funding-value">{formatCurrency(project.currentFunding || 0)}</div>
// //               </div>
// //               <div className="funding-stat">
// //                 <div className="funding-label">Funding Goal</div>
// //                 <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// //               </div>
// //               <div className="funding-stat">
// //                 <div className="funding-label">Progress</div>
// //                 <div className="funding-value">{project.progress || 0}%</div>
// //               </div>
// //             </div>
// //             <div className="funding-bar">
// //               <div 
// //                 className="funding-progress" 
// //                 style={{ width: `${project.progress || 0}%` }}
// //               ></div>
// //             </div>
// //           </div>

// //           <div className="project-meta">
// //             <h3>Project Details</h3>
// //             <div className="meta-grid">
// //               <div className="meta-item">
// //                 <div className="meta-icon">
// //                   <FaCalendarAlt />
// //                 </div>
// //                 <div>
// //                   <div className="meta-label">Created Date</div>
// //                   <div className="meta-value">{formatDate(project.createdAt)}</div>
// //                 </div>
// //               </div>
// //               <div className="meta-item">
// //                 <div className="meta-icon">
// //                   <FaCalendarAlt />
// //                 </div>
// //                 <div>
// //                   <div className="meta-label">Deadline</div>
// //                   <div className="meta-value">{formatDate(project.deadline)}</div>
// //                 </div>
// //               </div>
// //               <div className="meta-item">
// //                 <div className="meta-icon">
// //                   <FaUsers />
// //                 </div>
// //                 <div>
// //                   <div className="meta-label">Investors</div>
// //                   <div className="meta-value">{project.investorsCount || 0}</div>
// //                 </div>
// //               </div>
// //               <div className="meta-item">
// //                 <div className="meta-icon">
// //                   <FaDollarSign />
// //                 </div>
// //                 <div>
// //                   <div className="meta-label">Minimum Investment</div>
// //                   <div className="meta-value">{formatCurrency(project.minInvestment || 0)}</div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="project-milestones">
// //             <h3>Milestones</h3>
// //             {milestones.length > 0 ? (
// //               <div className="milestones-list">
// //                 {milestones.map((milestone) => (
// //                   <div key={milestone._id} className="milestone-card">
// //                     <div className="milestone-header">
// //                       <h4>{milestone.title || `Milestone ${milestone.milestoneNumber}`}</h4>
// //                       <span className={`status-badge ${getStatusClass(milestone.status)}`}>
// //                         {milestone.status}
// //                       </span>
// //                     </div>
// //                     <div className="milestone-body">
// //                       <p>{milestone.description}</p>
// //                       <div className="milestone-amount">
// //                         {formatCurrency(milestone.amount)}
// //                       </div>
// //                     </div>
// //                     <div className="milestone-footer">
// //                       <div className="milestone-date">
// //                         {formatDate(milestone.createdAt)}
// //                       </div>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             ) : (
// //               <div className="no-milestones">
// //                 <FaClock className="no-data-icon" />
// //                 <p>No milestones found for this project</p>
// //               </div>
// //             )}
// //           </div>

// //           <div className="investment-section">
// //             <h3>Investments</h3>
// //             {investments.length > 0 ? (
// //               <div className="investments-list">
// //                 {investments.map((investment) => (
// //                   <div key={investment._id} className="investment-card">
// //                     <div className="investment-header">
// //                       <h4>{investment.investor?.name || 'Anonymous Investor'}</h4>
// //                       <span className={`status-badge ${getStatusClass(investment.status)}`}>
// //                         {investment.status}
// //                       </span>
// //                     </div>
// //                     <div className="investment-body">
// //                       <div className="investment-amount">
// //                         {formatCurrency(investment.amount)}
// //                       </div>
// //                       <div className="investment-date">
// //                         {formatDate(investment.createdAt)}
// //                       </div>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             ) : (
// //               <div className="no-investments">
// //                 <FaUsers className="no-data-icon" />
// //                 <p>No investments found for this project</p>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         <div className="modal-footer">
// //           <button className="btn btn-danger" onClick={handleDeleteProject}>
// //             <FaTrash /> Delete Project
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ProjectDetails;














// // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { FaTimes, FaMoneyBillWave, FaCalendarAlt, FaUsers, FaDollarSign, FaChartLine, FaExclamationTriangle, FaCheckCircle, FaClock, FaSpinner } from 'react-icons/fa';
// // // // // import { investorAPI } from '../../services/api';
// // // // // import './ProjectDetails.css';

// // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [investing, setInvesting] = useState(false);
// // // // //   const [error, setError] = useState(null);
// // // // //   const [success, setSuccess] = useState(false);
// // // // //   const [amount, setAmount] = useState('');
  
// // // // //   const handleInvest = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setInvesting(true);
// // // // //     setError(null);
    
// // // // //     try {
// // // // //       if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // // // //         setError('Please enter a valid amount');
// // // // //         setInvesting(false);
// // // // //         return;
// // // // //       }
      
// // // // //       // Check if amount exceeds remaining funding needed
// // // // //       const remainingFunding = project.fundingGoal - project.currentFunding;
// // // // //       if (parseFloat(amount) > remainingFunding) {
// // // // //         setError(`Amount exceeds remaining funding needed (${formatCurrency(remainingFunding)})`);
// // // // //         setInvesting(false);
// // // // //         return;
// // // // //       }
      
// // // // //       const investmentData = {
// // // // //         projectId: project._id,
// // // // //         amount: parseFloat(amount),
// // // // //         investmentType: 'equity',
// // // // //         expectedReturn: 20 // Default expected return
// // // // //       };
      
// // // // //       const response = await investorAPI.invest(investmentData);
      
// // // // //       if (response.data && response.data.success) {
// // // // //         setSuccess(true);
// // // // //         setTimeout(() => {
// // // // //           onInvest(project._id, parseFloat(amount));
// // // // //           onClose();
// // // // //         }, 2000);
// // // // //       } else {
// // // // //         setError(response.data?.message || 'Investment failed');
// // // // //       }
// // // // //     } catch (error) {
// // // // //       console.error('Error making investment:', error);
// // // // //       setError(error.response?.data?.message || error.message || 'Failed to make investment');
// // // // //     } finally {
// // // // //       setInvesting(false);
// // // // //     }
// // // // //   };
  
// // // // //   const formatCurrency = (amount) => {
// // // // //     return new Intl.NumberFormat('en-US', {
// // // // //       style: 'currency',
// // // // //       currency: 'USD',
// // // // //       minimumFractionDigits: 0,
// // // // //       maximumFractionDigits: 0,
// // // // //     }).format(amount);
// // // // //   };
  
// // // // //   const formatDate = (dateString) => {
// // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // //       year: 'numeric',
// // // // //       month: 'short',
// // // // //       day: 'numeric',
// // // // //     });
// // // // //   };
  
// // // // //   if (!project) return null;
  
// // // // //   if (success) {
// // // // //     return (
// // // // //       <div className="project-details-overlay">
// // // // //         <div className="project-details-modal success-modal">
// // // // //           <div className="success-animation">
// // // // //             <div className="success-circle">
// // // // //               <FaCheckCircle className="success-icon" />
// // // // //             </div>
// // // // //           </div>
// // // // //           <h2>Investment Successful!</h2>
// // // // //           <p>Your investment of {formatCurrency(parseFloat(amount))} in {project.title} has been processed.</p>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }
  
// // // // //   return (
// // // // //     <div className="project-details-overlay">
// // // // //       <div className="project-details-modal">
// // // // //         <div className="project-details-header">
// // // // //           <h2>{project.title}</h2>
// // // // //           <button className="close-btn" onClick={onClose}>
// // // // //             <FaTimes />
// // // // //           </button>
// // // // //         </div>
        
// // // // //         <div className="project-details-content">
// // // // //           {loading && (
// // // // //             <div className="loading-container">
// // // // //               <div className="spinner"></div>
// // // // //               <p>Loading project details...</p>
// // // // //             </div>
// // // // //           )}
          
// // // // //           {error && (
// // // // //             <div className="error-container">
// // // // //               <FaExclamationTriangle className="error-icon" />
// // // // //               <p>{error}</p>
// // // // //             </div>
// // // // //           )}
          
// // // // //           {!loading && !error && (
// // // // //             <>
// // // // //               <div className="project-description">
// // // // //                 <h3>Description</h3>
// // // // //                 <p>{project.description}</p>
// // // // //               </div>
              
// // // // //               <div className="project-stats">
// // // // //                 <div className="project-stat">
// // // // //                   <div className="project-stat-icon">
// // // // //                     <FaDollarSign />
// // // // //                   </div>
// // // // //                   <div className="project-stat-content">
// // // // //                     <div className="project-stat-value">{formatCurrency(project.fundingGoal)}</div>
// // // // //                     <div className="project-stat-label">Funding Goal</div>
// // // // //                   </div>
// // // // //                 </div>
                
// // // // //                 <div className="project-stat">
// // // // //                   <div className="project-stat-icon">
// // // // //                     <FaUsers />
// // // // //                   </div>
// // // // //                   <div className="project-stat-content">
// // // // //                     <div className="project-stat-value">{project.investorsCount || 0}</div>
// // // // //                     <div className="project-stat-label">Investors</div>
// // // // //                   </div>
// // // // //                 </div>
                
// // // // //                 <div className="project-stat">
// // // // //                   <div className="project-stat-icon">
// // // // //                     <FaChartLine />
// // // // //                   </div>
// // // // //                   <div className="project-stat-content">
// // // // //                     <div className="project-stat-value">{project.progress || 0}%</div>
// // // // //                     <div className="project-stat-label">Progress</div>
// // // // //                   </div>
// // // // //                 </div>
                
// // // // //                 <div className="project-stat">
// // // // //                   <div className="project-stat-icon">
// // // // //                     <FaCalendarAlt />
// // // // //                   </div>
// // // // //                   <div className="project-stat-content">
// // // // //                     <div className="project-stat-value">{formatDate(project.deadline)}</div>
// // // // //                     <div className="project-stat-label">Deadline</div>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
              
// // // // //               <div className="project-progress">
// // // // //                 <h3>Funding Progress</h3>
// // // // //                 <div className="progress-bar-container">
// // // // //                   <div 
// // // // //                     className="progress-bar-fill" 
// // // // //                     style={{ width: `${project.progress || 0}%` }}
// // // // //                   ></div>
// // // // //                 </div>
// // // // //                 <div className="progress-info">
// // // // //                   <span>{formatCurrency(project.currentFunding || 0)} raised</span>
// // // // //                   <span>{formatCurrency(project.fundingGoal)} goal</span>
// // // // //                 </div>
// // // // //               </div>
              
// // // // //               <div className="project-investment">
// // // // //                 <h3>Invest in this Project</h3>
// // // // //                 <form onSubmit={handleInvest} className="investment-form">
// // // // //                   <div className="form-group">
// // // // //                     <label>Investment Amount (USD)</label>
// // // // //                     <div className="input-with-icon">
// // // // //                       <FaDollarSign className="input-icon" />
// // // // //                       <input
// // // // //                         type="number"
// // // // //                         value={amount}
// // // // //                         onChange={(e) => setAmount(e.target.value)}
// // // // //                         placeholder="Enter amount"
// // // // //                         min="1"
// // // // //                         step="0.01"
// // // // //                         required
// // // // //                       />
// // // // //                     </div>
// // // // //                     <div className="input-hint">
// // // // //                       Min: $1, Max: {formatCurrency(project.fundingGoal - project.currentFunding)}
// // // // //                     </div>
// // // // //                   </div>
                  
// // // // //                   {error && <div className="error-message">{error}</div>}
                  
// // // // //                   <div className="form-actions">
// // // // //                     <button type="button" className="btn btn-outline" onClick={onClose}>
// // // // //                       Cancel
// // // // //                     </button>
// // // // //                     <button type="submit" className="btn btn-primary" disabled={investing}>
// // // // //                       {investing ? (
// // // // //                         <>
// // // // //                           <FaSpinner className="spinner" />
// // // // //                           Processing...
// // // // //                         </>
// // // // //                       ) : (
// // // // //                         'Invest Now'
// // // // //                       )}
// // // // //                     </button>
// // // // //                   </div>
// // // // //                 </form>
// // // // //               </div>
// // // // //             </>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default ProjectDetails;






// // // // // // // src/components/dashboard/ProjectDetails.jsx
// // // // // // import React from 'react';
// // // // // // import { FaTimes, FaDollarSign, FaChartBar } from 'react-icons/fa';
// // // // // // import './ProjectDetails.css';

// // // // // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // // // // //   if (!project) return null;

// // // // // //   return (
// // // // // //     <div className="project-details-overlay">
// // // // // //       <div className="project-details-container">
// // // // // //         {/* Close Button */}
// // // // // //         <button className="project-details-close-btn" onClick={onClose}>
// // // // // //           <FaTimes />
// // // // // //         </button>

// // // // // //         {/* Project Header */}
// // // // // //         <div className="project-details-header">
// // // // // //           <h1>{project.title}</h1>
// // // // // //           <span className={`project-status-badge ${project.status}`}>
// // // // // //             {project.status}
// // // // // //           </span>
// // // // // //         </div>

// // // // // //         {/* Project Main Info */}
// // // // // //         <div className="project-details-main">
// // // // // //           <div className="project-details-left">
// // // // // //             <h2>Description</h2>
// // // // // //             <p>{project.description}</p>

// // // // // //             <h2>Creator</h2>
// // // // // //             <p>{project.creatorId?.name || 'Unknown'}</p>

// // // // // //             <h2>Category</h2>
// // // // // //             <p>{project.category}</p>

// // // // // //             <h2>Funding Goal</h2>
// // // // // //             <p><FaDollarSign /> {project.fundingGoal?.toLocaleString()}</p>

// // // // // //             <h2>Funding Progress</h2>
// // // // // //             <div className="project-funding-bar">
// // // // // //               <div 
// // // // // //                 className="project-funding-progress" 
// // // // // //                 style={{ width: `${project.fundingProgress || 0}%` }}
// // // // // //               ></div>
// // // // // //             </div>
// // // // // //             <p>{project.fundingProgress?.toFixed(2) || 0}% funded</p>
// // // // // //           </div>

// // // // // //           <div className="project-details-right">
// // // // // //             <h2>Metrics & Insights</h2>
// // // // // //             <div className="project-metrics">
// // // // // //               <div className="project-metric">
// // // // // //                 <FaChartBar />
// // // // // //                 <div>
// // // // // //                   <span>Investors</span>
// // // // // //                   <span>{project.investorsCount || 0}</span>
// // // // // //                 </div>
// // // // // //               </div>

// // // // // //               <div className="project-metric">
// // // // // //                 <FaDollarSign />
// // // // // //                 <div>
// // // // // //                   <span>Amount Raised</span>
// // // // // //                   <span>{project.fundingRaised?.toLocaleString() || 0}</span>
// // // // // //                 </div>
// // // // // //               </div>

// // // // // //               <div className="project-metric">
// // // // // //                 <FaChartBar />
// // // // // //                 <div>
// // // // // //                   <span>Expected ROI</span>
// // // // // //                   <span>{project.expectedROI || 0}%</span>
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //             </div>

// // // // // //             <button 
// // // // // //               className="project-invest-btn"
// // // // // //               onClick={() => onInvest(project)}
// // // // // //             >
// // // // // //               <FaDollarSign /> Invest Now
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default ProjectDetails;

















// // // // src/components/dashboard/ProjectDetails.jsx
// // // import React from 'react';
// // // import { FaTimes, FaDollarSign, FaChartBar } from 'react-icons/fa';
// // // import './ProjectDetails.css';

// // // const ProjectDetails = ({ project, onClose, onInvest }) => {
// // //   if (!project) return null;

// // //   return (
// // //     <div className="project-details-overlay">
// // //       <div className="project-details-container">
// // //         {/* Close Button */}
// // //         <button className="project-details-close-btn" onClick={onClose}>
// // //           <FaTimes />
// // //         </button>

// // //         {/* Project Header */}
// // //         <div className="project-details-header">
// // //           <h1>{project.title}</h1>
// // //           <span className={`project-status-badge ${project.status}`}>
// // //             {project.status}
// // //           </span>
// // //         </div>

// // //         {/* Project Main Info */}
// // //         <div className="project-details-main">
// // //           <div className="project-details-left">
// // //             <h2>Description</h2>
// // //             <p>{project.description}</p>

// // //             <h2>Creator</h2>
// // //             <p>{project.creatorId?.name || 'Unknown'}</p>

// // //             <h2>Category</h2>
// // //             <p>{project.category}</p>

// // //             <h2>Funding Goal</h2>
// // //             <p><FaDollarSign /> {project.fundingGoal?.toLocaleString()}</p>

// // //             <h2>Funding Progress</h2>
// // //             <div className="project-funding-bar">
// // //               <div 
// // //                 className="project-funding-progress" 
// // //                 style={{ width: `${project.fundingProgress || 0}%` }}
// // //               ></div>
// // //             </div>
// // //             <p>{project.fundingProgress?.toFixed(2) || 0}% funded</p>
// // //           </div>

// // //           <div className="project-details-right">
// // //             <h2>Metrics & Insights</h2>
// // //             <div className="project-metrics">
// // //               <div className="project-metric">
// // //                 <FaChartBar />
// // //                 <div>
// // //                   <span>Investors</span>
// // //                   <span>{project.investorsCount || 0}</span>
// // //                 </div>
// // //               </div>

// // //               <div className="project-metric">
// // //                 <FaDollarSign />
// // //                 <div>
// // //                   <span>Amount Raised</span>
// // //                   <span>{project.fundingRaised?.toLocaleString() || 0}</span>
// // //                 </div>
// // //               </div>

// // //               <div className="project-metric">
// // //                 <FaChartBar />
// // //                 <div>
// // //                   <span>Expected ROI</span>
// // //                   <span>{project.expectedROI || 0}%</span>
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             <button 
// // //               className="project-invest-btn"
// // //               onClick={() => onInvest(project)}
// // //             >
// // //               <FaDollarSign /> Invest Now
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default ProjectDetails;





// // src/components/dashboard/ProjectDetails.jsx
// import React from 'react';
// import { FaTimes, FaDollarSign, FaChartBar } from 'react-icons/fa';
// import './ProjectDetails.css';

// const ProjectDetails = ({ project, onClose, onInvest }) => {
//   if (!project) return null;

//   return (
//     <div className="project-details-overlay">
//       <div className="project-details-container">
//         {/* Close Button */}
//         <button className="project-details-close-btn" onClick={onClose}>
//           <FaTimes />
//         </button>

//         {/* Project Header */}
//         <div className="project-details-header">
//           <h1>{project.title}</h1>
//           <span className={`project-status-badge ${project.status}`}>
//             {project.status}
//           </span>
//         </div>

//         {/* Project Main Info */}
//         <div className="project-details-main">
//           <div className="project-details-left">
//             <h2>Description</h2>
//             <p>{project.description}</p>

//             <h2>Creator</h2>
//             <p>{project.creatorId?.name || 'Unknown'}</p>

//             <h2>Category</h2>
//             <p>{project.category}</p>

//             <h2>Funding Goal</h2>
//             <p><FaDollarSign /> {project.fundingGoal?.toLocaleString()}</p>

//             <h2>Funding Progress</h2>
//             <div className="project-funding-bar">
//               <div 
//                 className="project-funding-progress" 
//                 style={{ width: `${project.fundingProgress || 0}%` }}
//               ></div>
//             </div>
//             <p>{project.fundingProgress?.toFixed(2) || 0}% funded</p>
//           </div>

//           <div className="project-details-right">
//             <h2>Metrics & Insights</h2>
//             <div className="project-metrics">
//               <div className="project-metric">
//                 <FaChartBar />
//                 <div>
//                   <span>Investors</span>
//                   <span>{project.investorsCount || 0}</span>
//                 </div>
//               </div>

//               <div className="project-metric">
//                 <FaDollarSign />
//                 <div>
//                   <span>Amount Raised</span>
//                   <span>{project.fundingRaised?.toLocaleString() || 0}</span>
//                 </div>
//               </div>

//               <div className="project-metric">
//                 <FaChartBar />
//                 <div>
//                   <span>Expected ROI</span>
//                   <span>{project.expectedROI || 0}%</span>
//                 </div>
//               </div>
//             </div>

//             <button 
//               className="project-invest-btn"
//               onClick={() => onInvest(project)}
//             >
//               <FaDollarSign /> Invest Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectDetails;



// // src/components/dashboard/ProjectDetails.jsx
// import React from 'react';
// import { FaTimes, FaDollarSign, FaChartBar } from 'react-icons/fa';
// import './ProjectDetails.css';

// const ProjectDetails = ({ project, onClose, onInvest }) => {
//   if (!project) return null;

//   return (
//     <div className="project-details-overlay">
//       <div className="project-details-container">
//         {/* Close Button */}
//         <button className="project-details-close-btn" onClick={onClose}>
//           <FaTimes />
//         </button>

//         {/* Project Header */}
//         <div className="project-details-header">
//           <h1>{project.title}</h1>
//           <span className={`project-status-badge ${project.status}`}>
//             {project.status}
//           </span>
//         </div>

//         {/* Project Main Info */}
//         <div className="project-details-main">
//           <div className="project-details-left">
//             <h2>Description</h2>
//             <p>{project.description}</p>

//             <h2>Creator</h2>
//             <p>{project.creatorId?.name || 'Unknown'}</p>

//             <h2>Category</h2>
//             <p>{project.category}</p>

//             <h2>Funding Goal</h2>
//             <p><FaDollarSign /> {project.fundingGoal?.toLocaleString()}</p>

//             <h2>Funding Progress</h2>
//             <div className="project-funding-bar">
//               <div 
//                 className="project-funding-progress" 
//                 style={{ width: `${project.fundingProgress || 0}%` }}
//               ></div>
//             </div>
//             <p>{project.fundingProgress?.toFixed(2) || 0}% funded</p>
//           </div>

//           <div className="project-details-right">
//             <h2>Metrics & Insights</h2>
//             <div className="project-metrics">
//               <div className="project-metric">
//                 <FaChartBar />
//                 <div>
//                   <span>Investors</span>
//                   <span>{project.investorsCount || 0}</span>
//                 </div>
//               </div>

//               <div className="project-metric">
//                 <FaDollarSign />
//                 <div>
//                   <span>Amount Raised</span>
//                   <span>{project.fundingRaised?.toLocaleString() || 0}</span>
//                 </div>
//               </div>

//               <div className="project-metric">
//                 <FaChartBar />
//                 <div>
//                   <span>Expected ROI</span>
//                   <span>{project.expectedROI || 0}%</span>
//                 </div>
//               </div>
//             </div>

//             <button 
//               className="project-invest-btn"
//               onClick={() => onInvest(project)}
//             >
//               <FaDollarSign /> Invest Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectDetails;




// src/components/dashboard/ProjectDetails.jsx
import React from 'react';
import { FaTimes, FaDollarSign, FaChartBar } from 'react-icons/fa';
import './ProjectDetails.css';

const ProjectDetails = ({ project, onClose, onInvest, userRole }) => {
  if (!project) return null;

  return (
    <div className="project-details-overlay">
      <div className="project-details-container">
        {/* Close Button */}
        <button className="project-details-close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        {/* Project Header */}
        <div className="project-details-header">
          <h1>{project.title}</h1>
          <span className={`project-status-badge ${project.status}`}>
            {project.status}
          </span>
        </div>

        {/* Project Main Info */}
        <div className="project-details-main">
          <div className="project-details-left">
            <h2>Description</h2>
            <p>{project.description}</p>

            <h2>Creator</h2>
            <p>{project.creatorId?.name || 'Unknown'}</p>

            <h2>Category</h2>
            <p>{project.category}</p>

            <h2>Funding Goal</h2>
            <p><FaDollarSign /> {project.fundingGoal?.toLocaleString()}</p>

            <h2>Funding Progress</h2>
            <div className="project-funding-bar">
              <div 
                className="project-funding-progress" 
                style={{ width: `${project.fundingProgress || 0}%` }}
              ></div>
            </div>
            <p>{project.fundingProgress?.toFixed(2) || 0}% funded</p>
          </div>

          <div className="project-details-right">
            <h2>Metrics & Insights</h2>
            <div className="project-metrics">
              <div className="project-metric">
                <FaChartBar />
                <div>
                  <span>Investors</span>
                  <span>{project.investorsCount || 0}</span>
                </div>
              </div>

              <div className="project-metric">
                <FaDollarSign />
                <div>
                  <span>Amount Raised</span>
                  <span>{project.fundingRaised?.toLocaleString() || 0}</span>
                </div>
              </div>

              <div className="project-metric">
                <FaChartBar />
                <div>
                  <span>Expected ROI</span>
                  <span>{project.expectedROI || 0}%</span>
                </div>
              </div>
            </div>

            {/* Only show Invest button for investors */}
            {userRole === 'investor' && (
              <button 
                className="project-invest-btn"
                onClick={() => onInvest(project)}
              >
                <FaDollarSign /> Invest Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;