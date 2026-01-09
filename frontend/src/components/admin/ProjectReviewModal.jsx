// // // // // // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag } from 'react-icons/fa';
// // // // // // // // // // // // // import './ProjectReviewModal.css';

// // // // // // // // // // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // // // // // // // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // // // // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);

// // // // // // // // // // // // //   const handleApprove = async () => {
// // // // // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // // // // //     try {
// // // // // // // // // // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // // // // // // // // // //     } finally {
// // // // // // // // // // // // //       setIsSubmitting(false);
// // // // // // // // // // // // //     }
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const handleReject = async () => {
// // // // // // // // // // // // //     if (!adminNotes.trim()) {
// // // // // // // // // // // // //       alert('Please provide a reason for rejection');
// // // // // // // // // // // // //       return;
// // // // // // // // // // // // //     }
    
// // // // // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // // // // //     try {
// // // // // // // // // // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // // // // // // // // // //     } finally {
// // // // // // // // // // // // //       setIsSubmitting(false);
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
// // // // // // // // // // // // //       month: 'long',
// // // // // // // // // // // // //       day: 'numeric',
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <div className="project-review-modal-overlay">
// // // // // // // // // // // // //       <div className="project-review-modal">
// // // // // // // // // // // // //         <div className="modal-header">
// // // // // // // // // // // // //           <h2>Project Review</h2>
// // // // // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // // // // //             <FaTimes />
// // // // // // // // // // // // //           </button>
// // // // // // // // // // // // //         </div>

// // // // // // // // // // // // //         <div className="modal-content">
// // // // // // // // // // // // //           <div className="project-details">
// // // // // // // // // // // // //             <div className="project-header">
// // // // // // // // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // // // // // // // //               <span className={`project-status status-${project.status}`}>
// // // // // // // // // // // // //                 {project.status}
// // // // // // // // // // // // //               </span>
// // // // // // // // // // // // //             </div>

// // // // // // // // // // // // //             <div className="project-info-grid">
// // // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // // //                   <FaUser />
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //                 <div>
// // // // // // // // // // // // //                   <div className="info-label">Creator</div>
// // // // // // // // // // // // //                   <div className="info-value">{project.creator.name}</div>
// // // // // // // // // // // // //                   <div className="info-subvalue">{project.creator.email}</div>
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>

// // // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // // //                   <FaCalendarAlt />
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //                 <div>
// // // // // // // // // // // // //                   <div className="info-label">Created</div>
// // // // // // // // // // // // //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>

// // // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // // //                   <FaDollarSign />
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //                 <div>
// // // // // // // // // // // // //                   <div className="info-label">Funding Goal</div>
// // // // // // // // // // // // //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>

// // // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // // //                   <FaTag />
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //                 <div>
// // // // // // // // // // // // //                   <div className="info-label">Category</div>
// // // // // // // // // // // // //                   <div className="info-value">{project.category}</div>
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             </div>

// // // // // // // // // // // // //             <div className="project-description">
// // // // // // // // // // // // //               <h4>Description</h4>
// // // // // // // // // // // // //               <p>{project.description}</p>
// // // // // // // // // // // // //             </div>

// // // // // // // // // // // // //             <div className="project-dates">
// // // // // // // // // // // // //               <div className="date-item">
// // // // // // // // // // // // //                 <div className="date-label">Start Date</div>
// // // // // // // // // // // // //                 <div className="date-value">{formatDate(project.startDate)}</div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //               <div className="date-item">
// // // // // // // // // // // // //                 <div className="date-label">End Date</div>
// // // // // // // // // // // // //                 <div className="date-value">{formatDate(project.endDate)}</div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             </div>

// // // // // // // // // // // // //             {project.images && project.images.length > 0 && (
// // // // // // // // // // // // //               <div className="project-media">
// // // // // // // // // // // // //                 <h4>Project Images</h4>
// // // // // // // // // // // // //                 <div className="image-gallery">
// // // // // // // // // // // // //                   {project.images.map((image, index) => (
// // // // // // // // // // // // //                     <div key={index} className="image-thumbnail">
// // // // // // // // // // // // //                       <img src={image} alt={`Project ${index + 1}`} />
// // // // // // // // // // // // //                     </div>
// // // // // // // // // // // // //                   ))}
// // // // // // // // // // // // //                 </div>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             )}

// // // // // // // // // // // // //             {project.documents && project.documents.length > 0 && (
// // // // // // // // // // // // //               <div className="project-documents">
// // // // // // // // // // // // //                 <h4>Supporting Documents</h4>
// // // // // // // // // // // // //                 <ul className="document-list">
// // // // // // // // // // // // //                   {project.documents.map((doc, index) => (
// // // // // // // // // // // // //                     <li key={index}>
// // // // // // // // // // // // //                       <a href={doc} target="_blank" rel="noopener noreferrer">
// // // // // // // // // // // // //                         Document {index + 1}
// // // // // // // // // // // // //                       </a>
// // // // // // // // // // // // //                     </li>
// // // // // // // // // // // // //                   ))}
// // // // // // // // // // // // //                 </ul>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             )}
// // // // // // // // // // // // //           </div>

// // // // // // // // // // // // //           <div className="review-section">
// // // // // // // // // // // // //             <h4>Admin Review</h4>
            
// // // // // // // // // // // // //             <div className="form-group">
// // // // // // // // // // // // //               <label htmlFor="adminNotes">Notes</label>
// // // // // // // // // // // // //               <textarea
// // // // // // // // // // // // //                 id="adminNotes"
// // // // // // // // // // // // //                 value={adminNotes}
// // // // // // // // // // // // //                 onChange={(e) => setAdminNotes(e.target.value)}
// // // // // // // // // // // // //                 rows={4}
// // // // // // // // // // // // //                 placeholder="Add your notes about this project..."
// // // // // // // // // // // // //               ></textarea>
// // // // // // // // // // // // //             </div>

// // // // // // // // // // // // //             <div className="review-actions">
// // // // // // // // // // // // //               <button 
// // // // // // // // // // // // //                 className="review-btn reject-btn"
// // // // // // // // // // // // //                 onClick={handleReject}
// // // // // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // // // // //               >
// // // // // // // // // // // // //                 <FaTimesCircle /> Reject Project
// // // // // // // // // // // // //               </button>
              
// // // // // // // // // // // // //               <button 
// // // // // // // // // // // // //                 className="review-btn approve-btn"
// // // // // // // // // // // // //                 onClick={handleApprove}
// // // // // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // // // // //               >
// // // // // // // // // // // // //                 <FaCheck /> Approve Project
// // // // // // // // // // // // //               </button>
// // // // // // // // // // // // //             </div>
// // // // // // // // // // // // //           </div>
// // // // // // // // // // // // //         </div>
// // // // // // // // // // // // //       </div>
// // // // // // // // // // // // //     </div>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // };

// // // // // // // // // // // // // export default ProjectReviewModal;



// // // // // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag } from 'react-icons/fa';
// // // // // // // // // // // // import './ProjectReviewModal.css';

// // // // // // // // // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // // // // // // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // // // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);

// // // // // // // // // // // //   const handleApprove = async () => {
// // // // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // // // // // // // // //     } finally {
// // // // // // // // // // // //       setIsSubmitting(false);
// // // // // // // // // // // //     }
// // // // // // // // // // // //   };

// // // // // // // // // // // //   const handleReject = async () => {
// // // // // // // // // // // //     if (!adminNotes.trim()) {
// // // // // // // // // // // //       alert('Please provide a reason for rejection');
// // // // // // // // // // // //       return;
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // // // //     try {
// // // // // // // // // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // // // // // // // // //     } finally {
// // // // // // // // // // // //       setIsSubmitting(false);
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
// // // // // // // // // // // //       month: 'long',
// // // // // // // // // // // //       day: 'numeric',
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <div className="project-review-modal-overlay">
// // // // // // // // // // // //       <div className="project-review-modal">
// // // // // // // // // // // //         <div className="modal-header">
// // // // // // // // // // // //           <h2>Project Review</h2>
// // // // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // // // //             <FaTimes />
// // // // // // // // // // // //           </button>
// // // // // // // // // // // //         </div>

// // // // // // // // // // // //         <div className="modal-content">
// // // // // // // // // // // //           <div className="project-details">
// // // // // // // // // // // //             <div className="project-header">
// // // // // // // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // // // // // // //               <span className={`project-status status-${project.status}`}>
// // // // // // // // // // // //                 {project.status}
// // // // // // // // // // // //               </span>
// // // // // // // // // // // //             </div>

// // // // // // // // // // // //             <div className="project-info-grid">
// // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // //                   <FaUser />
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <div className="info-label">Creator</div>
// // // // // // // // // // // //                   <div className="info-value">{project.creator.name}</div>
// // // // // // // // // // // //                   <div className="info-subvalue">{project.creator.email}</div>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>

// // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // //                   <FaCalendarAlt />
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <div className="info-label">Created</div>
// // // // // // // // // // // //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>

// // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // //                   <FaDollarSign />
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <div className="info-label">Funding Goal</div>
// // // // // // // // // // // //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>

// // // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // // //                   <FaTag />
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <div className="info-label">Category</div>
// // // // // // // // // // // //                   <div className="info-value">{project.category}</div>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //             </div>

// // // // // // // // // // // //             <div className="project-description">
// // // // // // // // // // // //               <h4>Description</h4>
// // // // // // // // // // // //               <p>{project.description}</p>
// // // // // // // // // // // //             </div>

// // // // // // // // // // // //             <div className="project-dates">
// // // // // // // // // // // //               <div className="date-item">
// // // // // // // // // // // //                 <div className="date-label">Start Date</div>
// // // // // // // // // // // //                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //               <div className="date-item">
// // // // // // // // // // // //                 <div className="date-label">End Date</div>
// // // // // // // // // // // //                 <div className="date-value">{formatDate(project.endDate)}</div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //             </div>

// // // // // // // // // // // //             {project.images && project.images.length > 0 && (
// // // // // // // // // // // //               <div className="project-media">
// // // // // // // // // // // //                 <h4>Project Images</h4>
// // // // // // // // // // // //                 <div className="image-gallery">
// // // // // // // // // // // //                   {project.images.map((image, index) => (
// // // // // // // // // // // //                     <div key={index} className="image-thumbnail">
// // // // // // // // // // // //                       <img src={image} alt={`Project ${index + 1}`} />
// // // // // // // // // // // //                     </div>
// // // // // // // // // // // //                   ))}
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //             )}

// // // // // // // // // // // //             {project.documents && project.documents.length > 0 && (
// // // // // // // // // // // //               <div className="project-documents">
// // // // // // // // // // // //                 <h4>Supporting Documents</h4>
// // // // // // // // // // // //                 <ul className="document-list">
// // // // // // // // // // // //                   {project.documents.map((doc, index) => (
// // // // // // // // // // // //                     <li key={index}>
// // // // // // // // // // // //                       <a href={doc} target="_blank" rel="noopener noreferrer">
// // // // // // // // // // // //                         Document {index + 1}
// // // // // // // // // // // //                       </a>
// // // // // // // // // // // //                     </li>
// // // // // // // // // // // //                   ))}
// // // // // // // // // // // //                 </ul>
// // // // // // // // // // // //               </div>
// // // // // // // // // // // //             )}
// // // // // // // // // // // //           </div>

// // // // // // // // // // // //           <div className="review-section">
// // // // // // // // // // // //             <h4>Admin Review</h4>
            
// // // // // // // // // // // //             <div className="form-group">
// // // // // // // // // // // //               <label htmlFor="adminNotes">Notes</label>
// // // // // // // // // // // //               <textarea
// // // // // // // // // // // //                 id="adminNotes"
// // // // // // // // // // // //                 value={adminNotes}
// // // // // // // // // // // //                 onChange={(e) => setAdminNotes(e.target.value)}
// // // // // // // // // // // //                 rows={4}
// // // // // // // // // // // //                 placeholder="Add your notes about this project..."
// // // // // // // // // // // //               ></textarea>
// // // // // // // // // // // //             </div>

// // // // // // // // // // // //             <div className="review-actions">
// // // // // // // // // // // //               <button 
// // // // // // // // // // // //                 className="review-btn reject-btn"
// // // // // // // // // // // //                 onClick={handleReject}
// // // // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // // // //               >
// // // // // // // // // // // //                 <FaTimesCircle /> Reject Project
// // // // // // // // // // // //               </button>
              
// // // // // // // // // // // //               <button 
// // // // // // // // // // // //                 className="review-btn approve-btn"
// // // // // // // // // // // //                 onClick={handleApprove}
// // // // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // // // //               >
// // // // // // // // // // // //                 <FaCheck /> Approve Project
// // // // // // // // // // // //               </button>
// // // // // // // // // // // //             </div>
// // // // // // // // // // // //           </div>
// // // // // // // // // // // //         </div>
// // // // // // // // // // // //       </div>
// // // // // // // // // // // //     </div>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default ProjectReviewModal;





// // // // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag } from 'react-icons/fa';
// // // // // // // // // // // import './ProjectReviewModal.css';

// // // // // // // // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // // // // // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);

// // // // // // // // // // //   const handleApprove = async () => {
// // // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // // //     try {
// // // // // // // // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // // // // // // // //     } finally {
// // // // // // // // // // //       setIsSubmitting(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   const handleReject = async () => {
// // // // // // // // // // //     if (!adminNotes.trim()) {
// // // // // // // // // // //       alert('Please provide a reason for rejection');
// // // // // // // // // // //       return;
// // // // // // // // // // //     }
    
// // // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // // //     try {
// // // // // // // // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // // // // // // // //     } finally {
// // // // // // // // // // //       setIsSubmitting(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   };

// // // // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // // // //       style: 'currency',
// // // // // // // // // // //       currency: 'USD',
// // // // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // // // //     }).format(amount);
// // // // // // // // // // //   };

// // // // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // // // //       year: 'numeric',
// // // // // // // // // // //       month: 'long',
// // // // // // // // // // //       day: 'numeric',
// // // // // // // // // // //     });
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <div className="project-review-modal-overlay">
// // // // // // // // // // //       <div className="project-review-modal">
// // // // // // // // // // //         <div className="modal-header">
// // // // // // // // // // //           <h2>Project Review</h2>
// // // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // // //             <FaTimes />
// // // // // // // // // // //           </button>
// // // // // // // // // // //         </div>
// // // // // // // // // // //         <div className="modal-content">
// // // // // // // // // // //           <div className="project-details">
// // // // // // // // // // //             <div className="project-header">
// // // // // // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // // // // // //               <span className={`project-status status-${project.status}`}>
// // // // // // // // // // //                 {project.status}
// // // // // // // // // // //               </span>
// // // // // // // // // // //             </div>
// // // // // // // // // // //             <div className="project-info-grid">
// // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // //                   <FaUser />
// // // // // // // // // // //                 </div>
// // // // // // // // // // //                 <div>
// // // // // // // // // // //                   <div className="info-label">Creator</div>
// // // // // // // // // // //                   {/* Fixed: Use creatorId instead of creator */}
// // // // // // // // // // //                   <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// // // // // // // // // // //                   <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // //                   <FaCalendarAlt />
// // // // // // // // // // //                 </div>
// // // // // // // // // // //                 <div>
// // // // // // // // // // //                   <div className="info-label">Created</div>
// // // // // // // // // // //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // //                   <FaDollarSign />
// // // // // // // // // // //                 </div>
// // // // // // // // // // //                 <div>
// // // // // // // // // // //                   <div className="info-label">Funding Goal</div>
// // // // // // // // // // //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="info-item">
// // // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // // //                   <FaTag />
// // // // // // // // // // //                 </div>
// // // // // // // // // // //                 <div>
// // // // // // // // // // //                   <div className="info-label">Category</div>
// // // // // // // // // // //                   <div className="info-value">{project.category}</div>
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             </div>
// // // // // // // // // // //             <div className="project-description">
// // // // // // // // // // //               <h4>Description</h4>
// // // // // // // // // // //               <p>{project.description}</p>
// // // // // // // // // // //             </div>
// // // // // // // // // // //             <div className="project-dates">
// // // // // // // // // // //               <div className="date-item">
// // // // // // // // // // //                 <div className="date-label">Start Date</div>
// // // // // // // // // // //                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //               <div className="date-item">
// // // // // // // // // // //                 <div className="date-label">End Date</div>
// // // // // // // // // // //                 <div className="date-value">{formatDate(project.endDate)}</div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             </div>
// // // // // // // // // // //             {project.images && project.images.length > 0 && (
// // // // // // // // // // //               <div className="project-media">
// // // // // // // // // // //                 <h4>Project Images</h4>
// // // // // // // // // // //                 <div className="image-gallery">
// // // // // // // // // // //                   {project.images.map((image, index) => (
// // // // // // // // // // //                     <div key={index} className="image-thumbnail">
// // // // // // // // // // //                       <img src={image} alt={`Project ${index + 1}`} />
// // // // // // // // // // //                     </div>
// // // // // // // // // // //                   ))}
// // // // // // // // // // //                 </div>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             )}
// // // // // // // // // // //             {project.documents && project.documents.length > 0 && (
// // // // // // // // // // //               <div className="project-documents">
// // // // // // // // // // //                 <h4>Supporting Documents</h4>
// // // // // // // // // // //                 <ul className="document-list">
// // // // // // // // // // //                   {project.documents.map((doc, index) => (
// // // // // // // // // // //                     <li key={index}>
// // // // // // // // // // //                       <a href={doc} target="_blank" rel="noopener noreferrer">
// // // // // // // // // // //                         Document {index + 1}
// // // // // // // // // // //                       </a>
// // // // // // // // // // //                     </li>
// // // // // // // // // // //                   ))}
// // // // // // // // // // //                 </ul>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             )}
// // // // // // // // // // //           </div>
// // // // // // // // // // //           <div className="review-section">
// // // // // // // // // // //             <h4>Admin Review</h4>
            
// // // // // // // // // // //             <div className="form-group">
// // // // // // // // // // //               <label htmlFor="adminNotes">Notes</label>
// // // // // // // // // // //               <textarea
// // // // // // // // // // //                 id="adminNotes"
// // // // // // // // // // //                 value={adminNotes}
// // // // // // // // // // //                 onChange={(e) => setAdminNotes(e.target.value)}
// // // // // // // // // // //                 rows={4}
// // // // // // // // // // //                 placeholder="Add your notes about this project..."
// // // // // // // // // // //               ></textarea>
// // // // // // // // // // //             </div>
// // // // // // // // // // //             <div className="review-actions">
// // // // // // // // // // //               <button 
// // // // // // // // // // //                 className="review-btn reject-btn"
// // // // // // // // // // //                 onClick={handleReject}
// // // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // // //               >
// // // // // // // // // // //                 <FaTimesCircle /> Reject Project
// // // // // // // // // // //               </button>
              
// // // // // // // // // // //               <button 
// // // // // // // // // // //                 className="review-btn approve-btn"
// // // // // // // // // // //                 onClick={handleApprove}
// // // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // // //               >
// // // // // // // // // // //                 <FaCheck /> Approve Project
// // // // // // // // // // //               </button>
// // // // // // // // // // //             </div>
// // // // // // // // // // //           </div>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // };

// // // // // // // // // // // export default ProjectReviewModal;


















// // // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
// // // // // // // // // // import './ProjectReviewModal.css';

// // // // // // // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // // // // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // // // // //   const [activeTab, setActiveTab] = useState('overview');
// // // // // // // // // //   const [currentImageIndex, setCurrentImageIndex] = useState(0);

// // // // // // // // // //   const handleApprove = async () => {
// // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // //     try {
// // // // // // // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // // // // // // //     } finally {
// // // // // // // // // //       setIsSubmitting(false);
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   const handleReject = async () => {
// // // // // // // // // //     if (!adminNotes.trim()) {
// // // // // // // // // //       alert('Please provide a reason for rejection');
// // // // // // // // // //       return;
// // // // // // // // // //     }
    
// // // // // // // // // //     setIsSubmitting(true);
// // // // // // // // // //     try {
// // // // // // // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // // // // // // //     } finally {
// // // // // // // // // //       setIsSubmitting(false);
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // // //       style: 'currency',
// // // // // // // // // //       currency: 'USD',
// // // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // // //     }).format(amount);
// // // // // // // // // //   };

// // // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // // //       year: 'numeric',
// // // // // // // // // //       month: 'long',
// // // // // // // // // //       day: 'numeric',
// // // // // // // // // //     });
// // // // // // // // // //   };

// // // // // // // // // //   const nextImage = () => {
// // // // // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   const prevImage = () => {
// // // // // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   const tabs = [
// // // // // // // // // //     { id: 'overview', label: 'Overview', icon: <FaInfoCircle /> },
// // // // // // // // // //     { id: 'description', label: 'Description', icon: <FaFileAlt /> },
// // // // // // // // // //     { id: 'funding', label: 'Funding Details', icon: <FaDollarSign /> },
// // // // // // // // // //     { id: 'media', label: 'Media', icon: <FaFileImage /> },
// // // // // // // // // //   ];

// // // // // // // // // //   const renderTabContent = () => {
// // // // // // // // // //     switch (activeTab) {
// // // // // // // // // //       case 'overview':
// // // // // // // // // //         return (
// // // // // // // // // //           <div className="tab-content">
// // // // // // // // // //             <div className="project-header">
// // // // // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // // // // //               <span className={`project-status status-${project.status}`}>
// // // // // // // // // //                 {project.status}
// // // // // // // // // //               </span>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="project-info-grid">
// // // // // // // // // //               <div className="info-item">
// // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // //                   <FaUser />
// // // // // // // // // //                 </div>
// // // // // // // // // //                 <div>
// // // // // // // // // //                   <div className="info-label">Creator</div>
// // // // // // // // // //                   <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// // // // // // // // // //                   <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
              
// // // // // // // // // //               <div className="info-item">
// // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // //                   <FaCalendarAlt />
// // // // // // // // // //                 </div>
// // // // // // // // // //                 <div>
// // // // // // // // // //                   <div className="info-label">Created</div>
// // // // // // // // // //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
              
// // // // // // // // // //               <div className="info-item">
// // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // //                   <FaTag />
// // // // // // // // // //                 </div>
// // // // // // // // // //                 <div>
// // // // // // // // // //                   <div className="info-label">Category</div>
// // // // // // // // // //                   <div className="info-value">{project.category}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
              
// // // // // // // // // //               <div className="info-item">
// // // // // // // // // //                 <div className="info-icon">
// // // // // // // // // //                   <FaDollarSign />
// // // // // // // // // //                 </div>
// // // // // // // // // //                 <div>
// // // // // // // // // //                   <div className="info-label">Funding Goal</div>
// // // // // // // // // //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="project-dates">
// // // // // // // // // //               <div className="date-item">
// // // // // // // // // //                 <div className="date-label">Start Date</div>
// // // // // // // // // //                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // // // // // // // // //               </div>
// // // // // // // // // //               <div className="date-item">
// // // // // // // // // //                 <div className="date-label">End Date</div>
// // // // // // // // // //                 <div className="date-value">{formatDate(project.endDate)}</div>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
// // // // // // // // // //         );
        
// // // // // // // // // //       case 'description':
// // // // // // // // // //         return (
// // // // // // // // // //           <div className="tab-content">
// // // // // // // // // //             <h3>Project Description</h3>
// // // // // // // // // //             <div className="description-container">
// // // // // // // // // //               <p>{project.description}</p>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="description-stats">
// // // // // // // // // //               <div className="stat-item">
// // // // // // // // // //                 <div className="stat-label">Word Count</div>
// // // // // // // // // //                 <div className="stat-value">{project.description ? project.description.split(' ').length : 0}</div>
// // // // // // // // // //               </div>
// // // // // // // // // //               <div className="stat-item">
// // // // // // // // // //                 <div className="stat-label">Character Count</div>
// // // // // // // // // //                 <div className="stat-value">{project.description ? project.description.length : 0}</div>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
// // // // // // // // // //         );
        
// // // // // // // // // //       case 'funding':
// // // // // // // // // //         return (
// // // // // // // // // //           <div className="tab-content">
// // // // // // // // // //             <h3>Funding Details</h3>
            
// // // // // // // // // //             <div className="funding-details">
// // // // // // // // // //               <div className="funding-item">
// // // // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // // // //                 <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // // // //               </div>
              
// // // // // // // // // //               {project.minFunding && (
// // // // // // // // // //                 <div className="funding-item">
// // // // // // // // // //                   <div className="funding-label">Minimum Funding</div>
// // // // // // // // // //                   <div className="funding-value">{formatCurrency(project.minFunding)}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               )}
              
// // // // // // // // // //               {project.maxFunding && (
// // // // // // // // // //                 <div className="funding-item">
// // // // // // // // // //                   <div className="funding-label">Maximum Funding</div>
// // // // // // // // // //                   <div className="funding-value">{formatCurrency(project.maxFunding)}</div>
// // // // // // // // // //                 </div>
// // // // // // // // // //               )}
              
// // // // // // // // // //               <div className="funding-item">
// // // // // // // // // //                 <div className="funding-label">Campaign Duration</div>
// // // // // // // // // //                 <div className="funding-value">
// // // // // // // // // //                   {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="funding-visual">
// // // // // // // // // //               <div className="funding-bar">
// // // // // // // // // //                 <div className="funding-progress" style={{ width: '0%' }}></div>
// // // // // // // // // //               </div>
// // // // // // // // // //               <div className="funding-labels">
// // // // // // // // // //                 <span>$0</span>
// // // // // // // // // //                 <span>{formatCurrency(project.fundingGoal)}</span>
// // // // // // // // // //               </div>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="info-box">
// // // // // // // // // //               <div className="info-icon">
// // // // // // // // // //                 <FaInfoCircle />
// // // // // // // // // //               </div>
// // // // // // // // // //               <p>This project will be open for funding until 7 days before the end date.</p>
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
// // // // // // // // // //         );
        
// // // // // // // // // //       case 'media':
// // // // // // // // // //         return (
// // // // // // // // // //           <div className="tab-content">
// // // // // // // // // //             <h3>Project Media</h3>
            
// // // // // // // // // //             {project.images && project.images.length > 0 ? (
// // // // // // // // // //               <div className="media-gallery">
// // // // // // // // // //                 <div className="gallery-main">
// // // // // // // // // //                   <img 
// // // // // // // // // //                     src={project.images[currentImageIndex]} 
// // // // // // // // // //                     alt={`Project ${currentImageIndex + 1}`}
// // // // // // // // // //                     className="main-image"
// // // // // // // // // //                   />
// // // // // // // // // //                   <div className="gallery-controls">
// // // // // // // // // //                     <button className="gallery-btn" onClick={prevImage}>
// // // // // // // // // //                       <FaChevronLeft />
// // // // // // // // // //                     </button>
// // // // // // // // // //                     <span>{currentImageIndex + 1} / {project.images.length}</span>
// // // // // // // // // //                     <button className="gallery-btn" onClick={nextImage}>
// // // // // // // // // //                       <FaChevronRight />
// // // // // // // // // //                     </button>
// // // // // // // // // //                   </div>
// // // // // // // // // //                 </div>
                
// // // // // // // // // //                 <div className="gallery-thumbnails">
// // // // // // // // // //                   {project.images.map((image, index) => (
// // // // // // // // // //                     <div 
// // // // // // // // // //                       key={index} 
// // // // // // // // // //                       className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
// // // // // // // // // //                       onClick={() => setCurrentImageIndex(index)}
// // // // // // // // // //                     >
// // // // // // // // // //                       <img src={image} alt={`Thumbnail ${index + 1}`} />
// // // // // // // // // //                     </div>
// // // // // // // // // //                   ))}
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
// // // // // // // // // //             ) : (
// // // // // // // // // //               <div className="no-media">
// // // // // // // // // //                 <FaFileImage className="no-media-icon" />
// // // // // // // // // //                 <p>No images uploaded for this project</p>
// // // // // // // // // //               </div>
// // // // // // // // // //             )}
            
// // // // // // // // // //             {project.documents && project.documents.length > 0 ? (
// // // // // // // // // //               <div className="documents-section">
// // // // // // // // // //                 <h4>Supporting Documents</h4>
// // // // // // // // // //                 <div className="document-list">
// // // // // // // // // //                   {project.documents.map((doc, index) => (
// // // // // // // // // //                     <div key={index} className="document-item">
// // // // // // // // // //                       <FaFileAlt className="document-icon" />
// // // // // // // // // //                       <div className="document-info">
// // // // // // // // // //                         <div className="document-name">Document {index + 1}</div>
// // // // // // // // // //                         <div className="document-type">PDF Document</div>
// // // // // // // // // //                       </div>
// // // // // // // // // //                       <a 
// // // // // // // // // //                         href={doc} 
// // // // // // // // // //                         target="_blank" 
// // // // // // // // // //                         rel="noopener noreferrer"
// // // // // // // // // //                         className="document-link"
// // // // // // // // // //                       >
// // // // // // // // // //                         View
// // // // // // // // // //                       </a>
// // // // // // // // // //                     </div>
// // // // // // // // // //                   ))}
// // // // // // // // // //                 </div>
// // // // // // // // // //               </div>
// // // // // // // // // //             ) : (
// // // // // // // // // //               <div className="no-media">
// // // // // // // // // //                 <FaFileAlt className="no-media-icon" />
// // // // // // // // // //                 <p>No supporting documents uploaded for this project</p>
// // // // // // // // // //               </div>
// // // // // // // // // //             )}
// // // // // // // // // //           </div>
// // // // // // // // // //         );
        
// // // // // // // // // //       default:
// // // // // // // // // //         return null;
// // // // // // // // // //     }
// // // // // // // // // //   };

// // // // // // // // // //   return (
// // // // // // // // // //     <div className="project-review-modal-overlay">
// // // // // // // // // //       <div className="project-review-modal">
// // // // // // // // // //         <div className="modal-header">
// // // // // // // // // //           <h2>Project Review</h2>
// // // // // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // // // // //             <FaTimes />
// // // // // // // // // //           </button>
// // // // // // // // // //         </div>
        
// // // // // // // // // //         <div className="modal-body">
// // // // // // // // // //           <div className="tabs-container">
// // // // // // // // // //             <div className="tabs">
// // // // // // // // // //               {tabs.map(tab => (
// // // // // // // // // //                 <button
// // // // // // // // // //                   key={tab.id}
// // // // // // // // // //                   className={`tab ${activeTab === tab.id ? 'active' : ''}`}
// // // // // // // // // //                   onClick={() => setActiveTab(tab.id)}
// // // // // // // // // //                 >
// // // // // // // // // //                   {tab.icon}
// // // // // // // // // //                   {tab.label}
// // // // // // // // // //                 </button>
// // // // // // // // // //               ))}
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="tab-content-container">
// // // // // // // // // //               {renderTabContent()}
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
          
// // // // // // // // // //           <div className="review-section">
// // // // // // // // // //             <h4>Admin Review</h4>
            
// // // // // // // // // //             <div className="form-group">
// // // // // // // // // //               <label htmlFor="adminNotes">Notes</label>
// // // // // // // // // //               <textarea
// // // // // // // // // //                 id="adminNotes"
// // // // // // // // // //                 value={adminNotes}
// // // // // // // // // //                 onChange={(e) => setAdminNotes(e.target.value)}
// // // // // // // // // //                 rows={4}
// // // // // // // // // //                 placeholder="Add your notes about this project..."
// // // // // // // // // //               ></textarea>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="review-actions">
// // // // // // // // // //               <button 
// // // // // // // // // //                 className="review-btn reject-btn"
// // // // // // // // // //                 onClick={handleReject}
// // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // //               >
// // // // // // // // // //                 <FaTimesCircle /> Reject Project
// // // // // // // // // //               </button>
              
// // // // // // // // // //               <button 
// // // // // // // // // //                 className="review-btn approve-btn"
// // // // // // // // // //                 onClick={handleApprove}
// // // // // // // // // //                 disabled={isSubmitting}
// // // // // // // // // //               >
// // // // // // // // // //                 <FaCheck /> Approve Project
// // // // // // // // // //               </button>
// // // // // // // // // //             </div>
            
// // // // // // // // // //             <div className="info-box important">
// // // // // // // // // //               <div className="info-icon">
// // // // // // // // // //                 <FaExclamationTriangle />
// // // // // // // // // //               </div>
// // // // // // // // // //               <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
// // // // // // // // // //         </div>
// // // // // // // // // //       </div>
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // };

// // // // // // // // // // export default ProjectReviewModal;
















// // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaPlay, FaDownload } from 'react-icons/fa';
// // // // // // // // // import './ProjectReviewModal.css';

// // // // // // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // // // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // // // //   const [activeTab, setActiveTab] = useState('overview');
// // // // // // // // //   const [currentImageIndex, setCurrentImageIndex] = useState(0);
// // // // // // // // //   const [showVideoModal, setShowVideoModal] = useState(false);

// // // // // // // // //   const handleApprove = async () => {
// // // // // // // // //     setIsSubmitting(true);
// // // // // // // // //     try {
// // // // // // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // // // // // //     } finally {
// // // // // // // // //       setIsSubmitting(false);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const handleReject = async () => {
// // // // // // // // //     if (!adminNotes.trim()) {
// // // // // // // // //       alert('Please provide a reason for rejection');
// // // // // // // // //       return;
// // // // // // // // //     }
    
// // // // // // // // //     setIsSubmitting(true);
// // // // // // // // //     try {
// // // // // // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // // // // // //     } finally {
// // // // // // // // //       setIsSubmitting(false);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // // //       style: 'currency',
// // // // // // // // //       currency: 'USD',
// // // // // // // // //       minimumFractionDigits: 0,
// // // // // // // // //       maximumFractionDigits: 0,
// // // // // // // // //     }).format(amount);
// // // // // // // // //   };

// // // // // // // // //   const formatDate = (dateString) => {
// // // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // // //       year: 'numeric',
// // // // // // // // //       month: 'long',
// // // // // // // // //       day: 'numeric',
// // // // // // // // //     });
// // // // // // // // //   };

// // // // // // // // //   const nextImage = () => {
// // // // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const prevImage = () => {
// // // // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const tabs = [
// // // // // // // // //     { id: 'overview', label: 'Overview', icon: <FaInfoCircle /> },
// // // // // // // // //     { id: 'description', label: 'Description', icon: <FaFileAlt /> },
// // // // // // // // //     { id: 'funding', label: 'Funding Details', icon: <FaDollarSign /> },
// // // // // // // // //     { id: 'media', label: 'Media', icon: <FaFileImage /> },
// // // // // // // // //   ];

// // // // // // // // //   const renderTabContent = () => {
// // // // // // // // //     switch (activeTab) {
// // // // // // // // //       case 'overview':
// // // // // // // // //         return (
// // // // // // // // //           <div className="tab-content">
// // // // // // // // //             <div className="project-header">
// // // // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // // // //               <span className={`project-status status-${project.status}`}>
// // // // // // // // //                 {project.status}
// // // // // // // // //               </span>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="project-info-grid">
// // // // // // // // //               <div className="info-item">
// // // // // // // // //                 <div className="info-icon">
// // // // // // // // //                   <FaUser />
// // // // // // // // //                 </div>
// // // // // // // // //                 <div>
// // // // // // // // //                   <div className="info-label">Creator</div>
// // // // // // // // //                   <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// // // // // // // // //                   <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="info-item">
// // // // // // // // //                 <div className="info-icon">
// // // // // // // // //                   <FaCalendarAlt />
// // // // // // // // //                 </div>
// // // // // // // // //                 <div>
// // // // // // // // //                   <div className="info-label">Created</div>
// // // // // // // // //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="info-item">
// // // // // // // // //                 <div className="info-icon">
// // // // // // // // //                   <FaTag />
// // // // // // // // //                 </div>
// // // // // // // // //                 <div>
// // // // // // // // //                   <div className="info-label">Category</div>
// // // // // // // // //                   <div className="info-value">{project.category}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="info-item">
// // // // // // // // //                 <div className="info-icon">
// // // // // // // // //                   <FaDollarSign />
// // // // // // // // //                 </div>
// // // // // // // // //                 <div>
// // // // // // // // //                   <div className="info-label">Funding Goal</div>
// // // // // // // // //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="project-dates">
// // // // // // // // //               <div className="date-item">
// // // // // // // // //                 <div className="date-label">Start Date</div>
// // // // // // // // //                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="date-item">
// // // // // // // // //                 <div className="date-label">End Date</div>
// // // // // // // // //                 <div className="date-value">{formatDate(project.endDate)}</div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="project-summary">
// // // // // // // // //               <h4>Project Summary</h4>
// // // // // // // // //               <p>{project.description ? project.description.substring(0, 200) + '...' : 'No description provided'}</p>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         );
        
// // // // // // // // //       case 'description':
// // // // // // // // //         return (
// // // // // // // // //           <div className="tab-content">
// // // // // // // // //             <h3>Project Description</h3>
// // // // // // // // //             <div className="description-container">
// // // // // // // // //               <p>{project.description || 'No description provided'}</p>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="description-stats">
// // // // // // // // //               <div className="stat-item">
// // // // // // // // //                 <div className="stat-label">Word Count</div>
// // // // // // // // //                 <div className="stat-value">{project.description ? project.description.split(' ').length : 0}</div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="stat-item">
// // // // // // // // //                 <div className="stat-label">Character Count</div>
// // // // // // // // //                 <div className="stat-value">{project.description ? project.description.length : 0}</div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="additional-info">
// // // // // // // // //               <h4>Additional Information</h4>
// // // // // // // // //               <div className="info-grid">
// // // // // // // // //                 <div className="info-block">
// // // // // // // // //                   <div className="info-block-label">Target Audience</div>
// // // // // // // // //                   <div className="info-block-value">{project.targetAudience || 'Not specified'}</div>
// // // // // // // // //                 </div>
// // // // // // // // //                 <div className="info-block">
// // // // // // // // //                   <div className="info-block-label">Problem Solved</div>
// // // // // // // // //                   <div className="info-block-value">{project.problemSolved || 'Not specified'}</div>
// // // // // // // // //                 </div>
// // // // // // // // //                 <div className="info-block">
// // // // // // // // //                   <div className="info-block-label">Unique Selling Point</div>
// // // // // // // // //                   <div className="info-block-value">{project.uniqueSellingPoint || 'Not specified'}</div>
// // // // // // // // //                 </div>
// // // // // // // // //                 <div className="info-block">
// // // // // // // // //                   <div className="info-block-label">Team Experience</div>
// // // // // // // // //                   <div className="info-block-value">{project.teamExperience || 'Not specified'}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         );
        
// // // // // // // // //       case 'funding':
// // // // // // // // //         return (
// // // // // // // // //           <div className="tab-content">
// // // // // // // // //             <h3>Funding Details</h3>
            
// // // // // // // // //             <div className="funding-details">
// // // // // // // // //               <div className="funding-item">
// // // // // // // // //                 <div className="funding-label">Funding Goal</div>
// // // // // // // // //                 <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // // //               </div>
              
// // // // // // // // //               {project.minFunding && (
// // // // // // // // //                 <div className="funding-item">
// // // // // // // // //                   <div className="funding-label">Minimum Funding</div>
// // // // // // // // //                   <div className="funding-value">{formatCurrency(project.minFunding)}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               )}
              
// // // // // // // // //               {project.maxFunding && (
// // // // // // // // //                 <div className="funding-item">
// // // // // // // // //                   <div className="funding-label">Maximum Funding</div>
// // // // // // // // //                   <div className="funding-value">{formatCurrency(project.maxFunding)}</div>
// // // // // // // // //                 </div>
// // // // // // // // //               )}
              
// // // // // // // // //               <div className="funding-item">
// // // // // // // // //                 <div className="funding-label">Campaign Duration</div>
// // // // // // // // //                 <div className="funding-value">
// // // // // // // // //                   {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="funding-breakdown">
// // // // // // // // //               <h4>Funding Breakdown</h4>
// // // // // // // // //               <div className="breakdown-item">
// // // // // // // // //                 <div className="breakdown-label">Product Development</div>
// // // // // // // // //                 <div className="breakdown-value">{project.productDevelopmentPercentage || 40}%</div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="breakdown-item">
// // // // // // // // //                 <div className="breakdown-label">Marketing</div>
// // // // // // // // //                 <div className="breakdown-value">{project.marketingPercentage || 25}%</div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="breakdown-item">
// // // // // // // // //                 <div className="breakdown-label">Operations</div>
// // // // // // // // //                 <div className="breakdown-value">{project.operationsPercentage || 20}%</div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="breakdown-item">
// // // // // // // // //                 <div className="breakdown-label">Contingency</div>
// // // // // // // // //                 <div className="breakdown-value">{project.contingencyPercentage || 15}%</div>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="funding-visual">
// // // // // // // // //               <div className="funding-bar">
// // // // // // // // //                 <div className="funding-progress" style={{ width: '0%' }}></div>
// // // // // // // // //               </div>
// // // // // // // // //               <div className="funding-labels">
// // // // // // // // //                 <span>$0</span>
// // // // // // // // //                 <span>{formatCurrency(project.fundingGoal)}</span>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="info-box">
// // // // // // // // //               <div className="info-icon">
// // // // // // // // //                 <FaInfoCircle />
// // // // // // // // //               </div>
// // // // // // // // //               <p>This project will be open for funding until 7 days before the end date.</p>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         );
        
// // // // // // // // //       case 'media':
// // // // // // // // //         return (
// // // // // // // // //           <div className="tab-content">
// // // // // // // // //             <h3>Project Media</h3>
            
// // // // // // // // //             {project.videoUrl ? (
// // // // // // // // //               <div className="video-section">
// // // // // // // // //                 <h4>Project Video</h4>
// // // // // // // // //                 <div className="video-container">
// // // // // // // // //                   <div className="video-thumbnail" onClick={() => setShowVideoModal(true)}>
// // // // // // // // //                     <img 
// // // // // // // // //                       src={project.videoThumbnail || '/images/video-thumbnail.jpg'} 
// // // // // // // // //                       alt="Video thumbnail" 
// // // // // // // // //                       className="thumbnail-image"
// // // // // // // // //                     />
// // // // // // // // //                     <div className="play-button">
// // // // // // // // //                       <FaPlay />
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>
// // // // // // // // //                   <div className="video-info">
// // // // // // // // //                     <div className="video-title">Project Presentation</div>
// // // // // // // // //                     <div className="video-duration">Duration: {project.videoDuration || 'Unknown'}</div>
// // // // // // // // //                   </div>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             ) : (
// // // // // // // // //               <div className="no-media">
// // // // // // // // //                 <FaFileImage className="no-media-icon" />
// // // // // // // // //                 <p>No video uploaded for this project</p>
// // // // // // // // //               </div>
// // // // // // // // //             )}
            
// // // // // // // // //             {project.images && project.images.length > 0 ? (
// // // // // // // // //               <div className="media-gallery">
// // // // // // // // //                 <h4>Project Images</h4>
// // // // // // // // //                 <div className="gallery-main">
// // // // // // // // //                   <img 
// // // // // // // // //                     src={project.images[currentImageIndex]} 
// // // // // // // // //                     alt={`Project ${currentImageIndex + 1}`}
// // // // // // // // //                     className="main-image"
// // // // // // // // //                   />
// // // // // // // // //                   <div className="gallery-controls">
// // // // // // // // //                     <button className="gallery-btn" onClick={prevImage}>
// // // // // // // // //                       <FaChevronLeft />
// // // // // // // // //                     </button>
// // // // // // // // //                     <span>{currentImageIndex + 1} / {project.images.length}</span>
// // // // // // // // //                     <button className="gallery-btn" onClick={nextImage}>
// // // // // // // // //                       <FaChevronRight />
// // // // // // // // //                     </button>
// // // // // // // // //                   </div>
// // // // // // // // //                 </div>
                
// // // // // // // // //                 <div className="gallery-thumbnails">
// // // // // // // // //                   {project.images.map((image, index) => (
// // // // // // // // //                     <div 
// // // // // // // // //                       key={index} 
// // // // // // // // //                       className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
// // // // // // // // //                       onClick={() => setCurrentImageIndex(index)}
// // // // // // // // //                     >
// // // // // // // // //                       <img src={image} alt={`Thumbnail ${index + 1}`} />
// // // // // // // // //                     </div>
// // // // // // // // //                   ))}
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             ) : (
// // // // // // // // //               <div className="no-media">
// // // // // // // // //                 <FaFileImage className="no-media-icon" />
// // // // // // // // //                 <p>No images uploaded for this project</p>
// // // // // // // // //               </div>
// // // // // // // // //             )}
            
// // // // // // // // //             {project.documents && project.documents.length > 0 ? (
// // // // // // // // //               <div className="documents-section">
// // // // // // // // //                 <h4>Supporting Documents</h4>
// // // // // // // // //                 <div className="document-list">
// // // // // // // // //                   {project.documents.map((doc, index) => (
// // // // // // // // //                     <div key={index} className="document-item">
// // // // // // // // //                       <FaFileAlt className="document-icon" />
// // // // // // // // //                       <div className="document-info">
// // // // // // // // //                         <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
// // // // // // // // //                         <div className="document-type">{doc.type || 'PDF Document'}</div>
// // // // // // // // //                       </div>
// // // // // // // // //                       <a 
// // // // // // // // //                         href={doc.url} 
// // // // // // // // //                         target="_blank" 
// // // // // // // // //                         rel="noopener noreferrer"
// // // // // // // // //                         className="document-link"
// // // // // // // // //                       >
// // // // // // // // //                         <FaDownload /> Download
// // // // // // // // //                       </a>
// // // // // // // // //                     </div>
// // // // // // // // //                   ))}
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             ) : (
// // // // // // // // //               <div className="no-media">
// // // // // // // // //                 <FaFileAlt className="no-media-icon" />
// // // // // // // // //                 <p>No supporting documents uploaded for this project</p>
// // // // // // // // //               </div>
// // // // // // // // //             )}
// // // // // // // // //           </div>
// // // // // // // // //         );
        
// // // // // // // // //       default:
// // // // // // // // //         return null;
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <>
// // // // // // // // //       <div className="project-review-modal-overlay" onClick={onClose}>
// // // // // // // // //         <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
// // // // // // // // //           <div className="modal-header">
// // // // // // // // //             <h2>Project Review</h2>
// // // // // // // // //             <button className="close-btn" onClick={onClose}>
// // // // // // // // //               <FaTimes />
// // // // // // // // //             </button>
// // // // // // // // //           </div>
          
// // // // // // // // //           <div className="modal-body">
// // // // // // // // //             <div className="tabs-container">
// // // // // // // // //               <div className="tabs">
// // // // // // // // //                 {tabs.map(tab => (
// // // // // // // // //                   <button
// // // // // // // // //                     key={tab.id}
// // // // // // // // //                     className={`tab ${activeTab === tab.id ? 'active' : ''}`}
// // // // // // // // //                     onClick={() => setActiveTab(tab.id)}
// // // // // // // // //                   >
// // // // // // // // //                     {tab.icon}
// // // // // // // // //                     {tab.label}
// // // // // // // // //                   </button>
// // // // // // // // //                 ))}
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="tab-content-container">
// // // // // // // // //                 {renderTabContent()}
// // // // // // // // //               </div>
// // // // // // // // //             </div>
            
// // // // // // // // //             <div className="review-section">
// // // // // // // // //               <h4>Admin Review</h4>
              
// // // // // // // // //               <div className="form-group">
// // // // // // // // //                 <label htmlFor="adminNotes">Notes</label>
// // // // // // // // //                 <textarea
// // // // // // // // //                   id="adminNotes"
// // // // // // // // //                   value={adminNotes}
// // // // // // // // //                   onChange={(e) => setAdminNotes(e.target.value)}
// // // // // // // // //                   rows={4}
// // // // // // // // //                   placeholder="Add your notes about this project..."
// // // // // // // // //                 ></textarea>
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="review-actions">
// // // // // // // // //                 <button 
// // // // // // // // //                   className="review-btn reject-btn"
// // // // // // // // //                   onClick={handleReject}
// // // // // // // // //                   disabled={isSubmitting}
// // // // // // // // //                 >
// // // // // // // // //                   <FaTimesCircle /> Reject Project
// // // // // // // // //                 </button>
                
// // // // // // // // //                 <button 
// // // // // // // // //                   className="review-btn approve-btn"
// // // // // // // // //                   onClick={handleApprove}
// // // // // // // // //                   disabled={isSubmitting}
// // // // // // // // //                 >
// // // // // // // // //                   <FaCheck /> Approve Project
// // // // // // // // //                 </button>
// // // // // // // // //               </div>
              
// // // // // // // // //               <div className="info-box important">
// // // // // // // // //                 <div className="info-icon">
// // // // // // // // //                   <FaExclamationTriangle />
// // // // // // // // //                 </div>
// // // // // // // // //                 <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //       </div>
      
// // // // // // // // //       {showVideoModal && project.videoUrl && (
// // // // // // // // //         <div className="video-modal-overlay" onClick={() => setShowVideoModal(false)}>
// // // // // // // // //           <div className="video-modal" onClick={(e) => e.stopPropagation()}>
// // // // // // // // //             <div className="video-modal-header">
// // // // // // // // //               <h3>Project Video</h3>
// // // // // // // // //               <button className="close-btn" onClick={() => setShowVideoModal(false)}>
// // // // // // // // //                 <FaTimes />
// // // // // // // // //               </button>
// // // // // // // // //             </div>
// // // // // // // // //             <div className="video-container">
// // // // // // // // //               <video controls autoPlay>
// // // // // // // // //                 <source src={project.videoUrl} type="video/mp4" />
// // // // // // // // //                 Your browser does not support the video tag.
// // // // // // // // //               </video>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //       )}
// // // // // // // // //     </>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default ProjectReviewModal;






// // // // // // // // import React, { useState } from 'react';
// // // // // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaPlay, FaDownload } from 'react-icons/fa';
// // // // // // // // import './ProjectReviewModal.css';

// // // // // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // // //   const [currentImageIndex, setCurrentImageIndex] = useState(0);
// // // // // // // //   const [showVideoModal, setShowVideoModal] = useState(false);

// // // // // // // //   const handleApprove = async () => {
// // // // // // // //     setIsSubmitting(true);
// // // // // // // //     try {
// // // // // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // // // // //     } finally {
// // // // // // // //       setIsSubmitting(false);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleReject = async () => {
// // // // // // // //     if (!adminNotes.trim()) {
// // // // // // // //       alert('Please provide a reason for rejection');
// // // // // // // //       return;
// // // // // // // //     }
    
// // // // // // // //     setIsSubmitting(true);
// // // // // // // //     try {
// // // // // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // // // // //     } finally {
// // // // // // // //       setIsSubmitting(false);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const formatCurrency = (amount) => {
// // // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // // //       style: 'currency',
// // // // // // // //       currency: 'USD',
// // // // // // // //       minimumFractionDigits: 0,
// // // // // // // //       maximumFractionDigits: 0,
// // // // // // // //     }).format(amount);
// // // // // // // //   };

// // // // // // // //   const formatDate = (dateString) => {
// // // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // // //       year: 'numeric',
// // // // // // // //       month: 'long',
// // // // // // // //       day: 'numeric',
// // // // // // // //     });
// // // // // // // //   };

// // // // // // // //   const nextImage = () => {
// // // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const prevImage = () => {
// // // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <>
// // // // // // // //       <div className="project-review-modal-overlay" onClick={onClose}>
// // // // // // // //         <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
// // // // // // // //           <div className="modal-header">
// // // // // // // //             <h2>Project Review</h2>
// // // // // // // //             <button className="close-btn" onClick={onClose}>
// // // // // // // //               <FaTimes />
// // // // // // // //             </button>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="modal-content">
// // // // // // // //             {/* Project Title and Status */}
// // // // // // // //             <div className="project-header">
// // // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // // //               <span className={`project-status status-${project.status}`}>
// // // // // // // //                 {project.status}
// // // // // // // //               </span>
// // // // // // // //             </div>
            
// // // // // // // //             {/* Project Basic Info */}
// // // // // // // //             <div className="project-section">
// // // // // // // //               <h4 className="section-title">Project Information</h4>
// // // // // // // //               <div className="project-info-grid">
// // // // // // // //                 <div className="info-item">
// // // // // // // //                   <div className="info-icon">
// // // // // // // //                     <FaUser />
// // // // // // // //                   </div>
// // // // // // // //                   <div>
// // // // // // // //                     <div className="info-label">Creator</div>
// // // // // // // //                     <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// // // // // // // //                     <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
                
// // // // // // // //                 <div className="info-item">
// // // // // // // //                   <div className="info-icon">
// // // // // // // //                     <FaTag />
// // // // // // // //                   </div>
// // // // // // // //                   <div>
// // // // // // // //                     <div className="info-label">Category</div>
// // // // // // // //                     <div className="info-value">{project.category}</div>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
                
// // // // // // // //                 <div className="info-item">
// // // // // // // //                   <div className="info-icon">
// // // // // // // //                     <FaCalendarAlt />
// // // // // // // //                   </div>
// // // // // // // //                   <div>
// // // // // // // //                     <div className="info-label">Created</div>
// // // // // // // //                     <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
                
// // // // // // // //                 <div className="info-item">
// // // // // // // //                   <div className="info-icon">
// // // // // // // //                     <FaDollarSign />
// // // // // // // //                   </div>
// // // // // // // //                   <div>
// // // // // // // //                     <div className="info-label">Funding Goal</div>
// // // // // // // //                     <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="project-dates">
// // // // // // // //                 <div className="date-item">
// // // // // // // //                   <div className="date-label">Start Date</div>
// // // // // // // //                   <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // // // // // // //                 </div>
// // // // // // // //                 <div className="date-item">
// // // // // // // //                   <div className="date-label">End Date</div>
// // // // // // // //                   <div className="date-value">{formatDate(project.endDate)}</div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //             </div>
            
// // // // // // // //             {/* Project Description */}
// // // // // // // //             <div className="project-section">
// // // // // // // //               <h4 className="section-title">Project Description</h4>
// // // // // // // //               <div className="description-container">
// // // // // // // //                 <p>{project.description || 'No description provided'}</p>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="description-stats">
// // // // // // // //                 <div className="stat-item">
// // // // // // // //                   <div className="stat-label">Word Count</div>
// // // // // // // //                   <div className="stat-value">{project.description ? project.description.split(' ').length : 0}</div>
// // // // // // // //                 </div>
// // // // // // // //                 <div className="stat-item">
// // // // // // // //                   <div className="stat-label">Character Count</div>
// // // // // // // //                   <div className="stat-value">{project.description ? project.description.length : 0}</div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //             </div>
            
// // // // // // // //             {/* Funding Details */}
// // // // // // // //             <div className="project-section">
// // // // // // // //               <h4 className="section-title">Funding Details</h4>
// // // // // // // //               <div className="funding-details">
// // // // // // // //                 <div className="funding-item">
// // // // // // // //                   <div className="funding-label">Funding Goal</div>
// // // // // // // //                   <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // // //                 </div>
                
// // // // // // // //                 {project.minFunding && (
// // // // // // // //                   <div className="funding-item">
// // // // // // // //                     <div className="funding-label">Minimum Funding</div>
// // // // // // // //                     <div className="funding-value">{formatCurrency(project.minFunding)}</div>
// // // // // // // //                   </div>
// // // // // // // //                 )}
                
// // // // // // // //                 {project.maxFunding && (
// // // // // // // //                   <div className="funding-item">
// // // // // // // //                     <div className="funding-label">Maximum Funding</div>
// // // // // // // //                     <div className="funding-value">{formatCurrency(project.maxFunding)}</div>
// // // // // // // //                   </div>
// // // // // // // //                 )}
                
// // // // // // // //                 <div className="funding-item">
// // // // // // // //                   <div className="funding-label">Campaign Duration</div>
// // // // // // // //                   <div className="funding-value">
// // // // // // // //                     {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="funding-visual">
// // // // // // // //                 <div className="funding-bar">
// // // // // // // //                   <div className="funding-progress" style={{ width: '0%' }}></div>
// // // // // // // //                 </div>
// // // // // // // //                 <div className="funding-labels">
// // // // // // // //                   <span>$0</span>
// // // // // // // //                   <span>{formatCurrency(project.fundingGoal)}</span>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //             </div>
            
// // // // // // // //             {/* Project Media */}
// // // // // // // //             <div className="project-section">
// // // // // // // //               <h4 className="section-title">Project Media</h4>
              
// // // // // // // //               {project.videoUrl ? (
// // // // // // // //                 <div className="video-section">
// // // // // // // //                   <h5>Project Video</h5>
// // // // // // // //                   <div className="video-container">
// // // // // // // //                     <div className="video-thumbnail" onClick={() => setShowVideoModal(true)}>
// // // // // // // //                       <img 
// // // // // // // //                         src={project.videoThumbnail || '/images/video-thumbnail.jpg'} 
// // // // // // // //                         alt="Video thumbnail" 
// // // // // // // //                         className="thumbnail-image"
// // // // // // // //                       />
// // // // // // // //                       <div className="play-button">
// // // // // // // //                         <FaPlay />
// // // // // // // //                       </div>
// // // // // // // //                     </div>
// // // // // // // //                     <div className="video-info">
// // // // // // // //                       <div className="video-title">Project Presentation</div>
// // // // // // // //                       <div className="video-duration">Duration: {project.videoDuration || 'Unknown'}</div>
// // // // // // // //                     </div>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               ) : (
// // // // // // // //                 <div className="no-media">
// // // // // // // //                   <FaFileImage className="no-media-icon" />
// // // // // // // //                   <p>No video uploaded for this project</p>
// // // // // // // //                 </div>
// // // // // // // //               )}
              
// // // // // // // //               {project.images && project.images.length > 0 ? (
// // // // // // // //                 <div className="media-gallery">
// // // // // // // //                   <h5>Project Images</h5>
// // // // // // // //                   <div className="gallery-main">
// // // // // // // //                     <img 
// // // // // // // //                       src={project.images[currentImageIndex]} 
// // // // // // // //                       alt={`Project ${currentImageIndex + 1}`}
// // // // // // // //                       className="main-image"
// // // // // // // //                     />
// // // // // // // //                     <div className="gallery-controls">
// // // // // // // //                       <button className="gallery-btn" onClick={prevImage}>
// // // // // // // //                         <FaChevronLeft />
// // // // // // // //                       </button>
// // // // // // // //                       <span>{currentImageIndex + 1} / {project.images.length}</span>
// // // // // // // //                       <button className="gallery-btn" onClick={nextImage}>
// // // // // // // //                         <FaChevronRight />
// // // // // // // //                       </button>
// // // // // // // //                     </div>
// // // // // // // //                   </div>
                  
// // // // // // // //                   <div className="gallery-thumbnails">
// // // // // // // //                     {project.images.map((image, index) => (
// // // // // // // //                       <div 
// // // // // // // //                         key={index} 
// // // // // // // //                         className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
// // // // // // // //                         onClick={() => setCurrentImageIndex(index)}
// // // // // // // //                       >
// // // // // // // //                         <img src={image} alt={`Thumbnail ${index + 1}`} />
// // // // // // // //                       </div>
// // // // // // // //                     ))}
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               ) : (
// // // // // // // //                 <div className="no-media">
// // // // // // // //                   <FaFileImage className="no-media-icon" />
// // // // // // // //                   <p>No images uploaded for this project</p>
// // // // // // // //                 </div>
// // // // // // // //               )}
              
// // // // // // // //               {project.documents && project.documents.length > 0 ? (
// // // // // // // //                 <div className="documents-section">
// // // // // // // //                   <h5>Supporting Documents</h5>
// // // // // // // //                   <div className="document-list">
// // // // // // // //                     {project.documents.map((doc, index) => (
// // // // // // // //                       <div key={index} className="document-item">
// // // // // // // //                         <FaFileAlt className="document-icon" />
// // // // // // // //                         <div className="document-info">
// // // // // // // //                           <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
// // // // // // // //                           <div className="document-type">{doc.type || 'PDF Document'}</div>
// // // // // // // //                         </div>
// // // // // // // //                         <a 
// // // // // // // //                           href={doc.url} 
// // // // // // // //                           target="_blank" 
// // // // // // // //                           rel="noopener noreferrer"
// // // // // // // //                           className="document-link"
// // // // // // // //                         >
// // // // // // // //                           <FaDownload /> Download
// // // // // // // //                         </a>
// // // // // // // //                       </div>
// // // // // // // //                     ))}
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               ) : (
// // // // // // // //                 <div className="no-media">
// // // // // // // //                   <FaFileAlt className="no-media-icon" />
// // // // // // // //                   <p>No supporting documents uploaded for this project</p>
// // // // // // // //                 </div>
// // // // // // // //               )}
// // // // // // // //             </div>
            
// // // // // // // //             {/* Admin Review Section */}
// // // // // // // //             <div className="review-section">
// // // // // // // //               <h4 className="section-title">Admin Review</h4>
              
// // // // // // // //               <div className="form-group">
// // // // // // // //                 <label htmlFor="adminNotes">Notes</label>
// // // // // // // //                 <textarea
// // // // // // // //                   id="adminNotes"
// // // // // // // //                   value={adminNotes}
// // // // // // // //                   onChange={(e) => setAdminNotes(e.target.value)}
// // // // // // // //                   rows={4}
// // // // // // // //                   placeholder="Add your notes about this project..."
// // // // // // // //                 ></textarea>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="review-actions">
// // // // // // // //                 <button 
// // // // // // // //                   className="review-btn reject-btn"
// // // // // // // //                   onClick={handleReject}
// // // // // // // //                   disabled={isSubmitting}
// // // // // // // //                 >
// // // // // // // //                   <FaTimesCircle /> Reject Project
// // // // // // // //                 </button>
                
// // // // // // // //                 <button 
// // // // // // // //                   className="review-btn approve-btn"
// // // // // // // //                   onClick={handleApprove}
// // // // // // // //                   disabled={isSubmitting}
// // // // // // // //                 >
// // // // // // // //                   <FaCheck /> Approve Project
// // // // // // // //                 </button>
// // // // // // // //               </div>
              
// // // // // // // //               <div className="info-box important">
// // // // // // // //                 <div className="info-icon">
// // // // // // // //                   <FaExclamationTriangle />
// // // // // // // //                 </div>
// // // // // // // //                 <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>
      
// // // // // // // //       {showVideoModal && project.videoUrl && (
// // // // // // // //         <div className="video-modal-overlay" onClick={() => setShowVideoModal(false)}>
// // // // // // // //           <div className="video-modal" onClick={(e) => e.stopPropagation()}>
// // // // // // // //             <div className="video-modal-header">
// // // // // // // //               <h3>Project Video</h3>
// // // // // // // //               <button className="close-btn" onClick={() => setShowVideoModal(false)}>
// // // // // // // //                 <FaTimes />
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //             <div className="video-container">
// // // // // // // //               <video controls autoPlay>
// // // // // // // //                 <source src={project.videoUrl} type="video/mp4" />
// // // // // // // //                 Your browser does not support the video tag.
// // // // // // // //               </video>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //     </>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default ProjectReviewModal;


















// // // // // // // import React, { useState } from 'react';
// // // // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaPlay, FaDownload } from 'react-icons/fa';
// // // // // // // import './ProjectReviewModal.css';

// // // // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // //   const [currentImageIndex, setCurrentImageIndex] = useState(0);
// // // // // // //   const [showVideoModal, setShowVideoModal] = useState(false);

// // // // // // //   const handleApprove = async () => {
// // // // // // //     setIsSubmitting(true);
// // // // // // //     try {
// // // // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // // // //     } finally {
// // // // // // //       setIsSubmitting(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleReject = async () => {
// // // // // // //     if (!adminNotes.trim()) {
// // // // // // //       alert('Please provide a reason for rejection');
// // // // // // //       return;
// // // // // // //     }
    
// // // // // // //     setIsSubmitting(true);
// // // // // // //     try {
// // // // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // // // //     } finally {
// // // // // // //       setIsSubmitting(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const formatCurrency = (amount) => {
// // // // // // //     return new Intl.NumberFormat('en-US', {
// // // // // // //       style: 'currency',
// // // // // // //       currency: 'USD',
// // // // // // //       minimumFractionDigits: 0,
// // // // // // //       maximumFractionDigits: 0,
// // // // // // //     }).format(amount);
// // // // // // //   };

// // // // // // //   const formatDate = (dateString) => {
// // // // // // //     return new Date(dateString).toLocaleDateString('en-US', {
// // // // // // //       year: 'numeric',
// // // // // // //       month: 'long',
// // // // // // //       day: 'numeric',
// // // // // // //     });
// // // // // // //   };

// // // // // // //   const nextImage = () => {
// // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const prevImage = () => {
// // // // // // //     if (project.images && project.images.length > 0) {
// // // // // // //       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <>
// // // // // // //       <div className="project-review-modal-overlay" onClick={onClose}>
// // // // // // //         <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
// // // // // // //           <div className="modal-header">
// // // // // // //             <h2>Project Review</h2>
// // // // // // //             <button className="close-btn" onClick={onClose}>
// // // // // // //               <FaTimes />
// // // // // // //             </button>
// // // // // // //           </div>
          
// // // // // // //           <div className="modal-content">
// // // // // // //             {/* Project Title and Status */}
// // // // // // //             <div className="project-header">
// // // // // // //               <h3 className="project-title">{project.title}</h3>
// // // // // // //               <span className={`project-status status-${project.status}`}>
// // // // // // //                 {project.status}
// // // // // // //               </span>
// // // // // // //             </div>
            
// // // // // // //             {/* Project Basic Info */}
// // // // // // //             <div className="project-section">
// // // // // // //               <div className="section-header">
// // // // // // //                 <h4 className="section-title">Project Information</h4>
// // // // // // //               </div>
// // // // // // //               <div className="project-info-grid">
// // // // // // //                 <div className="info-item">
// // // // // // //                   <div className="info-icon">
// // // // // // //                     <FaUser />
// // // // // // //                   </div>
// // // // // // //                   <div>
// // // // // // //                     <div className="info-label">Creator</div>
// // // // // // //                     <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// // // // // // //                     <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// // // // // // //                   </div>
// // // // // // //                 </div>
                
// // // // // // //                 <div className="info-item">
// // // // // // //                   <div className="info-icon">
// // // // // // //                     <FaTag />
// // // // // // //                   </div>
// // // // // // //                   <div>
// // // // // // //                     <div className="info-label">Category</div>
// // // // // // //                     <div className="info-value">{project.category}</div>
// // // // // // //                   </div>
// // // // // // //                 </div>
                
// // // // // // //                 <div className="info-item">
// // // // // // //                   <div className="info-icon">
// // // // // // //                     <FaCalendarAlt />
// // // // // // //                   </div>
// // // // // // //                   <div>
// // // // // // //                     <div className="info-label">Created</div>
// // // // // // //                     <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // // // //                   </div>
// // // // // // //                 </div>
                
// // // // // // //                 <div className="info-item">
// // // // // // //                   <div className="info-icon">
// // // // // // //                     <FaDollarSign />
// // // // // // //                   </div>
// // // // // // //                   <div>
// // // // // // //                     <div className="info-label">Funding Goal</div>
// // // // // // //                     <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               </div>
              
// // // // // // //               <div className="project-dates">
// // // // // // //                 <div className="date-item">
// // // // // // //                   <div className="date-label">Start Date</div>
// // // // // // //                   <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // // // // // //                 </div>
// // // // // // //                 <div className="date-item">
// // // // // // //                   <div className="date-label">End Date</div>
// // // // // // //                   <div className="date-value">{formatDate(project.endDate)}</div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             {/* Project Description */}
// // // // // // //             <div className="project-section">
// // // // // // //               <div className="section-header">
// // // // // // //                 <h4 className="section-title">Project Description</h4>
// // // // // // //               </div>
// // // // // // //               <div className="description-container">
// // // // // // //                 <p>{project.description || 'No description provided'}</p>
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             {/* Funding Details */}
// // // // // // //             <div className="project-section">
// // // // // // //               <div className="section-header">
// // // // // // //                 <h4 className="section-title">Funding Details</h4>
// // // // // // //               </div>
// // // // // // //               <div className="funding-details">
// // // // // // //                 <div className="funding-item">
// // // // // // //                   <div className="funding-label">Funding Goal</div>
// // // // // // //                   <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// // // // // // //                 </div>
                
// // // // // // //                 <div className="funding-item">
// // // // // // //                   <div className="funding-label">Campaign Duration</div>
// // // // // // //                   <div className="funding-value">
// // // // // // //                     {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               </div>
              
// // // // // // //               <div className="funding-visual">
// // // // // // //                 <div className="funding-bar">
// // // // // // //                   <div className="funding-progress" style={{ width: '0%' }}></div>
// // // // // // //                 </div>
// // // // // // //                 <div className="funding-labels">
// // // // // // //                   <span>$0</span>
// // // // // // //                   <span>{formatCurrency(project.fundingGoal)}</span>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             {/* Project Media */}
// // // // // // //             <div className="project-section">
// // // // // // //               <div className="section-header">
// // // // // // //                 <h4 className="section-title">Project Media</h4>
// // // // // // //               </div>
              
// // // // // // //               {project.videoUrl ? (
// // // // // // //                 <div className="video-section">
// // // // // // //                   <div className="video-container">
// // // // // // //                     <div className="video-thumbnail" onClick={() => setShowVideoModal(true)}>
// // // // // // //                       <img 
// // // // // // //                         src={project.videoThumbnail || '/images/video-thumbnail.jpg'} 
// // // // // // //                         alt="Video thumbnail" 
// // // // // // //                         className="thumbnail-image"
// // // // // // //                       />
// // // // // // //                       <div className="play-button">
// // // // // // //                         <FaPlay />
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                     <div className="video-info">
// // // // // // //                       <div className="video-title">Project Presentation</div>
// // // // // // //                       <div className="video-duration">Duration: {project.videoDuration || 'Unknown'}</div>
// // // // // // //                     </div>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               ) : (
// // // // // // //                 <div className="no-media">
// // // // // // //                   <FaFileImage className="no-media-icon" />
// // // // // // //                   <p>No video uploaded for this project</p>
// // // // // // //                 </div>
// // // // // // //               )}
              
// // // // // // //               {project.images && project.images.length > 0 ? (
// // // // // // //                 <div className="media-gallery">
// // // // // // //                   <div className="gallery-main">
// // // // // // //                     <img 
// // // // // // //                       src={project.images[currentImageIndex]} 
// // // // // // //                       alt={`Project ${currentImageIndex + 1}`}
// // // // // // //                       className="main-image"
// // // // // // //                     />
// // // // // // //                     <div className="gallery-controls">
// // // // // // //                       <button className="gallery-btn" onClick={prevImage}>
// // // // // // //                         <FaChevronLeft />
// // // // // // //                       </button>
// // // // // // //                       <span>{currentImageIndex + 1} / {project.images.length}</span>
// // // // // // //                       <button className="gallery-btn" onClick={nextImage}>
// // // // // // //                         <FaChevronRight />
// // // // // // //                       </button>
// // // // // // //                     </div>
// // // // // // //                   </div>
                  
// // // // // // //                   <div className="gallery-thumbnails">
// // // // // // //                     {project.images.map((image, index) => (
// // // // // // //                       <div 
// // // // // // //                         key={index} 
// // // // // // //                         className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
// // // // // // //                         onClick={() => setCurrentImageIndex(index)}
// // // // // // //                       >
// // // // // // //                         <img src={image} alt={`Thumbnail ${index + 1}`} />
// // // // // // //                       </div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               ) : (
// // // // // // //                 <div className="no-media">
// // // // // // //                   <FaFileImage className="no-media-icon" />
// // // // // // //                   <p>No images uploaded for this project</p>
// // // // // // //                 </div>
// // // // // // //               )}
              
// // // // // // //               {project.documents && project.documents.length > 0 ? (
// // // // // // //                 <div className="documents-section">
// // // // // // //                   <div className="document-list">
// // // // // // //                     {project.documents.map((doc, index) => (
// // // // // // //                       <div key={index} className="document-item">
// // // // // // //                         <FaFileAlt className="document-icon" />
// // // // // // //                         <div className="document-info">
// // // // // // //                           <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
// // // // // // //                           <div className="document-type">{doc.type || 'PDF Document'}</div>
// // // // // // //                         </div>
// // // // // // //                         <a 
// // // // // // //                           href={doc.url} 
// // // // // // //                           target="_blank" 
// // // // // // //                           rel="noopener noreferrer"
// // // // // // //                           className="document-link"
// // // // // // //                         >
// // // // // // //                           <FaDownload /> Download
// // // // // // //                         </a>
// // // // // // //                       </div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               ) : (
// // // // // // //                 <div className="no-media">
// // // // // // //                   <FaFileAlt className="no-media-icon" />
// // // // // // //                   <p>No supporting documents uploaded for this project</p>
// // // // // // //                 </div>
// // // // // // //               )}
// // // // // // //             </div>
            
// // // // // // //             {/* Admin Review Section */}
// // // // // // //             <div className="review-section">
// // // // // // //               <div className="section-header">
// // // // // // //                 <h4 className="section-title">Admin Review</h4>
// // // // // // //               </div>
              
// // // // // // //               <div className="form-group">
// // // // // // //                 <label htmlFor="adminNotes">Notes</label>
// // // // // // //                 <textarea
// // // // // // //                   id="adminNotes"
// // // // // // //                   value={adminNotes}
// // // // // // //                   onChange={(e) => setAdminNotes(e.target.value)}
// // // // // // //                   rows={4}
// // // // // // //                   placeholder="Add your notes about this project..."
// // // // // // //                 ></textarea>
// // // // // // //               </div>
              
// // // // // // //               <div className="review-actions">
// // // // // // //                 <button 
// // // // // // //                   className="review-btn reject-btn"
// // // // // // //                   onClick={handleReject}
// // // // // // //                   disabled={isSubmitting}
// // // // // // //                 >
// // // // // // //                   <FaTimesCircle /> Reject Project
// // // // // // //                 </button>
                
// // // // // // //                 <button 
// // // // // // //                   className="review-btn approve-btn"
// // // // // // //                   onClick={handleApprove}
// // // // // // //                   disabled={isSubmitting}
// // // // // // //                 >
// // // // // // //                   <FaCheck /> Approve Project
// // // // // // //                 </button>
// // // // // // //               </div>
              
// // // // // // //               <div className="info-box important">
// // // // // // //                 <div className="info-icon">
// // // // // // //                   <FaExclamationTriangle />
// // // // // // //                 </div>
// // // // // // //                 <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
      
// // // // // // //       {showVideoModal && project.videoUrl && (
// // // // // // //         <div className="video-modal-overlay" onClick={() => setShowVideoModal(false)}>
// // // // // // //           <div className="video-modal" onClick={(e) => e.stopPropagation()}>
// // // // // // //             <div className="video-modal-header">
// // // // // // //               <h3>Project Video</h3>
// // // // // // //               <button className="close-btn" onClick={() => setShowVideoModal(false)}>
// // // // // // //                 <FaTimes />
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //             <div className="video-container">
// // // // // // //               <video controls autoPlay>
// // // // // // //                 <source src={project.videoUrl} type="video/mp4" />
// // // // // // //                 Your browser does not support the video tag.
// // // // // // //               </video>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //     </>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default ProjectReviewModal;








// // // // // import React, { useState } from 'react';
// // // // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaDownload } from 'react-icons/fa';
// // // // // import './ProjectReviewModal.css';

// // // // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate }) => {
// // // // //   const [adminNotes, setAdminNotes] = useState('');
// // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // //   const [currentImageIndex, setCurrentImageIndex] = useState(0);

// // // // //   const handleApprove = async () => {
// // // // //     setIsSubmitting(true);
// // // // //     try {
// // // // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // // // //     } finally {
// // // // //       setIsSubmitting(false);
// // // // //     }
// // // // //   };

// // // // //   const handleReject = async () => {
// // // // //     if (!adminNotes.trim()) {
// // // // //       alert('Please provide a reason for rejection');
// // // // //       return;
// // // // //     }
    
// // // // //     setIsSubmitting(true);
// // // // //     try {
// // // // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // // // //     } finally {
// // // // //       setIsSubmitting(false);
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
// // // // //       month: 'long',
// // // // //       day: 'numeric',
// // // // //     });
// // // // //   };

// // // // //   const nextImage = () => {
// // // // //     if (project.images && project.images.length > 0) {
// // // // //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
// // // // //     }
// // // // //   };

// // // // //   const prevImage = () => {
// // // // //     if (project.images && project.images.length > 0) {
// // // // //       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
// // // // //     }
// // // // //   };

// // // // //   const downloadImage = (imageUrl, index) => {
// // // // //     fetch(imageUrl)
// // // // //       .then(response => response.blob())
// // // // //       .then(blob => {
// // // // //         const url = window.URL.createObjectURL(blob);
// // // // //         const a = document.createElement('a');
// // // // //         a.style.display = 'none';
// // // // //         a.href = url;
// // // // //         a.download = `project-image-${index + 1}`;
// // // // //         document.body.appendChild(a);
// // // // //         a.click();
// // // // //         window.URL.revokeObjectURL(url);
// // // // //       })
// // // // //       .catch(() => alert('An error occurred while downloading the image.'));
// // // // //   };

// // // // //   const downloadDocument = (docUrl, index) => {
// // // // //     fetch(docUrl)
// // // // //       .then(response => response.blob())
// // // // //       .then(blob => {
// // // // //         const url = window.URL.createObjectURL(blob);
// // // // //         const a = document.createElement('a');
// // // // //         a.style.display = 'none';
// // // // //         a.href = url;
// // // // //         a.download = `project-document-${index + 1}`;
// // // // //         document.body.appendChild(a);
// // // // //         a.click();
// // // // //         window.URL.revokeObjectURL(url);
// // // // //       })
// // // // //       .catch(() => alert('An error occurred while downloading the document.'));
// // // // //   };

// // // // //   return (
// // // // //     <div className="project-review-modal-overlay" onClick={onClose}>
// // // // //       <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
// // // // //         <div className="modal-header">
// // // // //           <h2>Project Review</h2>
// // // // //           <button className="close-btn" onClick={onClose}>
// // // // //             <FaTimes />
// // // // //           </button>
// // // // //         </div>
        
// // // // //         <div className="modal-content">
// // // // //           {/* Project Title and Status */}
// // // // //           <div className="project-header">
// // // // //             <h3 className="project-title">{project.title}</h3>
// // // // //             <span className={`project-status status-${project.status}`}>
// // // // //               {project.status}
// // // // //             </span>
// // // // //           </div>
          
// // // // //           {/* Project Basic Info */}
// // // // //           <div className="project-section">
// // // // //             <div className="section-header">
// // // // //               <h4 className="section-title">Project Information</h4>
// // // // //             </div>
// // // // //             <div className="project-info-grid">
// // // // //               <div className="info-item">
// // // // //                 <div className="info-icon">
// // // // //                   <FaUser />
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <div className="info-label">Creator</div>
// // // // //                   <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// // // // //                   <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// // // // //                 </div>
// // // // //               </div>
              
// // // // //               <div className="info-item">
// // // // //                 <div className="info-icon">
// // // // //                   <FaTag />
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <div className="info-label">Category</div>
// // // // //                   <div className="info-value">{project.category}</div>
// // // // //                 </div>
// // // // //               </div>
              
// // // // //               <div className="info-item">
// // // // //                 <div className="info-icon">
// // // // //                   <FaCalendarAlt />
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <div className="info-label">Created</div>
// // // // //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// // // // //                 </div>
// // // // //               </div>
              
// // // // //               <div className="info-item">
// // // // //                 <div className="info-icon">
// // // // //                   <FaDollarSign />
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <div className="info-label">Funding Goal</div>
// // // // //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
            
// // // // //             <div className="project-dates">
// // // // //               <div className="date-item">
// // // // //                 <div className="date-label">Start Date</div>
// // // // //                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // // // //               </div>
// // // // //               <div className="date-item">
// // // // //                 <div className="date-label">End Date</div>
// // // // //                 <div className="date-value">{formatDate(project.endDate)}</div>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
          
// // // // //           {/* Project Description */}
// // // // //           <div className="project-section">
// // // // //             <div className="section-header">
// // // // //               <h4 className="section-title">Project Description</h4>
// // // // //             </div>
// // // // //             <div className="description-container">
// // // // //               <p>{project.description || 'No description provided'}</p>
// // // // //             </div>
// // // // //           </div>
          
// // // // //           {/* Funding Details */}
// // // // //           <div className="project-section">
// // // // //             <div className="section-header">
// // // // //               <h4 className="section-title">Funding Details</h4>
// // // // //             </div>
// // // // //             <div className="funding-details">
// // // // //               <div className="funding-item">
// // // // //                 <div className="funding-label">Funding Goal</div>
// // // // //                 <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// // // // //               </div>
              
// // // // //               <div className="funding-item">
// // // // //                 <div className="funding-label">Campaign Duration</div>
// // // // //                 <div className="funding-value">
// // // // //                   {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
            
// // // // //             <div className="funding-visual">
// // // // //               <div className="funding-bar">
// // // // //                 <div className="funding-progress" style={{ width: '0%' }}></div>
// // // // //               </div>
// // // // //               <div className="funding-labels">
// // // // //                 <span>$0</span>
// // // // //                 <span>{formatCurrency(project.fundingGoal)}</span>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
          
// // // // //           {/* Project Media */}
// // // // //           <div className="project-section">
// // // // //             <div className="section-header">
// // // // //               <h4 className="section-title">Project Media</h4>
// // // // //             </div>
            
// // // // //             {project.images && project.images.length > 0 ? (
// // // // //               <div className="media-gallery">
// // // // //                 <h5>Project Images</h5>
// // // // //                 <div className="gallery-main">
// // // // //                   <img 
// // // // //                     src={project.images[currentImageIndex]} 
// // // // //                     alt={`Project ${currentImageIndex + 1}`}
// // // // //                     className="main-image"
// // // // //                   />
// // // // //                   <button className="download-btn" onClick={() => downloadImage(project.images[currentImageIndex], currentImageIndex)}>
// // // // //                     <FaDownload /> Download Image
// // // // //                   </button>
// // // // //                   <div className="gallery-controls">
// // // // //                     <button className="gallery-btn" onClick={prevImage}>
// // // // //                       <FaChevronLeft />
// // // // //                     </button>
// // // // //                     <span>{currentImageIndex + 1} / {project.images.length}</span>
// // // // //                     <button className="gallery-btn" onClick={nextImage}>
// // // // //                       <FaChevronRight />
// // // // //                     </button>
// // // // //                   </div>
// // // // //                 </div>
                
// // // // //                 <div className="gallery-thumbnails">
// // // // //                   {project.images.map((image, index) => (
// // // // //                     <div 
// // // // //                       key={index} 
// // // // //                       className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
// // // // //                       onClick={() => setCurrentImageIndex(index)}
// // // // //                     >
// // // // //                       <img src={image} alt={`Thumbnail ${index + 1}`} />
// // // // //                     </div>
// // // // //                   ))}
// // // // //                 </div>
// // // // //               </div>
// // // // //             ) : (
// // // // //               <div className="no-media">
// // // // //                 <FaFileImage className="no-media-icon" />
// // // // //                 <p>No images uploaded for this project</p>
// // // // //               </div>
// // // // //             )}
            
// // // // //             {project.documents && project.documents.length > 0 ? (
// // // // //               <div className="documents-section">
// // // // //                 <h5>Supporting Documents</h5>
// // // // //                 <div className="document-list">
// // // // //                   {project.documents.map((doc, index) => (
// // // // //                     <div key={index} className="document-item">
// // // // //                       <FaFileAlt className="document-icon" />
// // // // //                       <div className="document-info">
// // // // //                         <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
// // // // //                         <div className="document-type">{doc.type || 'PDF Document'}</div>
// // // // //                       </div>
// // // // //                       <button className="download-btn" onClick={() => downloadDocument(doc.url, index)}>
// // // // //                         <FaDownload /> Download Document
// // // // //                       </button>
// // // // //                     </div>
// // // // //                   ))}
// // // // //                 </div>
// // // // //               </div>
// // // // //             ) : (
// // // // //               <div className="no-media">
// // // // //                 <FaFileAlt className="no-media-icon" />
// // // // //                 <p>No supporting documents uploaded for this project</p>
// // // // //               </div>
// // // // //             )}
// // // // //           </div>
          
// // // // //           {/* Admin Review Section */}
// // // // //           <div className="review-section">
// // // // //             <div className="section-header">
// // // // //               <h4 className="section-title">Admin Review</h4>
// // // // //             </div>
            
// // // // //             <div className="form-group">
// // // // //               <label htmlFor="adminNotes">Notes</label>
// // // // //               <textarea
// // // // //                 id="adminNotes"
// // // // //                 value={adminNotes}
// // // // //                 onChange={(e) => setAdminNotes(e.target.value)}
// // // // //                 rows={4}
// // // // //                 placeholder="Add your notes about this project..."
// // // // //               ></textarea>
// // // // //             </div>
            
// // // // //             <div className="review-actions">
// // // // //               <button 
// // // // //                 className="review-btn reject-btn"
// // // // //                 onClick={handleReject}
// // // // //                 disabled={isSubmitting}
// // // // //               >
// // // // //                 <FaTimesCircle /> Reject Project
// // // // //               </button>
              
// // // // //               <button 
// // // // //                 className="review-btn approve-btn"
// // // // //                 onClick={handleApprove}
// // // // //                 disabled={isSubmitting}
// // // // //               >
// // // // //                 <FaCheck /> Approve Project
// // // // //               </button>
// // // // //             </div>
            
// // // // //             <div className="info-box important">
// // // // //               <div className="info-icon">
// // // // //                 <FaExclamationTriangle />
// // // // //               </div>
// // // // //               <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default ProjectReviewModal;



// // // import React, { useState } from 'react';
// // // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaDownload } from 'react-icons/fa';
// // // import './ProjectReviewModal.css';

// // // const ProjectReviewModal = ({ project, onClose, onStatusUpdate, onActivateProject }) => {
// // //   const [adminNotes, setAdminNotes] = useState('');
// // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // //   const [currentImageIndex, setCurrentImageIndex] = useState(0);

// // //   const handleApprove = async () => {
// // //     setIsSubmitting(true);
// // //     try {
// // //       await onStatusUpdate(project._id, 'approved', adminNotes);
// // //     } finally {
// // //       setIsSubmitting(false);
// // //     }
// // //   };

// // //   const handleReject = async () => {
// // //     if (!adminNotes.trim()) {
// // //       alert('Please provide a reason for rejection');
// // //       return;
// // //     }
    
// // //     setIsSubmitting(true);
// // //     try {
// // //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// // //     } finally {
// // //       setIsSubmitting(false);
// // //     }
// // //   };

// // //   const handleActivate = async () => {
// // //     setIsSubmitting(true);
// // //     try {
// // //       await onActivateProject(project._id);
// // //       onClose();
// // //     } finally {
// // //       setIsSubmitting(false);
// // //     }
// // //   };

// // //   const formatCurrency = (amount) => {
// // //     return new Intl.NumberFormat('en-US', {
// // //       style: 'currency',
// // //       currency: 'USD',
// // //       minimumFractionDigits: 0,
// // //       maximumFractionDigits: 0,
// // //     }).format(amount);
// // //   };

// // //   const formatDate = (dateString) => {
// // //     return new Date(dateString).toLocaleDateString('en-US', {
// // //       year: 'numeric',
// // //       month: 'long',
// // //       day: 'numeric',
// // //     });
// // //   };

// // //   const nextImage = () => {
// // //     if (project.images && project.images.length > 0) {
// // //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
// // //     }
// // //   };

// // //   const prevImage = () => {
// // //     if (project.images && project.images.length > 0) {
// // //       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
// // //     }
// // //   };

// // //   const downloadImage = (imageUrl, index) => {
// // //     fetch(imageUrl)
// // //       .then(response => response.blob())
// // //       .then(blob => {
// // //         const url = window.URL.createObjectURL(blob);
// // //         const a = document.createElement('a');
// // //         a.style.display = 'none';
// // //         a.href = url;
// // //         a.download = `project-image-${index + 1}`;
// // //         document.body.appendChild(a);
// // //         a.click();
// // //         window.URL.revokeObjectURL(url);
// // //       })
// // //       .catch(() => alert('An error occurred while downloading the image.'));
// // //   };

// // //   const downloadDocument = (docUrl, index) => {
// // //     fetch(docUrl)
// // //       .then(response => response.blob())
// // //       .then(blob => {
// // //         const url = window.URL.createObjectURL(blob);
// // //         const a = document.createElement('a');
// // //         a.style.display = 'none';
// // //         a.href = url;
// // //         a.download = `project-document-${index + 1}`;
// // //         document.body.appendChild(a);
// // //         a.click();
// // //         window.URL.revokeObjectURL(url);
// // //       })
// // //       .catch(() => alert('An error occurred while downloading the document.'));
// // //   };

// // //   return (
// // //     <div className="project-review-modal-overlay" onClick={onClose}>
// // //       <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
// // //         <div className="modal-header">
// // //           <h2>Project Review</h2>
// // //           <button className="close-btn" onClick={onClose}>
// // //             <FaTimes />
// // //           </button>
// // //         </div>
        
// // //         <div className="modal-content">
// // //           {/* Project Title and Status */}
// // //           <div className="project-header">
// // //             <h3 className="project-title">{project.title}</h3>
// // //             <span className={`project-status status-${project.status}`}>
// // //               {project.status}
// // //             </span>
// // //           </div>
          
// // //           {/* Project Basic Info */}
// // //           <div className="project-section">
// // //             <div className="section-header">
// // //               <h4 className="section-title">Project Information</h4>
// // //             </div>
// // //             <div className="project-info-grid">
// // //               <div className="info-item">
// // //                 <div className="info-icon">
// // //                   <FaUser />
// // //                 </div>
// // //                 <div>
// // //                   <div className="info-label">Creator</div>
// // //                   <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// // //                   <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// // //                 </div>
// // //               </div>
              
// // //               <div className="info-item">
// // //                 <div className="info-icon">
// // //                   <FaTag />
// // //                 </div>
// // //                 <div>
// // //                   <div className="info-label">Category</div>
// // //                   <div className="info-value">{project.category}</div>
// // //                 </div>
// // //               </div>
              
// // //               <div className="info-item">
// // //                 <div className="info-icon">
// // //                   <FaCalendarAlt />
// // //                 </div>
// // //                 <div>
// // //                   <div className="info-label">Created</div>
// // //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// // //                 </div>
// // //               </div>
              
// // //               <div className="info-item">
// // //                 <div className="info-icon">
// // //                   <FaDollarSign />
// // //                 </div>
// // //                 <div>
// // //                   <div className="info-label">Funding Goal</div>
// // //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// // //                 </div>
// // //               </div>
// // //             </div>
            
// // //             <div className="project-dates">
// // //               <div className="date-item">
// // //                 <div className="date-label">Start Date</div>
// // //                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// // //               </div>
// // //               <div className="date-item">
// // //                 <div className="date-label">End Date</div>
// // //                 <div className="date-value">{formatDate(project.endDate)}</div>
// // //               </div>
// // //             </div>
// // //           </div>
          
// // //           {/* Project Description */}
// // //           <div className="project-section">
// // //             <div className="section-header">
// // //               <h4 className="section-title">Project Description</h4>
// // //             </div>
// // //             <div className="description-container">
// // //               <p>{project.description || 'No description provided'}</p>
// // //             </div>
// // //           </div>
          
// // //           {/* Funding Details */}
// // //           <div className="project-section">
// // //             <div className="section-header">
// // //               <h4 className="section-title">Funding Details</h4>
// // //             </div>
// // //             <div className="funding-details">
// // //               <div className="funding-item">
// // //                 <div className="funding-label">Funding Goal</div>
// // //                 <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// // //               </div>
              
// // //               <div className="funding-item">
// // //                 <div className="funding-label">Campaign Duration</div>
// // //                 <div className="funding-value">
// // //                   {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
// // //                 </div>
// // //               </div>
// // //             </div>
            
// // //             <div className="funding-visual">
// // //               <div className="funding-bar">
// // //                 <div className="funding-progress" style={{ width: '0%' }}></div>
// // //               </div>
// // //               <div className="funding-labels">
// // //                 <span>$0</span>
// // //                 <span>{formatCurrency(project.fundingGoal)}</span>
// // //               </div>
// // //             </div>
// // //           </div>
          
// // //           {/* Project Media */}
// // //           <div className="project-section">
// // //             <div className="section-header">
// // //               <h4 className="section-title">Project Media</h4>
// // //             </div>
            
// // //             {project.images && project.images.length > 0 ? (
// // //               <div className="media-gallery">
// // //                 <h5>Project Images</h5>
// // //                 <div className="gallery-main">
// // //                   <img 
// // //                     src={project.images[currentImageIndex]} 
// // //                     alt={`Project ${currentImageIndex + 1}`}
// // //                     className="main-image"
// // //                   />
// // //                   <button className="download-btn" onClick={() => downloadImage(project.images[currentImageIndex], currentImageIndex)}>
// // //                     <FaDownload /> Download Image
// // //                   </button>
// // //                   <div className="gallery-controls">
// // //                     <button className="gallery-btn" onClick={prevImage}>
// // //                       <FaChevronLeft />
// // //                     </button>
// // //                     <span>{currentImageIndex + 1} / {project.images.length}</span>
// // //                     <button className="gallery-btn" onClick={nextImage}>
// // //                       <FaChevronRight />
// // //                     </button>
// // //                   </div>
// // //                 </div>
                
// // //                 <div className="gallery-thumbnails">
// // //                   {project.images.map((image, index) => (
// // //                     <div 
// // //                       key={index} 
// // //                       className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
// // //                       onClick={() => setCurrentImageIndex(index)}
// // //                     >
// // //                       <img src={image} alt={`Thumbnail ${index + 1}`} />
// // //                     </div>
// // //                   ))}
// // //                 </div>
// // //               </div>
// // //             ) : (
// // //               <div className="no-media">
// // //                 <FaFileImage className="no-media-icon" />
// // //                 <p>No images uploaded for this project</p>
// // //               </div>
// // //             )}
            
// // //             {project.documents && project.documents.length > 0 ? (
// // //               <div className="documents-section">
// // //                 <h5>Supporting Documents</h5>
// // //                 <div className="document-list">
// // //                   {project.documents.map((doc, index) => (
// // //                     <div key={index} className="document-item">
// // //                       <FaFileAlt className="document-icon" />
// // //                       <div className="document-info">
// // //                         <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
// // //                         <div className="document-type">{doc.type || 'PDF Document'}</div>
// // //                       </div>
// // //                       <button className="download-btn" onClick={() => downloadDocument(doc.url, index)}>
// // //                         <FaDownload /> Download Document
// // //                       </button>
// // //                     </div>
// // //                   ))}
// // //                 </div>
// // //               </div>
// // //             ) : (
// // //               <div className="no-media">
// // //                 <FaFileAlt className="no-media-icon" />
// // //                 <p>No supporting documents uploaded for this project</p>
// // //               </div>
// // //             )}
// // //           </div>
          
// // //           {/* Rejection Reason (if already rejected) */}
// // //           {project.status === 'rejected' && project.adminNotes && (
// // //             <div className="project-section rejection-section">
// // //               <div className="section-header">
// // //                 <h4 className="section-title">Rejection Reason</h4>
// // //               </div>
// // //               <div className="rejection-reason">
// // //                 <div className="rejection-icon">
// // //                   <FaExclamationTriangle />
// // //                 </div>
// // //                 <div className="rejection-text">
// // //                   {project.adminNotes}
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           )}
          
// // //           {/* Admin Review Section */}
// // //           {project.status === 'pending' && (
// // //             <div className="review-section">
// // //               <div className="section-header">
// // //                 <h4 className="section-title">Admin Review</h4>
// // //               </div>
              
// // //               <div className="form-group">
// // //                 <label htmlFor="adminNotes">Notes</label>
// // //                 <textarea
// // //                   id="adminNotes"
// // //                   value={adminNotes}
// // //                   onChange={(e) => setAdminNotes(e.target.value)}
// // //                   rows={4}
// // //                   placeholder="Add your notes about this project..."
// // //                 ></textarea>
// // //               </div>
              
// // //               <div className="review-actions">
// // //                 <button 
// // //                   className="review-btn reject-btn"
// // //                   onClick={handleReject}
// // //                   disabled={isSubmitting}
// // //                 >
// // //                   <FaTimesCircle /> {isSubmitting ? 'Rejecting...' : 'Reject Project'}
// // //                 </button>
                
// // //                 <button 
// // //                   className="review-btn approve-btn"
// // //                   onClick={handleApprove}
// // //                   disabled={isSubmitting}
// // //                 >
// // //                   <FaCheck /> {isSubmitting ? 'Approving...' : 'Approve Project'}
// // //                 </button>
// // //               </div>
              
// // //               <div className="info-box important">
// // //                 <div className="info-icon">
// // //                   <FaExclamationTriangle />
// // //                 </div>
// // //                 <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
// // //               </div>
// // //             </div>
// // //           )}
          
// // //           {/* Activation Section (for approved projects) */}
// // //           {project.status === 'approved' && (
// // //             <div className="review-section">
// // //               <div className="section-header">
// // //                 <h4 className="section-title">Project Activation</h4>
// // //               </div>
              
// // //               <div className="info-box">
// // //                 <div className="info-icon">
// // //                   <FaInfoCircle />
// // //                 </div>
// // //                 <p>This project is approved but not yet active. Activate it when the first milestone is completed or submitted.</p>
// // //               </div>
              
// // //               <div className="review-actions">
// // //                 <button 
// // //                   className="review-btn activate-btn"
// // //                   onClick={handleActivate}
// // //                   disabled={isSubmitting}
// // //                 >
// // //                   <FaCheck /> {isSubmitting ? 'Activating...' : 'Activate Project'}
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default ProjectReviewModal;



// // import React, { useState } from 'react';
// // import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaDownload } from 'react-icons/fa';
// // import './ProjectReviewModal.css';

// // const ProjectReviewModal = ({ project, onClose, onStatusUpdate, onActivateProject }) => {
// //   const [adminNotes, setAdminNotes] = useState('');
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [currentImageIndex, setCurrentImageIndex] = useState(0);

// //   const handleApprove = async () => {
// //     setIsSubmitting(true);
// //     try {
// //       await onStatusUpdate(project._id, 'approved', adminNotes);
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   const handleReject = async () => {
// //     if (!adminNotes.trim()) {
// //       alert('Please provide a reason for rejection');
// //       return;
// //     }
    
// //     setIsSubmitting(true);
// //     try {
// //       await onStatusUpdate(project._id, 'rejected', adminNotes);
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   const handleActivate = async () => {
// //     setIsSubmitting(true);
// //     try {
// //       await onActivateProject(project._id);
// //       onClose();
// //     } finally {
// //       setIsSubmitting(false);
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
// //       month: 'long',
// //       day: 'numeric',
// //     });
// //   };

// //   const nextImage = () => {
// //     if (project.images && project.images.length > 0) {
// //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
// //     }
// //   };

// //   const prevImage = () => {
// //     if (project.images && project.images.length > 0) {
// //       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
// //     }
// //   };

// //   const downloadImage = (imageUrl, index) => {
// //     fetch(imageUrl)
// //       .then(response => response.blob())
// //       .then(blob => {
// //         const url = window.URL.createObjectURL(blob);
// //         const a = document.createElement('a');
// //         a.style.display = 'none';
// //         a.href = url;
// //         a.download = `project-image-${index + 1}`;
// //         document.body.appendChild(a);
// //         a.click();
// //         window.URL.revokeObjectURL(url);
// //       })
// //       .catch(() => alert('An error occurred while downloading the image.'));
// //   };

// //   const downloadDocument = (docUrl, index) => {
// //     fetch(docUrl)
// //       .then(response => response.blob())
// //       .then(blob => {
// //         const url = window.URL.createObjectURL(blob);
// //         const a = document.createElement('a');
// //         a.style.display = 'none';
// //         a.href = url;
// //         a.download = `project-document-${index + 1}`;
// //         document.body.appendChild(a);
// //         a.click();
// //         window.URL.revokeObjectURL(url);
// //       })
// //       .catch(() => alert('An error occurred while downloading the document.'));
// //   };

// //   return (
// //     <div className="project-review-modal-overlay" onClick={onClose}>
// //       <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
// //         <div className="modal-header">
// //           <h2>Project Review</h2>
// //           <button className="close-btn" onClick={onClose}>
// //             <FaTimes />
// //           </button>
// //         </div>
        
// //         <div className="modal-content">
// //           {/* Project Title and Status */}
// //           <div className="project-header">
// //             <h3 className="project-title">{project.title}</h3>
// //             <span className={`project-status status-${project.status}`}>
// //               {project.status}
// //             </span>
// //           </div>
          
// //           {/* Project Basic Info */}
// //           <div className="project-section">
// //             <div className="section-header">
// //               <h4 className="section-title">Project Information</h4>
// //             </div>
// //             <div className="project-info-grid">
// //               <div className="info-item">
// //                 <div className="info-icon">
// //                   <FaUser />
// //                 </div>
// //                 <div>
// //                   <div className="info-label">Creator</div>
// //                   <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
// //                   <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
// //                 </div>
// //               </div>
              
// //               <div className="info-item">
// //                 <div className="info-icon">
// //                   <FaTag />
// //                 </div>
// //                 <div>
// //                   <div className="info-label">Category</div>
// //                   <div className="info-value">{project.category}</div>
// //                 </div>
// //               </div>
              
// //               <div className="info-item">
// //                 <div className="info-icon">
// //                   <FaCalendarAlt />
// //                 </div>
// //                 <div>
// //                   <div className="info-label">Created</div>
// //                   <div className="info-value">{formatDate(project.createdAt)}</div>
// //                 </div>
// //               </div>
              
// //               <div className="info-item">
// //                 <div className="info-icon">
// //                   <FaDollarSign />
// //                 </div>
// //                 <div>
// //                   <div className="info-label">Funding Goal</div>
// //                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
// //                 </div>
// //               </div>
// //             </div>
            
// //             <div className="project-dates">
// //               <div className="date-item">
// //                 <div className="date-label">Start Date</div>
// //                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
// //               </div>
// //               <div className="date-item">
// //                 <div className="date-label">End Date</div>
// //                 <div className="date-value">{formatDate(project.endDate)}</div>
// //               </div>
// //             </div>
// //           </div>
          
// //           {/* Project Description */}
// //           <div className="project-section">
// //             <div className="section-header">
// //               <h4 className="section-title">Project Description</h4>
// //             </div>
// //             <div className="description-container">
// //               <p>{project.description || 'No description provided'}</p>
// //             </div>
// //           </div>
          
// //           {/* Funding Details */}
// //           <div className="project-section">
// //             <div className="section-header">
// //               <h4 className="section-title">Funding Details</h4>
// //             </div>
// //             <div className="funding-details">
// //               <div className="funding-item">
// //                 <div className="funding-label">Funding Goal</div>
// //                 <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
// //               </div>
              
// //               <div className="funding-item">
// //                 <div className="funding-label">Campaign Duration</div>
// //                 <div className="funding-value">
// //                   {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
// //                 </div>
// //               </div>
// //             </div>
            
// //             <div className="funding-visual">
// //               <div className="funding-bar">
// //                 <div className="funding-progress" style={{ width: '0%' }}></div>
// //               </div>
// //               <div className="funding-labels">
// //                 <span>$0</span>
// //                 <span>{formatCurrency(project.fundingGoal)}</span>
// //               </div>
// //             </div>
// //           </div>
          
// //           {/* Project Media */}
// //           <div className="project-section">
// //             <div className="section-header">
// //               <h4 className="section-title">Project Media</h4>
// //             </div>
            
// //             {project.images && project.images.length > 0 ? (
// //               <div className="media-gallery">
// //                 <h5>Project Images</h5>
// //                 <div className="gallery-main">
// //                   <img 
// //                     src={project.images[currentImageIndex]} 
// //                     alt={`Project ${currentImageIndex + 1}`}
// //                     className="main-image"
// //                   />
// //                   <button className="download-btn" onClick={() => downloadImage(project.images[currentImageIndex], currentImageIndex)}>
// //                     <FaDownload /> Download Image
// //                   </button>
// //                   <div className="gallery-controls">
// //                     <button className="gallery-btn" onClick={prevImage}>
// //                       <FaChevronLeft />
// //                     </button>
// //                     <span>{currentImageIndex + 1} / {project.images.length}</span>
// //                     <button className="gallery-btn" onClick={nextImage}>
// //                       <FaChevronRight />
// //                     </button>
// //                   </div>
// //                 </div>
                
// //                 <div className="gallery-thumbnails">
// //                   {project.images.map((image, index) => (
// //                     <div 
// //                       key={index} 
// //                       className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
// //                       onClick={() => setCurrentImageIndex(index)}
// //                     >
// //                       <img src={image} alt={`Thumbnail ${index + 1}`} />
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //             ) : (
// //               <div className="no-media">
// //                 <FaFileImage className="no-media-icon" />
// //                 <p>No images uploaded for this project</p>
// //               </div>
// //             )}
            
// //             {project.documents && project.documents.length > 0 ? (
// //               <div className="documents-section">
// //                 <h5>Supporting Documents</h5>
// //                 <div className="document-list">
// //                   {project.documents.map((doc, index) => (
// //                     <div key={index} className="document-item">
// //                       <FaFileAlt className="document-icon" />
// //                       <div className="document-info">
// //                         <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
// //                         <div className="document-type">{doc.type || 'PDF Document'}</div>
// //                       </div>
// //                       <button className="download-btn" onClick={() => downloadDocument(doc.url, index)}>
// //                         <FaDownload /> Download Document
// //                       </button>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //             ) : (
// //               <div className="no-media">
// //                 <FaFileAlt className="no-media-icon" />
// //                 <p>No supporting documents uploaded for this project</p>
// //               </div>
// //             )}
// //           </div>
          
// //           {/* Rejection Reason (if already rejected) */}
// //           {project.status === 'rejected' && project.adminNotes && (
// //             <div className="project-section rejection-section">
// //               <div className="section-header">
// //                 <h4 className="section-title">Rejection Reason</h4>
// //               </div>
// //               <div className="rejection-reason">
// //                 <div className="rejection-icon">
// //                   <FaExclamationTriangle />
// //                 </div>
// //                 <div className="rejection-text">
// //                   {project.adminNotes}
// //                 </div>
// //               </div>
// //             </div>
// //           )}
          
// //           {/* Admin Review Section */}
// //           {project.status === 'pending' && (
// //             <div className="review-section">
// //               <div className="section-header">
// //                 <h4 className="section-title">Admin Review</h4>
// //               </div>
              
// //               <div className="form-group">
// //                 <label htmlFor="adminNotes">Notes</label>
// //                 <textarea
// //                   id="adminNotes"
// //                   value={adminNotes}
// //                   onChange={(e) => setAdminNotes(e.target.value)}
// //                   rows={4}
// //                   placeholder="Add your notes about this project..."
// //                 ></textarea>
// //               </div>
              
// //               <div className="review-actions">
// //                 <button 
// //                   className="review-btn reject-btn"
// //                   onClick={handleReject}
// //                   disabled={isSubmitting}
// //                 >
// //                   <FaTimesCircle /> {isSubmitting ? 'Rejecting...' : 'Reject Project'}
// //                 </button>
                
// //                 <button 
// //                   className="review-btn approve-btn"
// //                   onClick={handleApprove}
// //                   disabled={isSubmitting}
// //                 >
// //                   <FaCheck /> {isSubmitting ? 'Approving...' : 'Approve Project'}
// //                 </button>
// //               </div>
              
// //               <div className="info-box important">
// //                 <div className="info-icon">
// //                   <FaExclamationTriangle />
// //                 </div>
// //                 <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
// //               </div>
// //             </div>
// //           )}
          
// //           {/* Activation Section (for approved projects) */}
// //           {project.status === 'approved' && (
// //             <div className="review-section">
// //               <div className="section-header">
// //                 <h4 className="section-title">Project Activation</h4>
// //               </div>
              
// //               <div className="info-box">
// //                 <div className="info-icon">
// //                   <FaInfoCircle />
// //                 </div>
// //                 <p>This project is approved but not yet active. Activate it when the first milestone is completed or submitted.</p>
// //               </div>
              
// //               <div className="review-actions">
// //                 <button 
// //                   className="review-btn activate-btn"
// //                   onClick={handleActivate}
// //                   disabled={isSubmitting}
// //                 >
// //                   <FaCheck /> {isSubmitting ? 'Activating...' : 'Activate Project'}
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ProjectReviewModal;






// import React, { useState } from 'react';
// import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaDownload } from 'react-icons/fa';
// import './ProjectReviewModal.css';

// const ProjectReviewModal = ({ project, onClose, onStatusUpdate, onActivateProject }) => {
//   const [adminNotes, setAdminNotes] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   const handleApprove = async () => {
//     setIsSubmitting(true);
//     try {
//       await onStatusUpdate(project._id, 'approved', adminNotes);
//       onClose();
//     } catch (error) {
//       console.error('Error approving project:', error);
//       setIsSubmitting(false);
//     }
//   };

//   const handleReject = async () => {
//     if (!adminNotes.trim()) {
//       alert('Please provide a reason for rejection');
//       return;
//     }
    
//     setIsSubmitting(true);
//     try {
//       await onStatusUpdate(project._id, 'rejected', adminNotes);
//       onClose();
//     } catch (error) {
//       console.error('Error rejecting project:', error);
//       setIsSubmitting(false);
//     }
//   };

//   const handleActivate = async () => {
//     setIsSubmitting(true);
//     try {
//       await onActivateProject(project._id);
//       onClose();
//     } catch (error) {
//       console.error('Error activating project:', error);
//       setIsSubmitting(false);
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
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   const nextImage = () => {
//     if (project.images && project.images.length > 0) {
//       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
//     }
//   };

//   const prevImage = () => {
//     if (project.images && project.images.length > 0) {
//       setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
//     }
//   };

//   const downloadImage = (imageUrl, index) => {
//     fetch(imageUrl)
//       .then(response => response.blob())
//       .then(blob => {
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.style.display = 'none';
//         a.href = url;
//         a.download = `project-image-${index + 1}`;
//         document.body.appendChild(a);
//         a.click();
//         window.URL.revokeObjectURL(url);
//       })
//       .catch(() => alert('An error occurred while downloading the image.'));
//   };

//   const downloadDocument = (docUrl, index) => {
//     fetch(docUrl)
//       .then(response => response.blob())
//       .then(blob => {
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.style.display = 'none';
//         a.href = url;
//         a.download = `project-document-${index + 1}`;
//         document.body.appendChild(a);
//         a.click();
//         window.URL.revokeObjectURL(url);
//       })
//       .catch(() => alert('An error occurred while downloading the document.'));
//   };

//   return (
//     <div className="project-review-modal-overlay" onClick={onClose}>
//       <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="modal-header">
//           <h2>Project Review</h2>
//           <button className="close-btn" onClick={onClose}>
//             <FaTimes />
//           </button>
//         </div>
        
//         <div className="modal-content">
//           {/* Project Title and Status */}
//           <div className="project-header">
//             <h3 className="project-title">{project.title}</h3>
//             <span className={`project-status status-${project.status}`}>
//               {project.status}
//             </span>
//           </div>
          
//           {/* Project Basic Info */}
//           <div className="project-section">
//             <div className="section-header">
//               <h4 className="section-title">Project Information</h4>
//             </div>
//             <div className="project-info-grid">
//               <div className="info-item">
//                 <div className="info-icon">
//                   <FaUser />
//                 </div>
//                 <div>
//                   <div className="info-label">Creator</div>
//                   <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
//                   <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
//                 </div>
//               </div>
              
//               <div className="info-item">
//                 <div className="info-icon">
//                   <FaTag />
//                 </div>
//                 <div>
//                   <div className="info-label">Category</div>
//                   <div className="info-value">{project.category}</div>
//                 </div>
//               </div>
              
//               <div className="info-item">
//                 <div className="info-icon">
//                   <FaCalendarAlt />
//                 </div>
//                 <div>
//                   <div className="info-label">Created</div>
//                   <div className="info-value">{formatDate(project.createdAt)}</div>
//                 </div>
//               </div>
              
//               <div className="info-item">
//                 <div className="info-icon">
//                   <FaDollarSign />
//                 </div>
//                 <div>
//                   <div className="info-label">Funding Goal</div>
//                   <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="project-dates">
//               <div className="date-item">
//                 <div className="date-label">Start Date</div>
//                 <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
//               </div>
//               <div className="date-item">
//                 <div className="date-label">End Date</div>
//                 <div className="date-value">{formatDate(project.endDate)}</div>
//               </div>
//             </div>
//           </div>
          
//           {/* Project Description */}
//           <div className="project-section">
//             <div className="section-header">
//               <h4 className="section-title">Project Description</h4>
//             </div>
//             <div className="description-container">
//               <p>{project.description || 'No description provided'}</p>
//             </div>
//           </div>
          
//           {/* Funding Details */}
//           <div className="project-section">
//             <div className="section-header">
//               <h4 className="section-title">Funding Details</h4>
//             </div>
//             <div className="funding-details">
//               <div className="funding-item">
//                 <div className="funding-label">Funding Goal</div>
//                 <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
//               </div>
              
//               <div className="funding-item">
//                 <div className="funding-label">Campaign Duration</div>
//                 <div className="funding-value">
//                   {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
//                 </div>
//               </div>
//             </div>
            
//             <div className="funding-visual">
//               <div className="funding-bar">
//                 <div className="funding-progress" style={{ width: '0%' }}></div>
//               </div>
//               <div className="funding-labels">
//                 <span>$0</span>
//                 <span>{formatCurrency(project.fundingGoal)}</span>
//               </div>
//             </div>
//           </div>
          
//           {/* Project Media */}
//           <div className="project-section">
//             <div className="section-header">
//               <h4 className="section-title">Project Media</h4>
//             </div>
            
//             {project.images && project.images.length > 0 ? (
//               <div className="media-gallery">
//                 <h5>Project Images</h5>
//                 <div className="gallery-main">
//                   <img 
//                     src={project.images[currentImageIndex]} 
//                     alt={`Project ${currentImageIndex + 1}`}
//                     className="main-image"
//                   />
//                   <button className="download-btn" onClick={() => downloadImage(project.images[currentImageIndex], currentImageIndex)}>
//                     <FaDownload /> Download Image
//                   </button>
//                   <div className="gallery-controls">
//                     <button className="gallery-btn" onClick={prevImage}>
//                       <FaChevronLeft />
//                     </button>
//                     <span>{currentImageIndex + 1} / {project.images.length}</span>
//                     <button className="gallery-btn" onClick={nextImage}>
//                       <FaChevronRight />
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="gallery-thumbnails">
//                   {project.images.map((image, index) => (
//                     <div 
//                       key={index} 
//                       className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
//                       onClick={() => setCurrentImageIndex(index)}
//                     >
//                       <img src={image} alt={`Thumbnail ${index + 1}`} />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <div className="no-media">
//                 <FaFileImage className="no-media-icon" />
//                 <p>No images uploaded for this project</p>
//               </div>
//             )}
            
//             {project.documents && project.documents.length > 0 ? (
//               <div className="documents-section">
//                 <h5>Supporting Documents</h5>
//                 <div className="document-list">
//                   {project.documents.map((doc, index) => (
//                     <div key={index} className="document-item">
//                       <FaFileAlt className="document-icon" />
//                       <div className="document-info">
//                         <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
//                         <div className="document-type">{doc.type || 'PDF Document'}</div>
//                       </div>
//                       <button className="download-btn" onClick={() => downloadDocument(doc.url, index)}>
//                         <FaDownload /> Download Document
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <div className="no-media">
//                 <FaFileAlt className="no-media-icon" />
//                 <p>No supporting documents uploaded for this project</p>
//               </div>
//             )}
//           </div>
          
//           {/* Rejection Reason (if already rejected) */}
//           {project.status === 'rejected' && project.adminNotes && (
//             <div className="project-section rejection-section">
//               <div className="section-header">
//                 <h4 className="section-title">Rejection Reason</h4>
//               </div>
//               <div className="rejection-reason">
//                 <div className="rejection-icon">
//                   <FaExclamationTriangle />
//                 </div>
//                 <div className="rejection-text">
//                   {project.adminNotes}
//                 </div>
//               </div>
//             </div>
//           )}
          
//           {/* Admin Review Section */}
//           {project.status === 'pending' && (
//             <div className="review-section">
//               <div className="section-header">
//                 <h4 className="section-title">Admin Review</h4>
//               </div>
              
//               <div className="form-group">
//                 <label htmlFor="adminNotes">Notes</label>
//                 <textarea
//                   id="adminNotes"
//                   value={adminNotes}
//                   onChange={(e) => setAdminNotes(e.target.value)}
//                   rows={4}
//                   placeholder="Add your notes about this project..."
//                 ></textarea>
//               </div>
              
//               <div className="review-actions">
//                 <button 
//                   className="review-btn reject-btn"
//                   onClick={handleReject}
//                   disabled={isSubmitting}
//                 >
//                   <FaTimesCircle /> {isSubmitting ? 'Rejecting...' : 'Reject Project'}
//                 </button>
                
//                 <button 
//                   className="review-btn approve-btn"
//                   onClick={handleApprove}
//                   disabled={isSubmitting}
//                 >
//                   <FaCheck /> {isSubmitting ? 'Approving...' : 'Approve Project'}
//                 </button>
//               </div>
              
//               <div className="info-box important">
//                 <div className="info-icon">
//                   <FaExclamationTriangle />
//                 </div>
//                 <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
//               </div>
//             </div>
//           )}
          
//           {/* Activation Section (for approved projects) */}
//           {project.status === 'approved' && (
//             <div className="review-section">
//               <div className="section-header">
//                 <h4 className="section-title">Project Activation</h4>
//               </div>
              
//               <div className="info-box">
//                 <div className="info-icon">
//                   <FaInfoCircle />
//                 </div>
//                 <p>This project is approved but not yet active. Activate it when the first milestone is completed or submitted.</p>
//               </div>
              
//               <div className="review-actions">
//                 <button 
//                   className="review-btn activate-btn"
//                   onClick={handleActivate}
//                   disabled={isSubmitting}
//                 >
//                   <FaCheck /> {isSubmitting ? 'Activating...' : 'Activate Project'}
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectReviewModal;



import React, { useState } from 'react';
import { FaTimes, FaCheck, FaTimesCircle, FaUser, FaCalendarAlt, FaDollarSign, FaTag, FaFileImage, FaFileAlt, FaInfoCircle, FaExclamationTriangle, FaChevronLeft, FaChevronRight, FaDownload } from 'react-icons/fa';
import './ProjectReviewModal.css';

// UPDATED: Props mein onDistributeProfits add kiya
const ProjectReviewModal = ({ project, onClose, onStatusUpdate, onActivateProject, onDistributeProfits }) => {
  const [adminNotes, setAdminNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleApprove = async () => {
    setIsSubmitting(true);
    try {
      await onStatusUpdate(project._id, 'approved', adminNotes);
      onClose();
    } catch (error) {
      console.error('Error approving project:', error);
      setIsSubmitting(false);
    }
  };

  const handleReject = async () => {
    if (!adminNotes.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await onStatusUpdate(project._id, 'rejected', adminNotes);
      onClose();
    } catch (error) {
      console.error('Error rejecting project:', error);
      setIsSubmitting(false);
    }
  };

  const handleActivate = async () => {
    setIsSubmitting(true);
    try {
      await onActivateProject(project._id);
      onClose();
    } catch (error) {
      console.error('Error activating project:', error);
      setIsSubmitting(false);
    }
  };

  // UPDATED: Handle Distribute Profits
  const handleDistributeProfits = async () => {
    setIsSubmitting(true);
    try {
      // Admin dashboard mein bana hua function call ho raha hai
      await onDistributeProfits(project);
      onClose(); // Modal band karein
    } catch (error) {
      console.error('Error distributing profits:', error);
      setIsSubmitting(false);
    }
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
      month: 'long',
      day: 'numeric',
    });
  };

  const nextImage = () => {
    if (project.images && project.images.length > 0) {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length);
    }
  };

  const prevImage = () => {
    if (project.images && project.images.length > 0) {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.images.length) % project.images.length);
    }
  };

  const downloadImage = (imageUrl, index) => {
    fetch(imageUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `project-image-${index + 1}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch(() => alert('An error occurred while downloading the image.'));
  };

  const downloadDocument = (docUrl, index) => {
    fetch(docUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `project-document-${index + 1}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch(() => alert('An error occurred while downloading the document.'));
  };

  return (
    <div className="project-review-modal-overlay" onClick={onClose}>
      <div className="project-review-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Project Review</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <div className="modal-content">
          {/* Project Title and Status */}
          <div className="project-header">
            <h3 className="project-title">{project.title}</h3>
            <span className={`project-status status-${project.status}`}>
              {project.status}
            </span>
          </div>
          
          {/* Project Basic Info */}
          <div className="project-section">
            <div className="section-header">
              <h4 className="section-title">Project Information</h4>
            </div>
            <div className="project-info-grid">
              <div className="info-item">
                <div className="info-icon">
                  <FaUser />
                </div>
                <div>
                  <div className="info-label">Creator</div>
                  <div className="info-value">{project.creatorId?.name || 'Unknown'}</div>
                  <div className="info-subvalue">{project.creatorId?.email || 'No email'}</div>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <FaTag />
                </div>
                <div>
                  <div className="info-label">Category</div>
                  <div className="info-value">{project.category}</div>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <FaCalendarAlt />
                </div>
                <div>
                  <div className="info-label">Created</div>
                  <div className="info-value">{formatDate(project.createdAt)}</div>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <FaDollarSign />
                </div>
                <div>
                  <div className="info-label">Funding Goal</div>
                  <div className="info-value">{formatCurrency(project.fundingGoal)}</div>
                </div>
              </div>
            </div>
            
            <div className="project-dates">
              <div className="date-item">
                <div className="date-label">Start Date</div>
                <div className="date-value">{formatDate(project.startDate || project.createdAt)}</div>
              </div>
              <div className="date-item">
                <div className="date-label">End Date</div>
                <div className="date-value">{formatDate(project.endDate)}</div>
              </div>
            </div>
          </div>
          
          {/* Project Description */}
          <div className="project-section">
            <div className="section-header">
              <h4 className="section-title">Project Description</h4>
            </div>
            <div className="description-container">
              <p>{project.description || 'No description provided'}</p>
            </div>
          </div>
          
          {/* Funding Details */}
          <div className="project-section">
            <div className="section-header">
              <h4 className="section-title">Funding Details</h4>
            </div>
            <div className="funding-details">
              <div className="funding-item">
                <div className="funding-label">Funding Goal</div>
                <div className="funding-value">{formatCurrency(project.fundingGoal)}</div>
              </div>
              
              <div className="funding-item">
                <div className="funding-label">Campaign Duration</div>
                <div className="funding-value">
                  {Math.ceil((new Date(project.endDate) - new Date(project.startDate || project.createdAt)) / (1000 * 60 * 60 * 24))} days
                </div>
              </div>
            </div>
            
            <div className="funding-visual">
              <div className="funding-bar">
                <div className="funding-progress" style={{ width: '0%' }}></div>
              </div>
              <div className="funding-labels">
                <span>$0</span>
                <span>{formatCurrency(project.fundingGoal)}</span>
              </div>
            </div>
          </div>
          
          {/* Project Media */}
          <div className="project-section">
            <div className="section-header">
              <h4 className="section-title">Project Media</h4>
            </div>
            
            {project.images && project.images.length > 0 ? (
              <div className="media-gallery">
                <h5>Project Images</h5>
                <div className="gallery-main">
                  <img 
                    src={project.images[currentImageIndex]} 
                    alt={`Project ${currentImageIndex + 1}`}
                    className="main-image"
                  />
                  <button className="download-btn" onClick={() => downloadImage(project.images[currentImageIndex], currentImageIndex)}>
                    <FaDownload /> Download Image
                  </button>
                  <div className="gallery-controls">
                    <button className="gallery-btn" onClick={prevImage}>
                      <FaChevronLeft />
                    </button>
                    <span>{currentImageIndex + 1} / {project.images.length}</span>
                    <button className="gallery-btn" onClick={nextImage}>
                      <FaChevronRight />
                    </button>
                  </div>
                </div>
                
                <div className="gallery-thumbnails">
                  {project.images.map((image, index) => (
                    <div 
                      key={index} 
                      className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                      onClick={() => setCurrentImageIndex(index)}
                    >
                      <img src={image} alt={`Thumbnail ${index + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="no-media">
                <FaFileImage className="no-media-icon" />
                <p>No images uploaded for this project</p>
              </div>
            )}
            
            {project.documents && project.documents.length > 0 ? (
              <div className="documents-section">
                <h5>Supporting Documents</h5>
                <div className="document-list">
                  {project.documents.map((doc, index) => (
                    <div key={index} className="document-item">
                      <FaFileAlt className="document-icon" />
                      <div className="document-info">
                        <div className="document-name">{doc.name || `Document ${index + 1}`}</div>
                        <div className="document-type">{doc.type || 'PDF Document'}</div>
                      </div>
                      <button className="download-btn" onClick={() => downloadDocument(doc.url, index)}>
                        <FaDownload /> Download Document
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="no-media">
                <FaFileAlt className="no-media-icon" />
                <p>No supporting documents uploaded for this project</p>
              </div>
            )}
          </div>
          
          {/* Rejection Reason (if already rejected) */}
          {project.status === 'rejected' && project.adminNotes && (
            <div className="project-section rejection-section">
              <div className="section-header">
                <h4 className="section-title">Rejection Reason</h4>
              </div>
              <div className="rejection-reason">
                <div className="rejection-icon">
                  <FaExclamationTriangle />
                </div>
                <div className="rejection-text">
                  {project.adminNotes}
                </div>
              </div>
            </div>
          )}
          
          {/* Admin Review Section (Pending) */}
          {project.status === 'pending' && (
            <div className="review-section">
              <div className="section-header">
                <h4 className="section-title">Admin Review</h4>
              </div>
              
              <div className="form-group">
                <label htmlFor="adminNotes">Notes</label>
                <textarea
                  id="adminNotes"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  rows={4}
                  placeholder="Add your notes about this project..."
                ></textarea>
              </div>
              
              <div className="review-actions">
                <button 
                  className="review-btn reject-btn"
                  onClick={handleReject}
                  disabled={isSubmitting}
                >
                  <FaTimesCircle /> {isSubmitting ? 'Rejecting...' : 'Reject Project'}
                </button>
                
                <button 
                  className="review-btn approve-btn"
                  onClick={handleApprove}
                  disabled={isSubmitting}
                >
                  <FaCheck /> {isSubmitting ? 'Approving...' : 'Approve Project'}
                </button>
              </div>
              
              <div className="info-box important">
                <div className="info-icon">
                  <FaExclamationTriangle />
                </div>
                <p>Once you approve or reject this project, the creator will be notified of your decision.</p>
              </div>
            </div>
          )}
          
          {/* Activation Section (for approved projects) */}
          {project.status === 'approved' && (
            <div className="review-section">
              <div className="section-header">
                <h4 className="section-title">Project Activation</h4>
              </div>
              
              <div className="info-box">
                <div className="info-icon">
                  <FaInfoCircle />
                </div>
                <p>This project is approved but not yet active. Activate it when the first milestone is completed or submitted.</p>
              </div>
              
              <div className="review-actions">
                <button 
                  className="review-btn activate-btn"
                  onClick={handleActivate}
                  disabled={isSubmitting}
                >
                  <FaCheck /> {isSubmitting ? 'Activating...' : 'Activate Project'}
                </button>
              </div>
            </div>
          )}

          {/* UPDATED: Profit Distribution Section (for completed projects) */}
          {project.status === 'completed' && (
            <div className="review-section">
              <div className="section-header">
                <h4 className="section-title">Profit Distribution</h4>
              </div>
              
              <div className="info-box">
                <div className="info-icon">
                  <FaDollarSign />
                </div>
                <p>
                  Project is successfully completed. Distribute profits to investors and creator based on total revenue generated.
                  <br/>
                  <small style={{color: '#666', marginTop: '5px'}}>
                    Note: Creator has already received milestone funds. This distributes the <strong>Profit Share</strong> from revenue.
                  </small>
                </p>
              </div>
              
              <div className="review-actions">
                <button
                  className="review-btn distribute-btn"
                  style={{ backgroundColor: '#10b981', color: 'white' }}
                  onClick={handleDistributeProfits}
                  disabled={isSubmitting}
                >
                  <FaDollarSign /> {isSubmitting ? 'Distributing...' : 'Distribute Profits'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectReviewModal;