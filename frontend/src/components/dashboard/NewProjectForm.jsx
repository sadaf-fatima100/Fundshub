


// // // // // // // import React, { useState } from 'react';
// // // // // // // import { FaTimes, FaSave, FaUpload, FaArrowLeft, FaArrowRight, FaCheck, FaInfoCircle, FaExclamationTriangle, FaCalendarAlt } from 'react-icons/fa';
// // // // // // // import './NewProjectForm.css';

// // // // // // // const NewProjectForm = ({ onClose, onSubmit }) => {
// // // // // // //   const [currentStep, setCurrentStep] = useState(1);
// // // // // // //   const [formData, setFormData] = useState({
// // // // // // //     title: '',
// // // // // // //     description: '',
// // // // // // //     category: 'Technology',
// // // // // // //     fundingGoal: '',
// // // // // // //     minFunding: '',
// // // // // // //     maxFunding: '',
// // // // // // //     endDate: '',
// // // // // // //     images: [],
// // // // // // //     documents: []
// // // // // // //   });
// // // // // // //   const [errors, setErrors] = useState({});
// // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // //   const [submitError, setSubmitError] = useState(null);
  
// // // // // // //   const categories = [
// // // // // // //     'Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'
// // // // // // //   ];
  
// // // // // // //   const steps = [
// // // // // // //     { id: 1, title: 'Project Details', icon: '📋' },
// // // // // // //     { id: 2, title: 'Funding Details', icon: '💰' },
// // // // // // //     { id: 3, title: 'Project Media', icon: '📸' },
// // // // // // //     { id: 4, title: 'Review & Submit', icon: '✅' }
// // // // // // //   ];
  
// // // // // // //   const handleChange = (e) => {
// // // // // // //     const { name, value } = e.target;
// // // // // // //     setFormData({
// // // // // // //       ...formData,
// // // // // // //       [name]: value
// // // // // // //     });
    
// // // // // // //     // Clear error when user starts typing
// // // // // // //     if (errors[name]) {
// // // // // // //       setErrors(prev => {
// // // // // // //         const newErrors = { ...prev };
// // // // // // //         delete newErrors[name];
// // // // // // //         return newErrors;
// // // // // // //       });
// // // // // // //     }
    
// // // // // // //     // Clear submit error when user makes changes
// // // // // // //     if (submitError) {
// // // // // // //       setSubmitError(null);
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   const handleImageUpload = (e) => {
// // // // // // //     const files = Array.from(e.target.files);
// // // // // // //     const imageNames = files.map(file => file.name);
// // // // // // //     setFormData({
// // // // // // //       ...formData,
// // // // // // //       images: imageNames
// // // // // // //     });
// // // // // // //   };
  
// // // // // // //   const handleDocumentUpload = (e) => {
// // // // // // //     const files = Array.from(e.target.files);
// // // // // // //     const documentNames = files.map(file => file.name);
// // // // // // //     setFormData({
// // // // // // //       ...formData,
// // // // // // //       documents: documentNames
// // // // // // //     });
// // // // // // //   };
  
// // // // // // //   const validateStep = (step) => {
// // // // // // //     const newErrors = {};
    
// // // // // // //     if (step === 1) {
// // // // // // //       if (!formData.title) newErrors.title = 'Title is required';
// // // // // // //       if (!formData.description) newErrors.description = 'Description is required';
// // // // // // //       if (formData.description && formData.description.length < 50) {
// // // // // // //         newErrors.description = 'Description must be at least 50 characters';
// // // // // // //       }
// // // // // // //     }
    
// // // // // // //     if (step === 2) {
// // // // // // //       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
// // // // // // //       if (formData.fundingGoal && isNaN(formData.fundingGoal)) {
// // // // // // //         newErrors.fundingGoal = 'Funding goal must be a number';
// // // // // // //       }
// // // // // // //       if (formData.fundingGoal && parseFloat(formData.fundingGoal) < 100) {
// // // // // // //         newErrors.fundingGoal = 'Funding goal must be at least $100';
// // // // // // //       }
// // // // // // //       if (formData.minFunding && isNaN(formData.minFunding)) {
// // // // // // //         newErrors.minFunding = 'Min funding must be a number';
// // // // // // //       }
// // // // // // //       if (formData.maxFunding && isNaN(formData.maxFunding)) {
// // // // // // //         newErrors.maxFunding = 'Max funding must be a number';
// // // // // // //       }
// // // // // // //       if (!formData.endDate) newErrors.endDate = 'End date is required';
// // // // // // //       if (formData.endDate && new Date(formData.endDate) <= new Date()) {
// // // // // // //         newErrors.endDate = 'End date must be in the future';
// // // // // // //       }
      
// // // // // // //       // Validate that end date is at least 14 days from now
// // // // // // //       if (formData.endDate) {
// // // // // // //         const minEndDate = new Date();
// // // // // // //         minEndDate.setDate(minEndDate.getDate() + 14);
// // // // // // //         if (new Date(formData.endDate) < minEndDate) {
// // // // // // //           newErrors.endDate = 'End date must be at least 14 days from today';
// // // // // // //         }
// // // // // // //       }
// // // // // // //     }
    
// // // // // // //     setErrors(newErrors);
// // // // // // //     return Object.keys(newErrors).length === 0;
// // // // // // //   };
  
// // // // // // //   const nextStep = () => {
// // // // // // //     if (validateStep(currentStep)) {
// // // // // // //       setCurrentStep(prev => Math.min(prev + 1, steps.length));
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   const prevStep = () => {
// // // // // // //     setCurrentStep(prev => Math.max(prev - 1, 1));
// // // // // // //   };
  
// // // // // // //   const handleSubmit = async (e) => {
// // // // // // //     e.preventDefault();
// // // // // // //     if (validateStep(currentStep)) {
// // // // // // //       setIsSubmitting(true);
// // // // // // //       setSubmitError(null);
// // // // // // //       try {
// // // // // // //         await onSubmit({
// // // // // // //           ...formData,
// // // // // // //           fundingGoal: parseFloat(formData.fundingGoal),
// // // // // // //           minFunding: formData.minFunding ? parseFloat(formData.minFunding) : undefined,
// // // // // // //           maxFunding: formData.maxFunding ? parseFloat(formData.maxFunding) : undefined
// // // // // // //         });
// // // // // // //         onClose();
// // // // // // //       } catch (error) {
// // // // // // //         console.error('Error creating project:', error);
// // // // // // //         setSubmitError(error.response?.data?.message || 'Failed to create project. Please try again.');
// // // // // // //       } finally {
// // // // // // //         setIsSubmitting(false);
// // // // // // //       }
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   const getStepContent = () => {
// // // // // // //     switch (currentStep) {
// // // // // // //       case 1:
// // // // // // //         return (
// // // // // // //           <div className="step-content">
// // // // // // //             <div className="step-header">
// // // // // // //               <div className="step-number">1</div>
// // // // // // //               <h2>Project Details</h2>
// // // // // // //               <p>Tell us about your project</p>
// // // // // // //             </div>
            
// // // // // // //             <div className="form-group">
// // // // // // //               <label htmlFor="title">Project Title *</label>
// // // // // // //               <input
// // // // // // //                 type="text"
// // // // // // //                 id="title"
// // // // // // //                 name="title"
// // // // // // //                 value={formData.title}
// // // // // // //                 onChange={handleChange}
// // // // // // //                 placeholder="Enter a compelling project title"
// // // // // // //                 className={errors.title ? 'error' : ''}
// // // // // // //               />
// // // // // // //               {errors.title && <span className="error-message">{errors.title}</span>}
// // // // // // //             </div>
            
// // // // // // //             <div className="form-group">
// // // // // // //               <label htmlFor="description">Project Description *</label>
// // // // // // //               <textarea
// // // // // // //                 id="description"
// // // // // // //                 name="description"
// // // // // // //                 value={formData.description}
// // // // // // //                 onChange={handleChange}
// // // // // // //                 rows={6}
// // // // // // //                 placeholder="Describe your project in detail. What problem does it solve? Who is it for?"
// // // // // // //                 className={errors.description ? 'error' : ''}
// // // // // // //               ></textarea>
// // // // // // //               {errors.description && <span className="error-message">{errors.description}</span>}
// // // // // // //               <div className="char-count">
// // // // // // //                 {formData.description.length}/500 characters
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             <div className="form-group">
// // // // // // //               <label htmlFor="category">Category</label>
// // // // // // //               <select
// // // // // // //                 id="category"
// // // // // // //                 name="category"
// // // // // // //                 value={formData.category}
// // // // // // //                 onChange={handleChange}
// // // // // // //               >
// // // // // // //                 {categories.map(category => (
// // // // // // //                   <option key={category} value={category}>{category}</option>
// // // // // // //                 ))}
// // // // // // //               </select>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         );
// // // // // // //       case 2:
// // // // // // //         return (
// // // // // // //           <div className="step-content">
// // // // // // //             <div className="step-header">
// // // // // // //               <div className="step-number">2</div>
// // // // // // //               <h2>Funding Details</h2>
// // // // // // //               <p>Set your funding goals and timeline</p>
// // // // // // //             </div>
            
// // // // // // //             <div className="form-group">
// // // // // // //               <label htmlFor="fundingGoal">Funding Goal ($) *</label>
// // // // // // //               <input
// // // // // // //                 type="number"
// // // // // // //                 id="fundingGoal"
// // // // // // //                 name="fundingGoal"
// // // // // // //                 value={formData.fundingGoal}
// // // // // // //                 onChange={handleChange}
// // // // // // //                 min="100"
// // // // // // //                 placeholder="e.g., 10000"
// // // // // // //                 className={errors.fundingGoal ? 'error' : ''}
// // // // // // //               />
// // // // // // //               {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
// // // // // // //             </div>
            
// // // // // // //             <div className="form-row">
// // // // // // //               <div className="form-group">
// // // // // // //                 <label htmlFor="minFunding">Min Funding ($)</label>
// // // // // // //                 <input
// // // // // // //                   type="number"
// // // // // // //                   id="minFunding"
// // // // // // //                   name="minFunding"
// // // // // // //                   value={formData.minFunding}
// // // // // // //                   onChange={handleChange}
// // // // // // //                   min="1"
// // // // // // //                   placeholder="e.g., 5000"
// // // // // // //                   className={errors.minFunding ? 'error' : ''}
// // // // // // //                 />
// // // // // // //                 {errors.minFunding && <span className="error-message">{errors.minFunding}</span>}
// // // // // // //               </div>
              
// // // // // // //               <div className="form-group">
// // // // // // //                 <label htmlFor="maxFunding">Max Funding ($)</label>
// // // // // // //                 <input
// // // // // // //                   type="number"
// // // // // // //                   id="maxFunding"
// // // // // // //                   name="maxFunding"
// // // // // // //                   value={formData.maxFunding}
// // // // // // //                   onChange={handleChange}
// // // // // // //                   min="1"
// // // // // // //                   placeholder="e.g., 20000"
// // // // // // //                   className={errors.maxFunding ? 'error' : ''}
// // // // // // //                 />
// // // // // // //                 {errors.maxFunding && <span className="error-message">{errors.maxFunding}</span>}
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             <div className="form-group">
// // // // // // //               <label htmlFor="endDate">End Date *</label>
// // // // // // //               <div className="date-input-container">
// // // // // // //                 <input
// // // // // // //                   type="date"
// // // // // // //                   id="endDate"
// // // // // // //                   name="endDate"
// // // // // // //                   value={formData.endDate}
// // // // // // //                   onChange={handleChange}
// // // // // // //                   min={new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0]}
// // // // // // //                   className={errors.endDate ? 'error' : ''}
// // // // // // //                 />
// // // // // // //                 <FaCalendarAlt className="date-icon" />
// // // // // // //               </div>
// // // // // // //               {errors.endDate && <span className="error-message">{errors.endDate}</span>}
// // // // // // //             </div>
            
// // // // // // //             <div className="info-box">
// // // // // // //               <div className="info-icon">
// // // // // // //                 <FaInfoCircle />
// // // // // // //               </div>
// // // // // // //               <div>
// // // // // // //                 <p>Your project will be open for funding until 7 days before the end date. Make sure to set a realistic timeline.</p>
// // // // // // //                 <p className="info-subtext">End date must be at least 14 days from today to allow sufficient time for funding.</p>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         );
// // // // // // //       case 3:
// // // // // // //         return (
// // // // // // //           <div className="step-content">
// // // // // // //             <div className="step-header">
// // // // // // //               <div className="step-number">3</div>
// // // // // // //               <h2>Project Media</h2>
// // // // // // //               <p>Add images and documents to showcase your project</p>
// // // // // // //             </div>
            
// // // // // // //             <div className="form-group">
// // // // // // //               <label htmlFor="images">Project Images</label>
// // // // // // //               <div className="file-upload">
// // // // // // //                 <label htmlFor="images" className="file-upload-label">
// // // // // // //                   <FaUpload /> Choose Images
// // // // // // //                 </label>
// // // // // // //                 <input
// // // // // // //                   type="file"
// // // // // // //                   id="images"
// // // // // // //                   name="images"
// // // // // // //                   onChange={handleImageUpload}
// // // // // // //                   multiple
// // // // // // //                   accept="image/*"
// // // // // // //                 />
// // // // // // //                 <span className="file-info">
// // // // // // //                   {formData.images.length > 0 
// // // // // // //                     ? `${formData.images.length} file(s) selected` 
// // // // // // //                     : 'No files chosen'}
// // // // // // //                 </span>
// // // // // // //               </div>
// // // // // // //               <p className="help-text">Upload high-quality images to showcase your project. Recommended: 3-5 images.</p>
// // // // // // //             </div>
            
// // // // // // //             <div className="form-group">
// // // // // // //               <label htmlFor="documents">Supporting Documents</label>
// // // // // // //               <div className="file-upload">
// // // // // // //                 <label htmlFor="documents" className="file-upload-label">
// // // // // // //                   <FaUpload /> Choose Documents
// // // // // // //                 </label>
// // // // // // //                 <input
// // // // // // //                   type="file"
// // // // // // //                   id="documents"
// // // // // // //                   name="documents"
// // // // // // //                   onChange={handleDocumentUpload}
// // // // // // //                   multiple
// // // // // // //                   accept=".pdf,.doc,.docx"
// // // // // // //                 />
// // // // // // //                 <span className="file-info">
// // // // // // //                   {formData.documents.length > 0 
// // // // // // //                     ? `${formData.documents.length} file(s) selected` 
// // // // // // //                     : 'No files chosen'}
// // // // // // //                 </span>
// // // // // // //               </div>
// // // // // // //               <p className="help-text">Upload business plans, patents, or other supporting documents.</p>
// // // // // // //             </div>
            
// // // // // // //             <div className="media-preview">
// // // // // // //               {formData.images.length > 0 && (
// // // // // // //                 <div className="preview-section">
// // // // // // //                   <h4>Images Preview</h4>
// // // // // // //                   <div className="preview-list">
// // // // // // //                     {formData.images.map((image, index) => (
// // // // // // //                       <div key={index} className="preview-item">
// // // // // // //                         <div className="preview-icon">🖼️</div>
// // // // // // //                         <span>{image}</span>
// // // // // // //                       </div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               )}
              
// // // // // // //               {formData.documents.length > 0 && (
// // // // // // //                 <div className="preview-section">
// // // // // // //                   <h4>Documents Preview</h4>
// // // // // // //                   <div className="preview-list">
// // // // // // //                     {formData.documents.map((doc, index) => (
// // // // // // //                       <div key={index} className="preview-item">
// // // // // // //                         <div className="preview-icon">📄</div>
// // // // // // //                         <span>{doc}</span>
// // // // // // //                       </div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               )}
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         );
// // // // // // //       case 4:
// // // // // // //         return (
// // // // // // //           <div className="step-content">
// // // // // // //             <div className="step-header">
// // // // // // //               <div className="step-number">4</div>
// // // // // // //               <h2>Review & Submit</h2>
// // // // // // //               <p>Review your project details before submitting</p>
// // // // // // //             </div>
            
// // // // // // //             <div className="review-section">
// // // // // // //               <h3>Project Overview</h3>
// // // // // // //               <div className="review-grid">
// // // // // // //                 <div className="review-item">
// // // // // // //                   <div className="review-label">Title</div>
// // // // // // //                   <div className="review-value">{formData.title}</div>
// // // // // // //                 </div>
// // // // // // //                 <div className="review-item">
// // // // // // //                   <div className="review-label">Category</div>
// // // // // // //                   <div className="review-value">{formData.category}</div>
// // // // // // //                 </div>
// // // // // // //                 <div className="review-item">
// // // // // // //                   <div className="review-label">Funding Goal</div>
// // // // // // //                   <div className="review-value">${formData.fundingGoal}</div>
// // // // // // //                 </div>
// // // // // // //                 <div className="review-item">
// // // // // // //                   <div className="review-label">End Date</div>
// // // // // // //                   <div className="review-value">{formData.endDate}</div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             <div className="review-section">
// // // // // // //               <h3>Description</h3>
// // // // // // //               <div className="review-description">
// // // // // // //                 {formData.description}
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             <div className="review-section">
// // // // // // //               <h3>Funding Details</h3>
// // // // // // //               <div className="review-grid">
// // // // // // //                 <div className="review-item">
// // // // // // //                   <div className="review-label">Min Funding</div>
// // // // // // //                   <div className="review-value">${formData.minFunding || 'Not specified'}</div>
// // // // // // //                 </div>
// // // // // // //                 <div className="review-item">
// // // // // // //                   <div className="review-label">Max Funding</div>
// // // // // // //                   <div className="review-value">${formData.maxFunding || 'Not specified'}</div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             <div className="review-section">
// // // // // // //               <h3>Media Files</h3>
// // // // // // //               <div className="review-media">
// // // // // // //                 <div className="media-count">
// // // // // // //                   <div className="media-count-item">
// // // // // // //                     <div className="count-number">{formData.images.length}</div>
// // // // // // //                     <div className="count-label">Images</div>
// // // // // // //                   </div>
// // // // // // //                   <div className="media-count-item">
// // // // // // //                     <div className="count-number">{formData.documents.length}</div>
// // // // // // //                     <div className="count-label">Documents</div>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
            
// // // // // // //             <div className="info-box important">
// // // // // // //               <div className="info-icon">
// // // // // // //                 <FaExclamationTriangle />
// // // // // // //               </div>
// // // // // // //               <p>Once submitted, your project will be reviewed by our team. You'll receive a notification when it's approved.</p>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         );
// // // // // // //       default:
// // // // // // //         return null;
// // // // // // //     }
// // // // // // //   };
  
// // // // // // //   return (
// // // // // // //     <div className="new-project-form-overlay">
// // // // // // //       <div className="new-project-form">
// // // // // // //         <div className="form-header">
// // // // // // //           <h2>Create New Project</h2>
// // // // // // //           <button className="close-btn" onClick={onClose}>
// // // // // // //             <FaTimes />
// // // // // // //           </button>
// // // // // // //         </div>
        
// // // // // // //         {/* Progress Bar */}
// // // // // // //         <div className="progress-container">
// // // // // // //           <div className="progress-steps">
// // // // // // //             {steps.map(step => (
// // // // // // //               <div 
// // // // // // //                 key={step.id} 
// // // // // // //                 className={`progress-step ${currentStep >= step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
// // // // // // //                 onClick={() => currentStep > step.id && setCurrentStep(step.id)}
// // // // // // //               >
// // // // // // //                 <div className="step-icon">{step.icon}</div>
// // // // // // //                 <div className="step-title">{step.title}</div>
// // // // // // //               </div>
// // // // // // //             ))}
// // // // // // //           </div>
// // // // // // //           <div className="progress-bar">
// // // // // // //             <div 
// // // // // // //               className="progress-fill" 
// // // // // // //               style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
// // // // // // //             ></div>
// // // // // // //           </div>
// // // // // // //         </div>
        
// // // // // // //         <form onSubmit={handleSubmit}>
// // // // // // //           {getStepContent()}
// // // // // // //           {submitError && <div className="error-message submit-error">{submitError}</div>}
          
// // // // // // //           <div className="form-actions">
// // // // // // //             {currentStep > 1 && (
// // // // // // //               <button type="button" className="btn btn-secondary" onClick={prevStep}>
// // // // // // //                 <FaArrowLeft /> Previous
// // // // // // //               </button>
// // // // // // //             )}
            
// // // // // // //             {currentStep < steps.length ? (
// // // // // // //               <button type="button" className="btn btn-primary" onClick={nextStep}>
// // // // // // //                 Next <FaArrowRight />
// // // // // // //               </button>
// // // // // // //             ) : (
// // // // // // //               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
// // // // // // //                 {isSubmitting ? 'Submitting...' : <><FaCheck /> Submit Project</>}
// // // // // // //               </button>
// // // // // // //             )}
// // // // // // //           </div>
// // // // // // //         </form>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default NewProjectForm;













// // // // // // // // import React, { useState } from 'react';
// // // // // // // // import { FaTimes, FaSave, FaUpload, FaArrowLeft, FaArrowRight, FaCheck, FaInfoCircle, FaExclamationTriangle, FaCalendarAlt } from 'react-icons/fa';
// // // // // // // // import './NewProjectForm.css';
// // // // // // // // import { useNavigate } from 'react-router-dom';

// // // // // // // // const NewProjectForm = ({ onSubmit }) => {
// // // // // // // //   const navigate = useNavigate();
// // // // // // // //   const [currentStep, setCurrentStep] = useState(1);
// // // // // // // //   const [formData, setFormData] = useState({
// // // // // // // //     title: '',
// // // // // // // //     description: '',
// // // // // // // //     category: 'Technology',
// // // // // // // //     fundingGoal: '',
// // // // // // // //     minFunding: '',
// // // // // // // //     maxFunding: '',
// // // // // // // //     images: [],
// // // // // // // //     documents: []
// // // // // // // //   });
// // // // // // // //   const [errors, setErrors] = useState({});
// // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // // //   const [submitError, setSubmitError] = useState(null);

// // // // // // // //   const categories = [
// // // // // // // //     'Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'
// // // // // // // //   ];

// // // // // // // //   const steps = [
// // // // // // // //     { id: 1, title: 'Project Details', icon: '📋' },
// // // // // // // //     { id: 2, title: 'Funding Details', icon: '💰' },
// // // // // // // //     { id: 3, title: 'Project Media', icon: '📸' },
// // // // // // // //     { id: 4, title: 'Review & Submit', icon: '✅' }
// // // // // // // //   ];

// // // // // // // //   const handleChange = (e) => {
// // // // // // // //     const { name, value } = e.target;
// // // // // // // //     setFormData({ ...formData, [name]: value });
// // // // // // // //     if (errors[name]) {
// // // // // // // //       const newErrors = { ...errors };
// // // // // // // //       delete newErrors[name];
// // // // // // // //       setErrors(newErrors);
// // // // // // // //     }
// // // // // // // //     if (submitError) setSubmitError(null);
// // // // // // // //   };

// // // // // // // //   const handleImageUpload = (e) => {
// // // // // // // //     const files = Array.from(e.target.files);
// // // // // // // //     const imageNames = files.map(file => file.name);
// // // // // // // //     setFormData({ ...formData, images: imageNames });
// // // // // // // //   };

// // // // // // // //   const handleDocumentUpload = (e) => {
// // // // // // // //     const files = Array.from(e.target.files);
// // // // // // // //     const documentNames = files.map(file => file.name);
// // // // // // // //     setFormData({ ...formData, documents: documentNames });
// // // // // // // //   };

// // // // // // // //   const validateStep = (step) => {
// // // // // // // //     const newErrors = {};
// // // // // // // //     if (step === 1) {
// // // // // // // //       if (!formData.title) newErrors.title = 'Title is required';
// // // // // // // //       if (!formData.description) newErrors.description = 'Description is required';
// // // // // // // //       if (formData.description && formData.description.length < 50) {
// // // // // // // //         newErrors.description = 'Description must be at least 50 characters';
// // // // // // // //       }
// // // // // // // //     }
// // // // // // // //     if (step === 2) {
// // // // // // // //       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
// // // // // // // //       if (formData.fundingGoal && isNaN(formData.fundingGoal)) newErrors.fundingGoal = 'Funding goal must be a number';
// // // // // // // //       if (formData.minFunding && isNaN(formData.minFunding)) newErrors.minFunding = 'Min funding must be a number';
// // // // // // // //       if (formData.maxFunding && isNaN(formData.maxFunding)) newErrors.maxFunding = 'Max funding must be a number';
// // // // // // // //     }
// // // // // // // //     setErrors(newErrors);
// // // // // // // //     return Object.keys(newErrors).length === 0;
// // // // // // // //   };

// // // // // // // //   const nextStep = () => {
// // // // // // // //     if (validateStep(currentStep)) setCurrentStep(prev => Math.min(prev + 1, steps.length));
// // // // // // // //   };

// // // // // // // //   const prevStep = () => {
// // // // // // // //     setCurrentStep(prev => Math.max(prev - 1, 1));
// // // // // // // //   };

// // // // // // // //   const handleSubmit = async (e) => {
// // // // // // // //     e.preventDefault();
// // // // // // // //     if (validateStep(currentStep)) {
// // // // // // // //       setIsSubmitting(true);
// // // // // // // //       setSubmitError(null);
// // // // // // // //       try {
// // // // // // // //         await onSubmit({
// // // // // // // //           ...formData,
// // // // // // // //           fundingGoal: parseFloat(formData.fundingGoal),
// // // // // // // //           minFunding: formData.minFunding ? parseFloat(formData.minFunding) : undefined,
// // // // // // // //           maxFunding: formData.maxFunding ? parseFloat(formData.maxFunding) : undefined
// // // // // // // //         });
// // // // // // // //         alert('Project submitted successfully! Funding duration will be 2 months from admin approval.');
// // // // // // // //         navigate('/creator-dashboard'); // redirect after submission
// // // // // // // //       } catch (error) {
// // // // // // // //         setSubmitError(error.response?.data?.message || 'Failed to create project. Please try again.');
// // // // // // // //       } finally {
// // // // // // // //         setIsSubmitting(false);
// // // // // // // //       }
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const getStepContent = () => {
// // // // // // // //     switch(currentStep){
// // // // // // // //       case 1:
// // // // // // // //         return (
// // // // // // // //           <div className="form-card animate-fade-in">
// // // // // // // //             <h2>Project Details</h2>
// // // // // // // //             <p>Describe your project in detail</p>
// // // // // // // //             <label>Title *</label>
// // // // // // // //             <input type="text" name="title" value={formData.title} onChange={handleChange} className={errors.title ? 'error' : ''}/>
// // // // // // // //             {errors.title && <span className="error-message">{errors.title}</span>}

// // // // // // // //             <label>Description *</label>
// // // // // // // //             <textarea name="description" value={formData.description} onChange={handleChange} rows={6} className={errors.description ? 'error' : ''}/>
// // // // // // // //             {errors.description && <span className="error-message">{errors.description}</span>}
// // // // // // // //             <div className="char-count">{formData.description.length}/500</div>

// // // // // // // //             <label>Category</label>
// // // // // // // //             <select name="category" value={formData.category} onChange={handleChange}>
// // // // // // // //               {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
// // // // // // // //             </select>
// // // // // // // //           </div>
// // // // // // // //         );
// // // // // // // //       case 2:
// // // // // // // //         return (
// // // // // // // //           <div className="form-card animate-fade-in">
// // // // // // // //             <h2>Funding Details</h2>
// // // // // // // //             <p>Set funding goals</p>
// // // // // // // //             <label>Funding Goal ($) *</label>
// // // // // // // //             <input type="number" name="fundingGoal" value={formData.fundingGoal} onChange={handleChange} min="100" className={errors.fundingGoal ? 'error' : ''}/>
// // // // // // // //             {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}

// // // // // // // //             <div className="form-row">
// // // // // // // //               <div>
// // // // // // // //                 <label>Min Funding ($)</label>
// // // // // // // //                 <input type="number" name="minFunding" value={formData.minFunding} onChange={handleChange} className={errors.minFunding ? 'error' : ''}/>
// // // // // // // //                 {errors.minFunding && <span className="error-message">{errors.minFunding}</span>}
// // // // // // // //               </div>
// // // // // // // //               <div>
// // // // // // // //                 <label>Max Funding ($)</label>
// // // // // // // //                 <input type="number" name="maxFunding" value={formData.maxFunding} onChange={handleChange} className={errors.maxFunding ? 'error' : ''}/>
// // // // // // // //                 {errors.maxFunding && <span className="error-message">{errors.maxFunding}</span>}
// // // // // // // //               </div>
// // // // // // // //             </div>

// // // // // // // //             <div className="info-box">
// // // // // // // //               <FaInfoCircle /> Funding period will start after admin approval for 2 months.
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         );
// // // // // // // //       case 3:
// // // // // // // //         return (
// // // // // // // //           <div className="form-card animate-fade-in">
// // // // // // // //             <h2>Project Media</h2>
// // // // // // // //             <p>Upload images and documents</p>

// // // // // // // //             <label>Images</label>
// // // // // // // //             <input type="file" name="images" multiple accept="image/*" onChange={handleImageUpload}/>
// // // // // // // //             <span>{formData.images.length} file(s) selected</span>

// // // // // // // //             <label>Documents</label>
// // // // // // // //             <input type="file" name="documents" multiple accept=".pdf,.doc,.docx" onChange={handleDocumentUpload}/>
// // // // // // // //             <span>{formData.documents.length} file(s) selected</span>
// // // // // // // //           </div>
// // // // // // // //         );
// // // // // // // //       case 4:
// // // // // // // //         return (
// // // // // // // //           <div className="form-card animate-fade-in">
// // // // // // // //             <h2>Review & Submit</h2>
// // // // // // // //             <p>Check your project details</p>
// // // // // // // //             <div className="review-grid">
// // // // // // // //               <div><strong>Title:</strong> {formData.title}</div>
// // // // // // // //               <div><strong>Category:</strong> {formData.category}</div>
// // // // // // // //               <div><strong>Funding Goal:</strong> ${formData.fundingGoal}</div>
// // // // // // // //               <div><strong>Min Funding:</strong> ${formData.minFunding || 'N/A'}</div>
// // // // // // // //               <div><strong>Max Funding:</strong> ${formData.maxFunding || 'N/A'}</div>
// // // // // // // //             </div>
// // // // // // // //             {submitError && <div className="error-message">{submitError}</div>}
// // // // // // // //           </div>
// // // // // // // //         );
// // // // // // // //       default: return null;
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div className="new-project-page">
// // // // // // // //       <header className="page-header">
// // // // // // // //         <h1>Create New Project</h1>
// // // // // // // //       </header>
// // // // // // // //       <form onSubmit={handleSubmit}>
// // // // // // // //         <div className="progress-bar-container">
// // // // // // // //           {steps.map(step => (
// // // // // // // //             <div key={step.id} className={`progress-step ${currentStep >= step.id ? 'active' : ''}`}>
// // // // // // // //               <span className="step-icon">{step.icon}</span>
// // // // // // // //               <span className="step-title">{step.title}</span>
// // // // // // // //             </div>
// // // // // // // //           ))}
// // // // // // // //           <div className="progress-fill" style={{ width: `${((currentStep-1)/(steps.length-1))*100}%` }}></div>
// // // // // // // //         </div>

// // // // // // // //         {getStepContent()}

// // // // // // // //         <div className="form-actions">
// // // // // // // //           {currentStep > 1 && <button type="button" onClick={prevStep} className="btn-secondary"><FaArrowLeft /> Previous</button>}
// // // // // // // //           {currentStep < steps.length ? 
// // // // // // // //             <button type="button" onClick={nextStep} className="btn-primary">Next <FaArrowRight/></button> :
// // // // // // // //             <button type="submit" disabled={isSubmitting} className="btn-primary">{isSubmitting ? 'Submitting...' : <><FaCheck /> Submit</>}</button>
// // // // // // // //           }
// // // // // // // //         </div>
// // // // // // // //       </form>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default NewProjectForm;



// // // // // // import React, { useState } from 'react';
// // // // // // import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaUpload, FaCalendarAlt, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
// // // // // // import './NewProjectForm.css';

// // // // // // const NewProjectForm = ({ onClose, onSubmit }) => {
// // // // // //   const [currentStep, setCurrentStep] = useState(1);
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     title: '',
// // // // // //     description: '',
// // // // // //     category: 'Technology',
// // // // // //     fundingGoal: '',
// // // // // //     minFunding: '',
// // // // // //     maxFunding: '',
// // // // // //     endDate: '',
// // // // // //     images: [],
// // // // // //     documents: []
// // // // // //   });
// // // // // //   const [errors, setErrors] = useState({});
// // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // //   const [submitError, setSubmitError] = useState(null);
// // // // // //   const [successMessage, setSuccessMessage] = useState('');

// // // // // //   const categories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];

// // // // // //   const steps = [
// // // // // //     { id: 1, title: 'Project Details', icon: '📋' },
// // // // // //     { id: 2, title: 'Funding Details', icon: '💰' },
// // // // // //     { id: 3, title: 'Project Media', icon: '📸' },
// // // // // //     { id: 4, title: 'Review & Submit', icon: '✅' }
// // // // // //   ];

// // // // // //   const handleChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setFormData({ ...formData, [name]: value });
// // // // // //     if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
// // // // // //     if (submitError) setSubmitError(null);
// // // // // //   };

// // // // // //   const handleImageUpload = (e) => {
// // // // // //     const files = Array.from(e.target.files);
// // // // // //     setFormData({ ...formData, images: files.map(f => f.name) });
// // // // // //   };

// // // // // //   const handleDocumentUpload = (e) => {
// // // // // //     const files = Array.from(e.target.files);
// // // // // //     setFormData({ ...formData, documents: files.map(f => f.name) });
// // // // // //   };

// // // // // //   const validateStep = (step) => {
// // // // // //     const newErrors = {};
// // // // // //     if (step === 1) {
// // // // // //       if (!formData.title) newErrors.title = 'Title is required';
// // // // // //       if (!formData.description) newErrors.description = 'Description is required';
// // // // // //       if (formData.description && formData.description.length < 50) newErrors.description = 'Description must be at least 50 characters';
// // // // // //     }
// // // // // //     if (step === 2) {
// // // // // //       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
// // // // // //       if (formData.fundingGoal && isNaN(formData.fundingGoal)) newErrors.fundingGoal = 'Funding goal must be a number';
// // // // // //       if (formData.fundingGoal && parseFloat(formData.fundingGoal) < 100) newErrors.fundingGoal = 'Funding goal must be at least $100';
// // // // // //     }
// // // // // //     setErrors(newErrors);
// // // // // //     return Object.keys(newErrors).length === 0;
// // // // // //   };

// // // // // //   const nextStep = () => { if (validateStep(currentStep)) setCurrentStep(prev => Math.min(prev + 1, steps.length)); };
// // // // // //   const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     if (validateStep(currentStep)) {
// // // // // //       setIsSubmitting(true);
// // // // // //       setSubmitError(null);
// // // // // //       try {
// // // // // //         await onSubmit(formData); // handle backend submission
// // // // // //         setSuccessMessage('Project submitted successfully! Funding duration is 2 months.');
// // // // // //         setFormData({
// // // // // //           title: '', description: '', category: 'Technology', fundingGoal: '',
// // // // // //           minFunding: '', maxFunding: '', endDate: '', images: [], documents: []
// // // // // //         });
// // // // // //       } catch (err) {
// // // // // //         setSubmitError('Failed to submit. Try again.');
// // // // // //       } finally {
// // // // // //         setIsSubmitting(false);
// // // // // //       }
// // // // // //     }
// // // // // //   };

// // // // // //   const getStepContent = () => {
// // // // // //     switch(currentStep){
// // // // // //       case 1: return (
// // // // // //         <div className="step-content">
// // // // // //           <div className="step-header">
// // // // // //             <h2>Project Details</h2>
// // // // // //             <p>Tell us about your project</p>
// // // // // //           </div>
// // // // // //           <div className="form-group">
// // // // // //             <label>Title *</label>
// // // // // //             <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Enter project title" className={errors.title ? 'error' : ''}/>
// // // // // //             {errors.title && <span className="error-message">{errors.title}</span>}
// // // // // //           </div>
// // // // // //           <div className="form-group">
// // // // // //             <label>Description *</label>
// // // // // //             <textarea name="description" value={formData.description} onChange={handleChange} rows="6" placeholder="Enter detailed description" className={errors.description ? 'error' : ''}/>
// // // // // //             {errors.description && <span className="error-message">{errors.description}</span>}
// // // // // //           </div>
// // // // // //           <div className="form-group">
// // // // // //             <label>Category</label>
// // // // // //             <select name="category" value={formData.category} onChange={handleChange}>
// // // // // //               {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
// // // // // //             </select>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       );
// // // // // //       case 2: return (
// // // // // //         <div className="step-content">
// // // // // //           <div className="step-header"><h2>Funding Details</h2><p>Set your funding goal</p></div>
// // // // // //           <div className="form-group">
// // // // // //             <label>Funding Goal ($) *</label>
// // // // // //             <input type="number" name="fundingGoal" value={formData.fundingGoal} onChange={handleChange} min="100" placeholder="1000" className={errors.fundingGoal ? 'error' : ''}/>
// // // // // //             {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       );
// // // // // //       case 3: return (
// // // // // //         <div className="step-content">
// // // // // //           <div className="step-header"><h2>Project Media</h2><p>Add images and documents</p></div>
// // // // // //           <div className="form-group">
// // // // // //             <label>Images</label>
// // // // // //             <input type="file" multiple onChange={handleImageUpload}/>
// // // // // //             {formData.images.length>0 && <p>{formData.images.length} file(s) selected</p>}
// // // // // //           </div>
// // // // // //           <div className="form-group">
// // // // // //             <label>Documents</label>
// // // // // //             <input type="file" multiple onChange={handleDocumentUpload}/>
// // // // // //             {formData.documents.length>0 && <p>{formData.documents.length} file(s) selected</p>}
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       );
// // // // // //       case 4: return (
// // // // // //         <div className="step-content">
// // // // // //           <div className="step-header"><h2>Review & Submit</h2><p>Check your details before submission</p></div>
// // // // // //           <div className="review-item"><strong>Title:</strong> {formData.title}</div>
// // // // // //           <div className="review-item"><strong>Description:</strong> {formData.description}</div>
// // // // // //           <div className="review-item"><strong>Category:</strong> {formData.category}</div>
// // // // // //           <div className="review-item"><strong>Funding Goal:</strong> ${formData.fundingGoal}</div>
// // // // // //         </div>
// // // // // //       );
// // // // // //       default: return null;
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="new-project-form-overlay">
// // // // // //       <div className="new-project-form">
// // // // // //         <div className="form-header">
// // // // // //           <h2>Create New Project</h2>
// // // // // //           <button className="close-btn" onClick={onClose}><FaTimes/></button>
// // // // // //         </div>

// // // // // //         <div className="progress-container">
// // // // // //           <div className="progress-steps">
// // // // // //             {steps.map(step => (
// // // // // //               <div key={step.id} className={`progress-step ${currentStep >= step.id ? 'active' : ''}`} onClick={()=> currentStep>step.id && setCurrentStep(step.id)}>
// // // // // //                 <div className="step-icon">{step.icon}</div>
// // // // // //                 <div className="step-title">{step.title}</div>
// // // // // //               </div>
// // // // // //             ))}
// // // // // //           </div>
// // // // // //           <div className="progress-bar">
// // // // // //             <div className="progress-fill" style={{width: `${((currentStep-1)/(steps.length-1))*100}%`}}></div>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         <form onSubmit={handleSubmit}>
// // // // // //           {getStepContent()}
// // // // // //           {submitError && <div className="error-message submit-error">{submitError}</div>}
// // // // // //           {successMessage && <div className="success-message">{successMessage}</div>}
// // // // // //           <div className="form-actions">
// // // // // //             {currentStep>1 && <button type="button" className="btn btn-secondary" onClick={prevStep}><FaArrowLeft/> Previous</button>}
// // // // // //             {currentStep<steps.length ? 
// // // // // //               <button type="button" className="btn btn-primary" onClick={nextStep}>Next <FaArrowRight/></button>
// // // // // //               :
// // // // // //               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>{isSubmitting?'Submitting...':<><FaCheck/> Submit</>}</button>
// // // // // //             }
// // // // // //           </div>
// // // // // //         </form>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default NewProjectForm;
















// // // // // import React, { useState } from 'react';
// // // // // import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaUpload, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
// // // // // import './NewProjectForm.css';

// // // // // const NewProjectForm = ({ onClose, onSubmit }) => {
// // // // //   const [currentStep, setCurrentStep] = useState(1);
// // // // //   const [formData, setFormData] = useState({
// // // // //     title: '',
// // // // //     description: '',
// // // // //     category: 'Technology',
// // // // //     fundingGoal: '',
// // // // //     images: [],
// // // // //     documents: []
// // // // //   });
// // // // //   const [errors, setErrors] = useState({});
// // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // //   const [submitError, setSubmitError] = useState(null);
// // // // //   const [successMessage, setSuccessMessage] = useState('');

// // // // //   const categories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];

// // // // //   const steps = [
// // // // //     { id: 1, title: 'Project Details', icon: '📋' },
// // // // //     { id: 2, title: 'Funding Details', icon: '💰' },
// // // // //     { id: 3, title: 'Project Media', icon: '📸' },
// // // // //     { id: 4, title: 'Review & Submit', icon: '✅' }
// // // // //   ];

// // // // //   const handleChange = (e) => {
// // // // //     const { name, value } = e.target;
// // // // //     setFormData({ ...formData, [name]: value });
// // // // //     if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
// // // // //     if (submitError) setSubmitError(null);
// // // // //   };

// // // // //   const handleImageUpload = (e) => {
// // // // //     const files = Array.from(e.target.files);
// // // // //     setFormData({ ...formData, images: files.map(f => f.name) });
// // // // //   };

// // // // //   const handleDocumentUpload = (e) => {
// // // // //     const files = Array.from(e.target.files);
// // // // //     setFormData({ ...formData, documents: files.map(f => f.name) });
// // // // //   };

// // // // //   const validateStep = (step) => {
// // // // //     const newErrors = {};
// // // // //     if (step === 1) {
// // // // //       if (!formData.title) newErrors.title = 'Title is required';
// // // // //       if (!formData.description) newErrors.description = 'Description is required';
// // // // //       if (formData.description && formData.description.length < 50) newErrors.description = 'Description must be at least 50 characters';
// // // // //     }
// // // // //     if (step === 2) {
// // // // //       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
// // // // //       if (formData.fundingGoal && isNaN(formData.fundingGoal)) newErrors.fundingGoal = 'Funding goal must be a number';
// // // // //       if (formData.fundingGoal && parseFloat(formData.fundingGoal) < 100) newErrors.fundingGoal = 'Funding goal must be at least $100';
// // // // //     }
// // // // //     setErrors(newErrors);
// // // // //     return Object.keys(newErrors).length === 0;
// // // // //   };

// // // // //   const nextStep = () => { if (validateStep(currentStep)) setCurrentStep(prev => Math.min(prev + 1, steps.length)); };
// // // // //   const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     if (validateStep(currentStep)) {
// // // // //       setIsSubmitting(true);
// // // // //       setSubmitError(null);
// // // // //       try {
// // // // //         await onSubmit(formData);
// // // // //         setSuccessMessage('Project submitted successfully! It will be open for funding for 2 months after admin approval.');
// // // // //         setFormData({
// // // // //           title: '',
// // // // //           description: '',
// // // // //           category: 'Technology',
// // // // //           fundingGoal: '',
// // // // //           images: [],
// // // // //           documents: []
// // // // //         });
// // // // //       } catch (err) {
// // // // //         setSubmitError(err.response?.data?.message || 'Failed to submit project. Please try again.');
// // // // //       } finally {
// // // // //         setIsSubmitting(false);
// // // // //       }
// // // // //     }
// // // // //   };

// // // // //   const getStepContent = () => {
// // // // //     switch(currentStep) {
// // // // //       case 1:
// // // // //         return (
// // // // //           <div className="step-content">
// // // // //             <div className="step-header">
// // // // //               <h2>Project Details</h2>
// // // // //               <p>Tell us about your project</p>
// // // // //             </div>
// // // // //             <div className="form-group">
// // // // //               <label>Title *</label>
// // // // //               <input
// // // // //                 type="text"
// // // // //                 name="title"
// // // // //                 value={formData.title}
// // // // //                 onChange={handleChange}
// // // // //                 placeholder="Enter project title"
// // // // //                 className={errors.title ? 'error' : ''}
// // // // //               />
// // // // //               {errors.title && <span className="error-message">{errors.title}</span>}
// // // // //             </div>
// // // // //             <div className="form-group">
// // // // //               <label>Description *</label>
// // // // //               <textarea
// // // // //                 name="description"
// // // // //                 value={formData.description}
// // // // //                 onChange={handleChange}
// // // // //                 rows="6"
// // // // //                 placeholder="Enter detailed description"
// // // // //                 className={errors.description ? 'error' : ''}
// // // // //               />
// // // // //               {errors.description && <span className="error-message">{errors.description}</span>}
// // // // //             </div>
// // // // //             <div className="form-group">
// // // // //               <label>Category</label>
// // // // //               <select name="category" value={formData.category} onChange={handleChange}>
// // // // //                 {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
// // // // //               </select>
// // // // //             </div>
// // // // //           </div>
// // // // //         );
// // // // //       case 2:
// // // // //         return (
// // // // //           <div className="step-content">
// // // // //             <div className="step-header">
// // // // //               <h2>Funding Details</h2>
// // // // //               <p>Set your funding goal</p>
// // // // //             </div>
// // // // //             <div className="form-group">
// // // // //               <label>Funding Goal ($) *</label>
// // // // //               <input
// // // // //                 type="number"
// // // // //                 name="fundingGoal"
// // // // //                 value={formData.fundingGoal}
// // // // //                 onChange={handleChange}
// // // // //                 min="100"
// // // // //                 placeholder="1000"
// // // // //                 className={errors.fundingGoal ? 'error' : ''}
// // // // //               />
// // // // //               {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
// // // // //             </div>
// // // // //           </div>
// // // // //         );
// // // // //       case 3:
// // // // //         return (
// // // // //           <div className="step-content">
// // // // //             <div className="step-header">
// // // // //               <h2>Project Media</h2>
// // // // //               <p>Add images and documents</p>
// // // // //             </div>
// // // // //             <div className="form-group">
// // // // //               <label>Images</label>
// // // // //               <input type="file" multiple onChange={handleImageUpload} />
// // // // //               {formData.images.length > 0 && <p>{formData.images.length} file(s) selected</p>}
// // // // //             </div>
// // // // //             <div className="form-group">
// // // // //               <label>Documents</label>
// // // // //               <input type="file" multiple onChange={handleDocumentUpload} />
// // // // //               {formData.documents.length > 0 && <p>{formData.documents.length} file(s) selected</p>}
// // // // //             </div>
// // // // //           </div>
// // // // //         );
// // // // //       case 4:
// // // // //         return (
// // // // //           <div className="step-content">
// // // // //             <div className="step-header">
// // // // //               <h2>Review & Submit</h2>
// // // // //               <p>Check your details before submission</p>
// // // // //             </div>
// // // // //             <div className="review-item"><strong>Title:</strong> {formData.title}</div>
// // // // //             <div className="review-item"><strong>Description:</strong> {formData.description}</div>
// // // // //             <div className="review-item"><strong>Category:</strong> {formData.category}</div>
// // // // //             <div className="review-item"><strong>Funding Goal:</strong> ${formData.fundingGoal}</div>
// // // // //           </div>
// // // // //         );
// // // // //       default:
// // // // //         return null;
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="new-project-form-overlay">
// // // // //       <div className="new-project-form">
// // // // //         <div className="form-header">
// // // // //           <h2>Create New Project</h2>
// // // // //           <button className="close-btn" onClick={onClose}><FaTimes/></button>
// // // // //         </div>

// // // // //         <div className="progress-container">
// // // // //           <div className="progress-steps">
// // // // //             {steps.map(step => (
// // // // //               <div key={step.id} className={`progress-step ${currentStep >= step.id ? 'active' : ''}`} onClick={() => currentStep > step.id && setCurrentStep(step.id)}>
// // // // //                 <div className="step-icon">{step.icon}</div>
// // // // //                 <div className="step-title">{step.title}</div>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //           <div className="progress-bar">
// // // // //             <div className="progress-fill" style={{width: `${((currentStep-1)/(steps.length-1))*100}%`}}></div>
// // // // //           </div>
// // // // //         </div>

// // // // //         <form onSubmit={handleSubmit}>
// // // // //           {getStepContent()}
// // // // //           {submitError && <div className="error-message submit-error">{submitError}</div>}
// // // // //           {successMessage && <div className="success-message">{successMessage}</div>}
// // // // //           <div className="form-actions">
// // // // //             {currentStep > 1 && <button type="button" className="btn btn-secondary" onClick={prevStep}><FaArrowLeft/> Previous</button>}
// // // // //             {currentStep < steps.length ? 
// // // // //               <button type="button" className="btn btn-primary" onClick={nextStep}>Next <FaArrowRight/></button>
// // // // //               :
// // // // //               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
// // // // //                 {isSubmitting ? 'Submitting...' : <><FaCheck/> Submit</>}
// // // // //               </button>
// // // // //             }
// // // // //           </div>
// // // // //         </form>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default NewProjectForm;
















// // // // import React, { useState } from 'react';
// // // // import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaUpload, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
// // // // import './NewProjectForm.css';

// // // // const NewProjectForm = ({ onClose, onSubmit }) => {
// // // //   const [currentStep, setCurrentStep] = useState(1);
// // // //   const [formData, setFormData] = useState({
// // // //     title: '',
// // // //     description: '',
// // // //     category: 'Technology',
// // // //     fundingGoal: '',
// // // //     images: [], // Array of File objects
// // // //     documents: [], // Array of File objects
// // // //   });
// // // //   const [errors, setErrors] = useState({});
// // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // //   const [submitError, setSubmitError] = useState(null);
// // // //   const [successMessage, setSuccessMessage] = useState('');

// // // //   const categories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];

// // // //   const steps = [
// // // //     { id: 1, title: 'Project Details', icon: '📋' },
// // // //     { id: 2, title: 'Funding Details', icon: '💰' },
// // // //     { id: 3, title: 'Project Media', icon: '📸' },
// // // //     { id: 4, title: 'Review & Submit', icon: '✅' },
// // // //   ];

// // // //   const handleChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData({ ...formData, [name]: value || '' }); // Ensure no undefined values
// // // //     setErrors((prev) => ({ ...prev, [name]: '' }));
// // // //     setSubmitError(null);
// // // //   };

// // // //   const handleImageUpload = (e) => {
// // // //     const files = Array.from(e.target.files);
// // // //     setFormData({ ...formData, images: files }); // Store File objects
// // // //     setErrors((prev) => ({ ...prev, images: '' }));
// // // //   };

// // // //   const handleDocumentUpload = (e) => {
// // // //     const files = Array.from(e.target.files);
// // // //     setFormData({ ...formData, documents: files }); // Store File objects
// // // //     setErrors((prev) => ({ ...prev, documents: '' }));
// // // //   };

// // // //   const validateStep = (step) => {
// // // //     const newErrors = {};
// // // //     if (step === 1) {
// // // //       if (!formData.title.trim()) newErrors.title = 'Title is required';
// // // //       if (!formData.description.trim()) newErrors.description = 'Description is required';
// // // //       if (formData.description.trim().length < 50) newErrors.description = 'Description must be at least 50 characters';
// // // //       if (!formData.category) newErrors.category = 'Category is required';
// // // //     }
// // // //     if (step === 2) {
// // // //       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
// // // //       if (formData.fundingGoal && (isNaN(formData.fundingGoal) || Number(formData.fundingGoal) <= 0)) {
// // // //         newErrors.fundingGoal = 'Funding goal must be a positive number';
// // // //       }
// // // //       if (formData.fundingGoal && Number(formData.fundingGoal) < 100) {
// // // //         newErrors.fundingGoal = 'Funding goal must be at least $100';
// // // //       }
// // // //     }
// // // //     // Optional: Add validation for images/documents if required
// // // //     setErrors(newErrors);
// // // //     return Object.keys(newErrors).length === 0;
// // // //   };

// // // //   const nextStep = () => {
// // // //     if (validateStep(currentStep)) setCurrentStep((prev) => Math.min(prev + 1, steps.length));
// // // //   };

// // // //   const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     if (validateStep(currentStep)) {
// // // //       setIsSubmitting(true);
// // // //       setSubmitError(null);
// // // //       try {
// // // //         // Prepare FormData for file uploads
// // // //         const submissionData = new FormData();
// // // //         submissionData.append('title', formData.title);
// // // //         submissionData.append('description', formData.description);
// // // //         submissionData.append('category', formData.category);
// // // //         submissionData.append('fundingGoal', Number(formData.fundingGoal));
// // // //         formData.images.forEach((file, index) => {
// // // //           submissionData.append('images', file);
// // // //         });
// // // //         formData.documents.forEach((file, index) => {
// // // //           submissionData.append('documents', file);
// // // //         });

// // // //         await onSubmit(submissionData);
// // // //         setSuccessMessage('Project submitted successfully! It will be open for funding for 2 months after admin approval.');
// // // //         setFormData({
// // // //           title: '',
// // // //           description: '',
// // // //           category: 'Technology',
// // // //           fundingGoal: '',
// // // //           images: [],
// // // //           documents: [],
// // // //         });
// // // //         setCurrentStep(1);
// // // //       } catch (err) {
// // // //         setSubmitError(err.response?.data?.message || 'Failed to submit project. Please try again.');
// // // //       } finally {
// // // //         setIsSubmitting(false);
// // // //       }
// // // //     }
// // // //   };

// // // //   const getStepContent = () => {
// // // //     switch (currentStep) {
// // // //       case 1:
// // // //         return (
// // // //           <div className="step-content">
// // // //             <div className="step-header">
// // // //               <h2>Project Details</h2>
// // // //               <p>Tell us about your project</p>
// // // //             </div>
// // // //             <div className="form-group">
// // // //               <label>Title *</label>
// // // //               <input
// // // //                 type="text"
// // // //                 name="title"
// // // //                 value={formData.title || ''} // Ensure controlled
// // // //                 onChange={handleChange}
// // // //                 placeholder="Enter project title"
// // // //                 className={errors.title ? 'error' : ''}
// // // //               />
// // // //               {errors.title && <span className="error-message">{errors.title}</span>}
// // // //             </div>
// // // //             <div className="form-group">
// // // //               <label>Description *</label>
// // // //               <textarea
// // // //                 name="description"
// // // //                 value={formData.description || ''} // Ensure controlled
// // // //                 onChange={handleChange}
// // // //                 rows="6"
// // // //                 placeholder="Enter detailed description"
// // // //                 className={errors.description ? 'error' : ''}
// // // //               />
// // // //               {errors.description && <span className="error-message">{errors.description}</span>}
// // // //             </div>
// // // //             <div className="form-group">
// // // //               <label>Category *</label>
// // // //               <select name="category" value={formData.category || 'Technology'} onChange={handleChange}>
// // // //                 {categories.map((cat) => (
// // // //                   <option key={cat} value={cat}>
// // // //                     {cat}
// // // //                   </option>
// // // //                 ))}
// // // //               </select>
// // // //               {errors.category && <span className="error-message">{errors.category}</span>}
// // // //             </div>
// // // //           </div>
// // // //         );
// // // //       case 2:
// // // //         return (
// // // //           <div className="step-content">
// // // //             <div className="step-header">
// // // //               <h2>Funding Details</h2>
// // // //               <p>Set your funding goal</p>
// // // //             </div>
// // // //             <div className="form-group">
// // // //               <label>Funding Goal ($) *</label>
// // // //               <input
// // // //                 type="number"
// // // //                 name="fundingGoal"
// // // //                 value={formData.fundingGoal || ''} // Ensure controlled
// // // //                 onChange={handleChange}
// // // //                 min="100"
// // // //                 placeholder="1000"
// // // //                 className={errors.fundingGoal ? 'error' : ''}
// // // //               />
// // // //               {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
// // // //             </div>
// // // //             <div className="info-message">
// // // //               <FaInfoCircle /> Projects will be open for funding for 2 months after admin approval.
// // // //             </div>
// // // //           </div>
// // // //         );
// // // //       case 3:
// // // //         return (
// // // //           <div className="step-content">
// // // //             <div className="step-header">
// // // //               <h2>Project Media</h2>
// // // //               <p>Add images and documents</p>
// // // //             </div>
// // // //             <div className="form-group">
// // // //               <label>Images (optional)</label>
// // // //               <div className="file-input-wrapper">
// // // //                 <FaUpload /> Upload Images
// // // //                 <input type="file" multiple accept="image/*" onChange={handleImageUpload} />
// // // //               </div>
// // // //               {formData.images.length > 0 && (
// // // //                 <ul className="file-list">
// // // //                   {formData.images.map((file, index) => (
// // // //                     <li key={`image-${index}`}>{file.name}</li>
// // // //                   ))}
// // // //                 </ul>
// // // //               )}
// // // //             </div>
// // // //             <div className="form-group">
// // // //               <label>Documents (optional)</label>
// // // //               <div className="file-input-wrapper">
// // // //                 <FaUpload /> Upload Documents
// // // //                 <input type="file" multiple accept=".pdf,.doc,.docx" onChange={handleDocumentUpload} />
// // // //               </div>
// // // //               {formData.documents.length > 0 && (
// // // //                 <ul className="file-list">
// // // //                   {formData.documents.map((file, index) => (
// // // //                     <li key={`doc-${index}`}>{file.name}</li>
// // // //                   ))}
// // // //                 </ul>
// // // //               )}
// // // //             </div>
// // // //           </div>
// // // //         );
// // // //       case 4:
// // // //         return (
// // // //           <div className="step-content">
// // // //             <div className="step-header">
// // // //               <h2>Review & Submit</h2>
// // // //               <p>Check your details before submission</p>
// // // //             </div>
// // // //             <div className="review-item">
// // // //               <strong>Title:</strong> {formData.title || 'N/A'}
// // // //             </div>
// // // //             <div className="review-item">
// // // //               <strong>Description:</strong> {formData.description || 'N/A'}
// // // //             </div>
// // // //             <div className="review-item">
// // // //               <strong>Category:</strong> {formData.category || 'N/A'}
// // // //             </div>
// // // //             <div className="review-item">
// // // //               <strong>Funding Goal:</strong> ${formData.fundingGoal || '0'}
// // // //             </div>
// // // //             <div className="review-item">
// // // //               <strong>Images:</strong>{' '}
// // // //               {formData.images.length > 0 ? formData.images.map((f) => f.name).join(', ') : 'None'}
// // // //             </div>
// // // //             <div className="review-item">
// // // //               <strong>Documents:</strong>{' '}
// // // //               {formData.documents.length > 0 ? formData.documents.map((f) => f.name).join(', ') : 'None'}
// // // //             </div>
// // // //           </div>
// // // //         );
// // // //       default:
// // // //         return null;
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="new-project-form-overlay">
// // // //       <div className="new-project-form">
// // // //         <div className="form-header">
// // // //           <h2>Create New Project</h2>
// // // //           <button className="close-btn" onClick={onClose}>
// // // //             <FaTimes />
// // // //           </button>
// // // //         </div>

// // // //         <div className="progress-container">
// // // //           <div className="progress-steps">
// // // //             {steps.map((step) => (
// // // //               <div
// // // //                 key={step.id}
// // // //                 className={`progress-step ${currentStep >= step.id ? 'active' : ''}`}
// // // //                 onClick={() => currentStep > step.id && setCurrentStep(step.id)}
// // // //               >
// // // //                 <div className="step-icon">{step.icon}</div>
// // // //                 <div className="step-title">{step.title}</div>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //           <div className="progress-bar">
// // // //             <div className="progress-fill" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
// // // //           </div>
// // // //         </div>

// // // //         <form onSubmit={handleSubmit}>
// // // //           {getStepContent()}
// // // //           {submitError && (
// // // //             <div className="error-message submit-error">
// // // //               <FaExclamationTriangle /> {submitError}
// // // //             </div>
// // // //           )}
// // // //           {successMessage && (
// // // //             <div className="success-message">
// // // //               <FaCheck /> {successMessage}
// // // //             </div>
// // // //           )}
// // // //           <div className="form-actions">
// // // //             {currentStep > 1 && (
// // // //               <button type="button" className="btn btn-secondary" onClick={prevStep}>
// // // //                 <FaArrowLeft /> Previous
// // // //               </button>
// // // //             )}
// // // //             {currentStep < steps.length ? (
// // // //               <button type="button" className="btn btn-primary" onClick={nextStep}>
// // // //                 Next <FaArrowRight />
// // // //               </button>
// // // //             ) : (
// // // //               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
// // // //                 {isSubmitting ? 'Submitting...' : (
// // // //                   <>
// // // //                     <FaCheck /> Submit
// // // //                   </>
// // // //                 )}
// // // //               </button>
// // // //             )}
// // // //           </div>
// // // //         </form>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default NewProjectForm;











// // // // src/components/NewProjectForm.jsx
// // // import React, { useState } from 'react';
// // // import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaUpload, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
// // // import './NewProjectForm.css';

// // // const NewProjectForm = ({ onClose, onSubmit }) => {
// // //   const [currentStep, setCurrentStep] = useState(1);
// // //   const [formData, setFormData] = useState({
// // //     title: '',
// // //     description: '',
// // //     category: 'Technology',
// // //     fundingGoal: '',
// // //     endDate: '', // Added endDate field
// // //     images: [],
// // //     documents: [],
// // //   });
// // //   const [errors, setErrors] = useState({});
// // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // //   const [submitError, setSubmitError] = useState(null);
// // //   const [successMessage, setSuccessMessage] = useState('');

// // //   const categories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];

// // //   const steps = [
// // //     { id: 1, title: 'Project Details', icon: '📋' },
// // //     { id: 2, title: 'Funding Details', icon: '💰' },
// // //     { id: 3, title: 'Project Media', icon: '📸' },
// // //     { id: 4, title: 'Review & Submit', icon: '✅' },
// // //   ];

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData({ ...formData, [name]: value || '' });
// // //     setErrors((prev) => ({ ...prev, [name]: '' }));
// // //     setSubmitError(null);
// // //   };

// // //   const handleImageUpload = (e) => {
// // //     const files = Array.from(e.target.files);
// // //     setFormData({ ...formData, images: files });
// // //     setErrors((prev) => ({ ...prev, images: '' }));
// // //   };

// // //   const handleDocumentUpload = (e) => {
// // //     const files = Array.from(e.target.files);
// // //     setFormData({ ...formData, documents: files });
// // //     setErrors((prev) => ({ ...prev, documents: '' }));
// // //   };

// // //   const validateStep = (step) => {
// // //     const newErrors = {};
// // //     if (step === 1) {
// // //       if (!formData.title.trim()) newErrors.title = 'Title is required';
// // //       if (!formData.description.trim()) newErrors.description = 'Description is required';
// // //       if (formData.description.trim().length < 50) newErrors.description = 'Description must be at least 50 characters';
// // //       if (!formData.category) newErrors.category = 'Category is required';
// // //     }
// // //     if (step === 2) {
// // //       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
// // //       if (formData.fundingGoal && (isNaN(formData.fundingGoal) || Number(formData.fundingGoal) <= 0)) {
// // //         newErrors.fundingGoal = 'Funding goal must be a positive number';
// // //       }
// // //       if (formData.fundingGoal && Number(formData.fundingGoal) < 100) {
// // //         newErrors.fundingGoal = 'Funding goal must be at least $100';
// // //       }
// // //       if (!formData.endDate) newErrors.endDate = 'End date is required';
// // //       if (formData.endDate && new Date(formData.endDate) <= new Date()) {
// // //         newErrors.endDate = 'End date must be in the future';
// // //       }
// // //     }
// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // //   const nextStep = () => {
// // //     if (validateStep(currentStep)) setCurrentStep((prev) => Math.min(prev + 1, steps.length));
// // //   };

// // //   const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     if (validateStep(currentStep)) {
// // //       setIsSubmitting(true);
// // //       setSubmitError(null);
// // //       try {
// // //         const submissionData = new FormData();
// // //         submissionData.append('title', formData.title);
// // //         submissionData.append('description', formData.description);
// // //         submissionData.append('category', formData.category);
// // //         submissionData.append('fundingGoal', Number(formData.fundingGoal));
// // //         submissionData.append('endDate', formData.endDate); // Added endDate
// // //         formData.images.forEach((file) => {
// // //           submissionData.append('images', file);
// // //         });
// // //         formData.documents.forEach((file) => {
// // //           submissionData.append('documents', file);
// // //         });

// // //         await onSubmit(submissionData);
// // //         setSuccessMessage('Project submitted successfully! It will be open for funding for 2 months after admin approval.');
// // //         setFormData({
// // //           title: '',
// // //           description: '',
// // //           category: 'Technology',
// // //           fundingGoal: '',
// // //           endDate: '',
// // //           images: [],
// // //           documents: [],
// // //         });
// // //         setCurrentStep(1);
// // //       } catch (err) {
// // //         setSubmitError(err.response?.data?.message || 'Failed to submit project. Please try again.');
// // //       } finally {
// // //         setIsSubmitting(false);
// // //       }
// // //     }
// // //   };

// // //   const getStepContent = () => {
// // //     switch (currentStep) {
// // //       case 1:
// // //         return (
// // //           <div className="step-content">
// // //             <div className="step-header">
// // //               <h2>Project Details</h2>
// // //               <p>Tell us about your project</p>
// // //             </div>
// // //             <div className="form-group">
// // //               <label>Title *</label>
// // //               <input
// // //                 type="text"
// // //                 name="title"
// // //                 value={formData.title || ''}
// // //                 onChange={handleChange}
// // //                 placeholder="Enter project title"
// // //                 className={errors.title ? 'error' : ''}
// // //               />
// // //               {errors.title && <span className="error-message">{errors.title}</span>}
// // //             </div>
// // //             <div className="form-group">
// // //               <label>Description *</label>
// // //               <textarea
// // //                 name="description"
// // //                 value={formData.description || ''}
// // //                 onChange={handleChange}
// // //                 rows="6"
// // //                 placeholder="Enter detailed description"
// // //                 className={errors.description ? 'error' : ''}
// // //               />
// // //               {errors.description && <span className="error-message">{errors.description}</span>}
// // //             </div>
// // //             <div className="form-group">
// // //               <label>Category *</label>
// // //               <select name="category" value={formData.category || 'Technology'} onChange={handleChange}>
// // //                 {categories.map((cat) => (
// // //                   <option key={cat} value={cat}>
// // //                     {cat}
// // //                   </option>
// // //                 ))}
// // //               </select>
// // //               {errors.category && <span className="error-message">{errors.category}</span>}
// // //             </div>
// // //           </div>
// // //         );
// // //       case 2:
// // //         return (
// // //           <div className="step-content">
// // //             <div className="step-header">
// // //               <h2>Funding Details</h2>
// // //               <p>Set your funding goal and end date</p>
// // //             </div>
// // //             <div className="form-group">
// // //               <label>Funding Goal ($) *</label>
// // //               <input
// // //                 type="number"
// // //                 name="fundingGoal"
// // //                 value={formData.fundingGoal || ''}
// // //                 onChange={handleChange}
// // //                 min="100"
// // //                 placeholder="1000"
// // //                 className={errors.fundingGoal ? 'error' : ''}
// // //               />
// // //               {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
// // //             </div>
// // //             <div className="form-group">
// // //               <label>End Date *</label>
// // //               <input
// // //                 type="date"
// // //                 name="endDate"
// // //                 value={formData.endDate || ''}
// // //                 onChange={handleChange}
// // //                 min={new Date().toISOString().split('T')[0]} // Prevent past dates
// // //                 className={errors.endDate ? 'error' : ''}
// // //               />
// // //               {errors.endDate && <span className="error-message">{errors.endDate}</span>}
// // //             </div>
// // //             <div className="info-message">
// // //               <FaInfoCircle /> Projects will be open for funding for 2 months after admin approval.
// // //             </div>
// // //           </div>
// // //         );
// // //       case 3:
// // //         return (
// // //           <div className="step-content">
// // //             <div className="step-header">
// // //               <h2>Project Media</h2>
// // //               <p>Add images and documents</p>
// // //             </div>
// // //             <div className="form-group">
// // //               <label>Images (optional)</label>
// // //               <div className="file-input-wrapper">
// // //                 <FaUpload /> Upload Images
// // //                 <input type="file" multiple accept="image/*" onChange={handleImageUpload} />
// // //               </div>
// // //               {formData.images.length > 0 && (
// // //                 <ul className="file-list">
// // //                   {formData.images.map((file, index) => (
// // //                     <li key={`image-${index}`}>{file.name}</li>
// // //                   ))}
// // //                 </ul>
// // //               )}
// // //             </div>
// // //             <div className="form-group">
// // //               <label>Documents (optional)</label>
// // //               <div className="file-input-wrapper">
// // //                 <FaUpload /> Upload Documents
// // //                 <input type="file" multiple accept=".pdf,.doc,.docx" onChange={handleDocumentUpload} />
// // //               </div>
// // //               {formData.documents.length > 0 && (
// // //                 <ul className="file-list">
// // //                   {formData.documents.map((file, index) => (
// // //                     <li key={`doc-${index}`}>{file.name}</li>
// // //                   ))}
// // //                 </ul>
// // //               )}
// // //             </div>
// // //           </div>
// // //         );
// // //       case 4:
// // //         return (
// // //           <div className="step-content">
// // //             <div className="step-header">
// // //               <h2>Review & Submit</h2>
// // //               <p>Check your details before submission</p>
// // //             </div>
// // //             <div className="review-item">
// // //               <strong>Title:</strong> {formData.title || 'N/A'}
// // //             </div>
// // //             <div className="review-item">
// // //               <strong>Description:</strong> {formData.description || 'N/A'}
// // //             </div>
// // //             <div className="review-item">
// // //               <strong>Category:</strong> {formData.category || 'N/A'}
// // //             </div>
// // //             <div className="review-item">
// // //               <strong>Funding Goal:</strong> ${formData.fundingGoal || '0'}
// // //             </div>
// // //             <div className="review-item">
// // //               <strong>End Date:</strong> {formData.endDate || 'N/A'}
// // //             </div>
// // //             <div className="review-item">
// // //               <strong>Images:</strong>{' '}
// // //               {formData.images.length > 0 ? formData.images.map((f) => f.name).join(', ') : 'None'}
// // //             </div>
// // //             <div className="review-item">
// // //               <strong>Documents:</strong>{' '}
// // //               {formData.documents.length > 0 ? formData.documents.map((f) => f.name).join(', ') : 'None'}
// // //             </div>
// // //           </div>
// // //         );
// // //       default:
// // //         return null;
// // //     }
// // //   };

// // //   return (
// // //     <div className="new-project-form-overlay">
// // //       <div className="new-project-form">
// // //         <div className="form-header">
// // //           <h2>Create New Project</h2>
// // //           <button className="close-btn" onClick={onClose}>
// // //             <FaTimes />
// // //           </button>
// // //         </div>

// // //         <div className="progress-container">
// // //           <div className="progress-steps">
// // //             {steps.map((step) => (
// // //               <div
// // //                 key={step.id}
// // //                 className={`progress-step ${currentStep >= step.id ? 'active' : ''}`}
// // //                 onClick={() => currentStep > step.id && setCurrentStep(step.id)}
// // //               >
// // //                 <div className="step-icon">{step.icon}</div>
// // //                 <div className="step-title">{step.title}</div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //           <div className="progress-bar">
// // //             <div className="progress-fill" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
// // //           </div>
// // //         </div>

// // //         <form onSubmit={handleSubmit}>
// // //           {getStepContent()}
// // //           {submitError && (
// // //             <div className="error-message submit-error">
// // //               <FaExclamationTriangle /> {submitError}
// // //             </div>
// // //           )}
// // //           {successMessage && (
// // //             <div className="success-message">
// // //               <FaCheck /> {successMessage}
// // //             </div>
// // //           )}
// // //           <div className="form-actions">
// // //             {currentStep > 1 && (
// // //               <button type="button" className="btn btn-secondary" onClick={prevStep}>
// // //                 <FaArrowLeft /> Previous
// // //               </button>
// // //             )}
// // //             {currentStep < steps.length ? (
// // //               <button type="button" className="btn btn-primary" onClick={nextStep}>
// // //                 Next <FaArrowRight />
// // //               </button>
// // //             ) : (
// // //               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
// // //                 {isSubmitting ? 'Submitting...' : (
// // //                   <>
// // //                     <FaCheck /> Submit
// // //                   </>
// // //                 )}
// // //               </button>
// // //             )}
// // //           </div>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default NewProjectForm;


// // import React, { useState } from 'react';
// // import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaUpload, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
// // import './NewProjectForm.css';

// // const NewProjectForm = ({ onClose, onSubmit }) => {
// //   const [currentStep, setCurrentStep] = useState(1);
// //   const [formData, setFormData] = useState({
// //     title: '',
// //     description: '',
// //     category: 'Technology',
// //     fundingGoal: '',
// //     images: [], // Array of File objects
// //     documents: [], // Array of File objects
// //   });
// //   const [errors, setErrors] = useState({});
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [submitError, setSubmitError] = useState(null);
// //   const [successMessage, setSuccessMessage] = useState('');

// //   const categories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];

// //   const steps = [
// //     { id: 1, title: 'Project Details', icon: '📋' },
// //     { id: 2, title: 'Funding Details', icon: '💰' },
// //     { id: 3, title: 'Project Media', icon: '📸' },
// //     { id: 4, title: 'Review & Submit', icon: '✅' },
// //   ];

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData({ ...formData, [name]: value || '' }); // Ensure no undefined values
// //     setErrors((prev) => ({ ...prev, [name]: '' }));
// //     setSubmitError(null);
// //   };

// //   const handleImageUpload = (e) => {
// //     const files = Array.from(e.target.files);
// //     setFormData({ ...formData, images: files }); // Store File objects
// //     setErrors((prev) => ({ ...prev, images: '' }));
// //   };

// //   const handleDocumentUpload = (e) => {
// //     const files = Array.from(e.target.files);
// //     setFormData({ ...formData, documents: files }); // Store File objects
// //     setErrors((prev) => ({ ...prev, documents: '' }));
// //   };

// //   const validateStep = (step) => {
// //     const newErrors = {};
// //     if (step === 1) {
// //       if (!formData.title.trim()) newErrors.title = 'Title is required';
// //       if (!formData.description.trim()) newErrors.description = 'Description is required';
// //       if (formData.description.trim().length < 50) newErrors.description = 'Description must be at least 50 characters';
// //       if (!formData.category) newErrors.category = 'Category is required';
// //     }
// //     if (step === 2) {
// //       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
// //       if (formData.fundingGoal && (isNaN(formData.fundingGoal) || Number(formData.fundingGoal) <= 0)) {
// //         newErrors.fundingGoal = 'Funding goal must be a positive number';
// //       }
// //       if (formData.fundingGoal && Number(formData.fundingGoal) < 100) {
// //         newErrors.fundingGoal = 'Funding goal must be at least $100';
// //       }
// //     }
// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const nextStep = () => {
// //     if (validateStep(currentStep)) setCurrentStep((prev) => Math.min(prev + 1, steps.length));
// //   };

// //   const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (validateStep(currentStep)) {
// //       setIsSubmitting(true);
// //       setSubmitError(null);
// //       try {
// //         // Prepare FormData for file uploads
// //         const submissionData = new FormData();
// //         submissionData.append('title', formData.title);
// //         submissionData.append('description', formData.description);
// //         submissionData.append('category', formData.category);
// //         submissionData.append('fundingGoal', Number(formData.fundingGoal));
// //         formData.images.forEach((file) => submissionData.append('images', file));
// //         formData.documents.forEach((file) => submissionData.append('documents', file));

// //         await onSubmit(submissionData);
// //         setSuccessMessage('Project submitted successfully! It will be open for funding for 2 months after admin approval.');
// //         setFormData({
// //           title: '',
// //           description: '',
// //           category: 'Technology',
// //           fundingGoal: '',
// //           images: [],
// //           documents: [],
// //         });
// //         setCurrentStep(1);
// //       } catch (err) {
// //         setSubmitError(err.response?.data?.message || 'Failed to submit project. Please try again.');
// //       } finally {
// //         setIsSubmitting(false);
// //       }
// //     }
// //   };

// //   const getStepContent = () => {
// //     switch (currentStep) {
// //       case 1:
// //         return (
// //           <div className="step-content">
// //             <div className="step-header">
// //               <h2>Project Details</h2>
// //               <p>Tell us about your project</p>
// //             </div>
// //             <div className="form-group">
// //               <label>Title *</label>
// //               <input
// //                 type="text"
// //                 name="title"
// //                 value={formData.title || ''} // Ensure controlled
// //                 onChange={handleChange}
// //                 placeholder="Enter project title"
// //                 className={errors.title ? 'error' : ''}
// //               />
// //               {errors.title && <span className="error-message">{errors.title}</span>}
// //             </div>
// //             <div className="form-group">
// //               <label>Description *</label>
// //               <textarea
// //                 name="description"
// //                 value={formData.description || ''} // Ensure controlled
// //                 onChange={handleChange}
// //                 rows="6"
// //                 placeholder="Enter detailed description"
// //                 className={errors.description ? 'error' : ''}
// //               />
// //               {errors.description && <span className="error-message">{errors.description}</span>}
// //             </div>
// //             <div className="form-group">
// //               <label>Category *</label>
// //               <select name="category" value={formData.category || 'Technology'} onChange={handleChange}>
// //                 {categories.map((cat) => (
// //                   <option key={cat} value={cat}>
// //                     {cat}
// //                   </option>
// //                 ))}
// //               </select>
// //               {errors.category && <span className="error-message">{errors.category}</span>}
// //             </div>
// //           </div>
// //         );
// //       case 2:
// //         return (
// //           <div className="step-content">
// //             <div className="step-header">
// //               <h2>Funding Details</h2>
// //               <p>Set your funding goal</p>
// //             </div>
// //             <div className="form-group">
// //               <label>Funding Goal ($) *</label>
// //               <input
// //                 type="number"
// //                 name="fundingGoal"
// //                 value={formData.fundingGoal || ''} // Ensure controlled
// //                 onChange={handleChange}
// //                 min="100"
// //                 placeholder="1000"
// //                 className={errors.fundingGoal ? 'error' : ''}
// //               />
// //               {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
// //             </div>
// //             <div className="info-message">
// //               <FaInfoCircle /> Projects will be open for funding for 2 months after admin approval.
// //             </div>
// //           </div>
// //         );
// //       case 3:
// //         return (
// //           <div className="step-content">
// //             <div className="step-header">
// //               <h2>Project Media</h2>
// //               <p>Add images and documents</p>
// //             </div>
// //             <div className="form-group">
// //               <label>Images (optional)</label>
// //               <div className="file-input-wrapper">
// //                 <FaUpload /> Upload Images
// //                 <input type="file" multiple accept="image/*" onChange={handleImageUpload} />
// //               </div>
// //               {formData.images.length > 0 && (
// //                 <ul className="file-list">
// //                   {formData.images.map((file, index) => (
// //                     <li key={`image-${index}`}>{file.name}</li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>
// //             <div className="form-group">
// //               <label>Documents (optional)</label>
// //               <div className="file-input-wrapper">
// //                 <FaUpload /> Upload Documents
// //                 <input type="file" multiple accept=".pdf,.doc,.docx" onChange={handleDocumentUpload} />
// //               </div>
// //               {formData.documents.length > 0 && (
// //                 <ul className="file-list">
// //                   {formData.documents.map((file, index) => (
// //                     <li key={`doc-${index}`}>{file.name}</li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>
// //           </div>
// //         );
// //       case 4:
// //         return (
// //           <div className="step-content">
// //             <div className="step-header">
// //               <h2>Review & Submit</h2>
// //               <p>Check your details before submission</p>
// //             </div>
// //             <div className="review-item">
// //               <strong>Title:</strong> {formData.title || 'N/A'}
// //             </div>
// //             <div className="review-item">
// //               <strong>Description:</strong> {formData.description || 'N/A'}
// //             </div>
// //             <div className="review-item">
// //               <strong>Category:</strong> {formData.category || 'N/A'}
// //             </div>
// //             <div className="review-item">
// //               <strong>Funding Goal:</strong> ${formData.fundingGoal || '0'}
// //             </div>
// //             <div className="review-item">
// //               <strong>Images:</strong>{' '}
// //               {formData.images.length > 0 ? formData.images.map((f) => f.name).join(', ') : 'None'}
// //             </div>
// //             <div className="review-item">
// //               <strong>Documents:</strong>{' '}
// //               {formData.documents.length > 0 ? formData.documents.map((f) => f.name).join(', ') : 'None'}
// //             </div>
// //           </div>
// //         );
// //       default:
// //         return null;
// //     }
// //   };

// //   return (
// //     <div className="new-project-form-overlay">
// //       <div className="new-project-form">
// //         <div className="form-header">
// //           <h2>Create New Project</h2>
// //           <button className="close-btn" onClick={onClose}>
// //             <FaTimes />
// //           </button>
// //         </div>

// //         <div className="progress-container">
// //           <div className="progress-steps">
// //             {steps.map((step) => (
// //               <div
// //                 key={step.id}
// //                 className={`progress-step ${currentStep >= step.id ? 'active' : ''}`}
// //                 onClick={() => currentStep > step.id && setCurrentStep(step.id)}
// //               >
// //                 <div className="step-icon">{step.icon}</div>
// //                 <div className="step-title">{step.title}</div>
// //               </div>
// //             ))}
// //           </div>
// //           <div className="progress-bar">
// //             <div className="progress-fill" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
// //           </div>
// //         </div>

// //         <form onSubmit={handleSubmit}>
// //           {getStepContent()}
// //           {submitError && (
// //             <div className="error-message submit-error">
// //               <FaExclamationTriangle /> {submitError}
// //             </div>
// //           )}
// //           {successMessage && (
// //             <div className="success-message">
// //               <FaCheck /> {successMessage}
// //             </div>
// //           )}
// //           <div className="form-actions">
// //             {currentStep > 1 && (
// //               <button type="button" className="btn btn-secondary" onClick={prevStep}>
// //                 <FaArrowLeft /> Previous
// //               </button>
// //             )}
// //             {currentStep < steps.length ? (
// //               <button type="button" className="btn btn-primary" onClick={nextStep}>
// //                 Next <FaArrowRight />
// //               </button>
// //             ) : (
// //               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
// //                 {isSubmitting ? 'Submitting...' : (
// //                   <>
// //                     <FaCheck /> Submit
// //                   </>
// //                 )}
// //               </button>
// //             )}
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default NewProjectForm;




// // src/components/dashboard/NewProjectForm.jsx
// import React, { useState } from 'react';
// import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaUpload, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
// import './NewProjectForm.css';

// const NewProjectForm = ({ onClose, onSubmit }) => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     category: 'Technology',
//     fundingGoal: '',
//     images: [],
//     documents: []
//   });
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitError, setSubmitError] = useState(null);
//   const [successMessage, setSuccessMessage] = useState('');

//   const categories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];

//   const steps = [
//     { id: 1, title: 'Project Details', icon: '📋' },
//     { id: 2, title: 'Funding Details', icon: '💰' },
//     { id: 3, title: 'Project Media', icon: '📸' },
//     { id: 4, title: 'Review & Submit', icon: '✅' }
//   ];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value || '' });
//     setErrors((prev) => ({ ...prev, [name]: '' }));
//     setSubmitError(null);
//   };

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);
//     setFormData({ ...formData, images: files });
//     setErrors((prev) => ({ ...prev, images: '' }));
//   };

//   const handleDocumentUpload = (e) => {
//     const files = Array.from(e.target.files);
//     setFormData({ ...formData, documents: files });
//     setErrors((prev) => ({ ...prev, documents: '' }));
//   };

//   const validateStep = (step) => {
//     const newErrors = {};
//     if (step === 1) {
//       if (!formData.title.trim()) newErrors.title = 'Title is required';
//       if (!formData.description.trim()) newErrors.description = 'Description is required';
//       if (formData.description.trim().length < 50) newErrors.description = 'Description must be at least 50 characters';
//       if (!formData.category) newErrors.category = 'Category is required';
//     }
//     if (step === 2) {
//       if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
//       if (formData.fundingGoal && (isNaN(formData.fundingGoal) || Number(formData.fundingGoal) <= 0)) {
//         newErrors.fundingGoal = 'Funding goal must be a positive number';
//       }
//       if (formData.fundingGoal && Number(formData.fundingGoal) < 100) {
//         newErrors.fundingGoal = 'Funding goal must be at least $100';
//       }
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const nextStep = () => {
//     if (validateStep(currentStep)) setCurrentStep((prev) => Math.min(prev + 1, steps.length));
//   };

//   const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (validateStep(currentStep)) {
//       setIsSubmitting(true);
//       setSubmitError(null);
//       try {
//         const submissionData = new FormData();
//         submissionData.append('title', formData.title);
//         submissionData.append('description', formData.description);
//         submissionData.append('category', formData.category);
//         submissionData.append('fundingGoal', Number(formData.fundingGoal));
//         formData.images.forEach((file) => submissionData.append('images', file));
//         formData.documents.forEach((file) => submissionData.append('documents', file));

//         // Debug FormData
//         console.log('FormData Contents:');
//         for (let [key, value] of submissionData.entries()) {
//           console.log(`${key}:`, value instanceof File ? value.name : value);
//         }

//         await onSubmit(submissionData);
//         setSuccessMessage('Project submitted successfully! It will be open for funding for 2 months after admin approval.');
//         setFormData({
//           title: '',
//           description: '',
//           category: 'Technology',
//           fundingGoal: '',
//           images: [],
//           documents: []
//         });
//         setCurrentStep(1);
//       } catch (err) {
//         setSubmitError(err.response?.data?.message || 'Failed to submit project. Please try again.');
//         console.error('Submission error:', err.response?.data);
//       } finally {
//         setIsSubmitting(false);
//       }
//     }
//   };

//   const getStepContent = () => {
//     switch (currentStep) {
//       case 1:
//         return (
//           <div className="step-content">
//             <div className="step-header">
//               <h2>Project Details</h2>
//               <p>Tell us about your project</p>
//             </div>
//             <div className="form-group">
//               <label>Title *</label>
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title || ''}
//                 onChange={handleChange}
//                 placeholder="Enter project title"
//                 className={errors.title ? 'error' : ''}
//               />
//               {errors.title && <span className="error-message">{errors.title}</span>}
//             </div>
//             <div className="form-group">
//               <label>Description *</label>
//               <textarea
//                 name="description"
//                 value={formData.description || ''}
//                 onChange={handleChange}
//                 rows="6"
//                 placeholder="Enter detailed description"
//                 className={errors.description ? 'error' : ''}
//               />
//               {errors.description && <span className="error-message">{errors.description}</span>}
//             </div>
//             <div className="form-group">
//               <label>Category *</label>
//               <select name="category" value={formData.category || 'Technology'} onChange={handleChange}>
//                 {categories.map((cat) => (
//                   <option key={cat} value={cat}>
//                     {cat}
//                   </option>
//                 ))}
//               </select>
//               {errors.category && <span className="error-message">{errors.category}</span>}
//             </div>
//           </div>
//         );
//       case 2:
//         return (
//           <div className="step-content">
//             <div className="step-header">
//               <h2>Funding Details</h2>
//               <p>Set your funding goal</p>
//             </div>
//             <div className="form-group">
//               <label>Funding Goal ($) *</label>
//               <input
//                 type="number"
//                 name="fundingGoal"
//                 value={formData.fundingGoal || ''}
//                 onChange={handleChange}
//                 min="100"
//                 placeholder="1000"
//                 className={errors.fundingGoal ? 'error' : ''}
//               />
//               {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
//             </div>
//             <div className="info-message">
//               <FaInfoCircle /> Projects will be open for funding for 2 months after admin approval.
//             </div>
//           </div>
//         );
//       case 3:
//         return (
//           <div className="step-content">
//             <div className="step-header">
//               <h2>Project Media</h2>
//               <p>Add images and documents (optional)</p>
//             </div>
//             <div className="form-group">
//               <label>Images (optional)</label>
//               <div className="file-input-wrapper">
//                 <FaUpload /> Upload Images
//                 <input type="file" multiple accept="image/jpeg,image/png" onChange={handleImageUpload} />
//               </div>
//               {formData.images.length > 0 && (
//                 <ul className="file-list">
//                   {formData.images.map((file, index) => (
//                     <li key={`image-${index}`}>{file.name}</li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//             <div className="form-group">
//               <label>Documents (optional)</label>
//               <div className="file-input-wrapper">
//                 <FaUpload /> Upload Documents
//                 <input type="file" multiple accept=".pdf,.doc,.docx" onChange={handleDocumentUpload} />
//               </div>
//               {formData.documents.length > 0 && (
//                 <ul className="file-list">
//                   {formData.documents.map((file, index) => (
//                     <li key={`doc-${index}`}>{file.name}</li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </div>
//         );
//       case 4:
//         return (
//           <div className="step-content">
//             <div className="step-header">
//               <h2>Review & Submit</h2>
//               <p>Check your details before submission</p>
//             </div>
//             <div className="review-item">
//               <strong>Title:</strong> {formData.title || 'N/A'}
//             </div>
//             <div className="review-item">
//               <strong>Description:</strong> {formData.description || 'N/A'}
//             </div>
//             <div className="review-item">
//               <strong>Category:</strong> {formData.category || 'N/A'}
//             </div>
//             <div className="review-item">
//               <strong>Funding Goal:</strong> ${formData.fundingGoal || '0'}
//             </div>
//             <div className="review-item">
//               <strong>Images:</strong>{' '}
//               {formData.images.length > 0 ? formData.images.map((f) => f.name).join(', ') : 'None'}
//             </div>
//             <div className="review-item">
//               <strong>Documents:</strong>{' '}
//               {formData.documents.length > 0 ? formData.documents.map((f) => f.name).join(', ') : 'None'}
//             </div>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="new-project-form-overlay">
//       <div className="new-project-form">
//         <div className="form-header">
//           <h2>Create New Project</h2>
//           <button className="close-btn" onClick={onClose}>
//             <FaTimes />
//           </button>
//         </div>

//         <div className="progress-container">
//           <div className="progress-steps">
//             {steps.map((step) => (
//               <div
//                 key={step.id}
//                 className={`progress-step ${currentStep >= step.id ? 'active' : ''}`}
//                 onClick={() => currentStep > step.id && setCurrentStep(step.id)}
//               >
//                 <div className="step-icon">{step.icon}</div>
//                 <div className="step-title">{step.title}</div>
//               </div>
//             ))}
//           </div>
//           <div className="progress-bar">
//             <div className="progress-fill" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
//           </div>
//         </div>

//         <form onSubmit={handleSubmit}>
//           {getStepContent()}
//           {submitError && (
//             <div className="error-message submit-error">
//               <FaExclamationTriangle /> {submitError}
//             </div>
//           )}
//           {successMessage && (
//             <div className="success-message">
//               <FaCheck /> {successMessage}
//             </div>
//           )}
//           <div className="form-actions">
//             {currentStep > 1 && (
//               <button type="button" className="btn btn-secondary" onClick={prevStep}>
//                 <FaArrowLeft /> Previous
//               </button>
//             )}
//             {currentStep < steps.length ? (
//               <button type="button" className="btn btn-primary" onClick={nextStep}>
//                 Next <FaArrowRight />
//               </button>
//             ) : (
//               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
//                 {isSubmitting ? 'Submitting...' : (
//                   <>
//                     <FaCheck /> Submit
//                   </>
//                 )}
//               </button>
//             )}
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default NewProjectForm;




// src/components/dashboard/NewProjectForm.jsx
import React, { useState } from 'react';
import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaUpload, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
import './NewProjectForm.css';

const NewProjectForm = ({ onClose, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technology',
    fundingGoal: '',
    images: [],
    documents: []
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const categories = ['Technology', 'Healthcare', 'Education', 'Environment', 'Arts', 'Business', 'Other'];

  const steps = [
    { id: 1, title: 'Project Details', icon: '📋' },
    { id: 2, title: 'Funding Details', icon: '💰' },
    { id: 3, title: 'Project Media', icon: '📸' },
    { id: 4, title: 'Review & Submit', icon: '✅' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value || '' });
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitError(null);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, images: files });
    setErrors((prev) => ({ ...prev, images: '' }));
  };

  const handleDocumentUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, documents: files });
    setErrors((prev) => ({ ...prev, documents: '' }));
  };

  const triggerFileInput = (inputId) => {
    document.getElementById(inputId).click();
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = 'Title is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (formData.description.trim().length < 50) newErrors.description = 'Description must be at least 50 characters';
      if (!formData.category) newErrors.category = 'Category is required';
    }
    if (step === 2) {
      if (!formData.fundingGoal) newErrors.fundingGoal = 'Funding goal is required';
      if (formData.fundingGoal && (isNaN(formData.fundingGoal) || Number(formData.fundingGoal) <= 0)) {
        newErrors.fundingGoal = 'Funding goal must be a positive number';
      }
      if (formData.fundingGoal && Number(formData.fundingGoal) < 100) {
        newErrors.fundingGoal = 'Funding goal must be at least $100';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      setIsSubmitting(true);
      setSubmitError(null);
      
      try {
        // Create a delay of 5-6 seconds before submitting
        await new Promise(resolve => setTimeout(resolve, 5500));
        
        const submissionData = new FormData();
        submissionData.append('title', formData.title);
        submissionData.append('description', formData.description);
        submissionData.append('category', formData.category);
        submissionData.append('fundingGoal', Number(formData.fundingGoal));
        formData.images.forEach((file) => submissionData.append('images', file));
        formData.documents.forEach((file) => submissionData.append('documents', file));

        // Debug FormData
        console.log('FormData Contents:');
        for (let [key, value] of submissionData.entries()) {
          console.log(`${key}:`, value instanceof File ? value.name : value);
        }

        await onSubmit(submissionData);
        setSuccessMessage('Project submitted successfully! It will be open for funding for 2 months after admin approval.');
        setFormData({
          title: '',
          description: '',
          category: 'Technology',
          fundingGoal: '',
          images: [],
          documents: []
        });
        setCurrentStep(1);
      } catch (err) {
        setSubmitError(err.response?.data?.message || 'Failed to submit project. Please try again.');
        console.error('Submission error:', err.response?.data);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Project Details</h2>
              <p>Tell us about your project</p>
            </div>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title || ''}
                onChange={handleChange}
                placeholder="Enter project title"
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description || ''}
                onChange={handleChange}
                rows="6"
                placeholder="Enter detailed description"
                className={errors.description ? 'error' : ''}
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category || 'Technology'} onChange={handleChange}>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && <span className="error-message">{errors.category}</span>}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Funding Details</h2>
              <p>Set your funding goal</p>
            </div>
            <div className="form-group">
              <label>Funding Goal ($) *</label>
              <input
                type="number"
                name="fundingGoal"
                value={formData.fundingGoal || ''}
                onChange={handleChange}
                min="100"
                placeholder="1000"
                className={errors.fundingGoal ? 'error' : ''}
              />
              {errors.fundingGoal && <span className="error-message">{errors.fundingGoal}</span>}
            </div>
            <div className="info-message">
              <FaInfoCircle /> Projects will be open for funding for 2 months after admin approval.
            </div>
          </div>
        );
      case 3:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Project Media</h2>
              <p>Add images and documents (optional)</p>
            </div>
            <div className="form-group">
              <label>Images (optional)</label>
              <div className="file-input-container">
                <div 
                  className="file-input-button"
                  onClick={() => triggerFileInput('image-upload')}
                >
                  <FaUpload /> Upload Images
                </div>
                <input
                  id="image-upload"
                  type="file"
                  multiple
                  accept="image/jpeg,image/png"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                {formData.images.length > 0 && (
                  <ul className="file-list">
                    {formData.images.map((file, index) => (
                      <li key={`image-${index}`}>{file.name}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="form-group">
              <label>Documents (optional)</label>
              <div className="file-input-container">
                <div 
                  className="file-input-button"
                  onClick={() => triggerFileInput('document-upload')}
                >
                  <FaUpload /> Upload Documents
                </div>
                <input
                  id="document-upload"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx"
                  onChange={handleDocumentUpload}
                  style={{ display: 'none' }}
                />
                {formData.documents.length > 0 && (
                  <ul className="file-list">
                    {formData.documents.map((file, index) => (
                      <li key={`doc-${index}`}>{file.name}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Review & Submit</h2>
              <p>Check your details before submission</p>
            </div>
            <div className="review-item">
              <strong>Title:</strong> {formData.title || 'N/A'}
            </div>
            <div className="review-item">
              <strong>Description:</strong> {formData.description || 'N/A'}
            </div>
            <div className="review-item">
              <strong>Category:</strong> {formData.category || 'N/A'}
            </div>
            <div className="review-item">
              <strong>Funding Goal:</strong> ${formData.fundingGoal || '0'}
            </div>
            <div className="review-item">
              <strong>Images:</strong>{' '}
              {formData.images.length > 0 ? formData.images.map((f) => f.name).join(', ') : 'None'}
            </div>
            <div className="review-item">
              <strong>Documents:</strong>{' '}
              {formData.documents.length > 0 ? formData.documents.map((f) => f.name).join(', ') : 'None'}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    handleSubmit(e);
  };

  return (
    <div className="new-project-form-overlay">
      <div className="new-project-form">
        <div className="form-header">
          <h2>Create New Project</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="progress-container">
          <div className="progress-steps">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`progress-step ${currentStep >= step.id ? 'active' : ''}`}
                onClick={() => currentStep > step.id && setCurrentStep(step.id)}
              >
                <div className="step-icon">{step.icon}</div>
                <div className="step-title">{step.title}</div>
              </div>
            ))}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
          </div>
        </div>

        <form onSubmit={handleFinalSubmit}>
          {getStepContent()}
          {submitError && (
            <div className="error-message submit-error">
              <FaExclamationTriangle /> {submitError}
            </div>
          )}
          {successMessage && (
            <div className="success-message">
              <FaCheck /> {successMessage}
            </div>
          )}
          <div className="form-actions">
            {currentStep > 1 && (
              <button type="button" className="btn btn-secondary" onClick={prevStep}>
                <FaArrowLeft /> Previous
              </button>
            )}
            {currentStep < steps.length ? (
              <button type="button" className="btn btn-primary" onClick={nextStep}>
                Next <FaArrowRight />
              </button>
            ) : (
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : (
                  <>
                    <FaCheck /> Submit
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewProjectForm;