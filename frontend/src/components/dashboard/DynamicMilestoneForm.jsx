// // src/components/dashboard/DynamicMilestoneForm.jsx
// import React, { useState } from 'react';
// import { FaUpload, FaLink, FaPercentage, FaFileAlt, FaTimes, FaCheck } from 'react-icons/fa';
// import './DynamicMilestoneForm.css';

// const DynamicMilestoneForm = ({ projectId, onClose, onSuccess }) => {
//   const [milestoneType, setMilestoneType] = useState('prototype');
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     progressPercentage: 50,
//     proofDocuments: [],
//     demoLink: '',
//     investorUpdate: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
  
//   const milestoneTypes = [
//     { 
//       value: 'prototype', 
//       label: 'Prototype', 
//       description: 'Initial product demonstration',
//       icon: <FaFileAlt />,
//       color: '#6366f1'
//     },
//     { 
//       value: 'progress', 
//       label: '50% Progress', 
//       description: 'Halfway development milestone',
//       icon: <FaPercentage />,
//       color: '#10b981'
//     },
//     { 
//       value: 'final', 
//       label: 'Final Delivery', 
//       description: 'Completed product with demo',
//       icon: <FaCheck />,
//       color: '#8b5cf6'
//     }
//   ];

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleFileUpload = (e) => {
//     const files = Array.from(e.target.files);
//     setFormData(prev => ({
//       ...prev,
//       proofDocuments: [...prev.proofDocuments, ...files.map(file => file.name)]
//     }));
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === 'dragenter' || e.type === 'dragover') {
//       setDragActive(true);
//     } else if (e.type === 'dragleave') {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);
    
//     const files = Array.from(e.dataTransfer.files);
//     setFormData(prev => ({
//       ...prev,
//       proofDocuments: [...prev.proofDocuments, ...files.map(file => file.name)]
//     }));
//   };

//   const removeDocument = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       proofDocuments: prev.proofDocuments.filter((_, i) => i !== index)
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);
    
//     try {
//       const submissionData = {
//         projectId,
//         milestoneType,
//         ...formData
//       };
      
//       const response = await fetch('/api/creator/milestones/submit', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${localStorage.getItem('token')}`
//         },
//         body: JSON.stringify(submissionData)
//       });
      
//       const data = await response.json();
      
//       if (data.success) {
//         setSuccess(true);
//         setTimeout(() => {
//           onSuccess(data.submission);
//           onClose();
//         }, 2000);
//       } else {
//         setError(data.message || 'Failed to submit milestone');
//       }
//     } catch (error) {
//       console.error('Error submitting milestone:', error);
//       setError('Failed to submit milestone');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const renderMilestoneSpecificFields = () => {
//     switch (milestoneType) {
//       case 'prototype':
//         return (
//           <div className="milestone-form-section">
//             <h3>Prototype Documentation</h3>
//             <div className="file-upload-area">
//               <div 
//                 className={`file-drop-zone ${dragActive ? 'active' : ''}`}
//                 onDragEnter={handleDrag}
//                 onDragLeave={handleDrag}
//                 onDragOver={handleDrag}
//                 onDrop={handleDrop}
//               >
//                 <FaUpload className="upload-icon" />
//                 <p>Drag & drop files here or click to browse</p>
//                 <input
//                   type="file"
//                   id="proofDocuments"
//                   multiple
//                   onChange={handleFileUpload}
//                   className="file-input"
//                 />
//                 <label htmlFor="proofDocuments" className="file-label">
//                   Choose Files
//                 </label>
//               </div>
              
//               {formData.proofDocuments.length > 0 && (
//                 <div className="uploaded-files">
//                   <h4>Uploaded Files:</h4>
//                   {formData.proofDocuments.map((file, index) => (
//                     <div key={index} className="uploaded-file-item">
//                       <FaFileAlt />
//                       <span>{file}</span>
//                       <button 
//                         type="button"
//                         className="remove-file"
//                         onClick={() => removeDocument(index)}
//                       >
//                         <FaTimes />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         );
        
//       case 'progress':
//         return (
//           <>
//             <div className="milestone-form-section">
//               <h3>Progress Details</h3>
//               <div className="progress-input-container">
//                 <label>Progress Percentage</label>
//                 <div className="progress-slider">
//                   <input
//                     type="range"
//                     name="progressPercentage"
//                     min="0"
//                     max="100"
//                     value={formData.progressPercentage}
//                     onChange={handleInputChange}
//                     className="progress-range"
//                   />
//                   <div className="progress-value-display">
//                     <span>{formData.progressPercentage}%</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="milestone-form-section">
//               <h3>Progress Documentation</h3>
//               <div className="file-upload-area">
//                 <div 
//                   className={`file-drop-zone ${dragActive ? 'active' : ''}`}
//                   onDragEnter={handleDrag}
//                   onDragLeave={handleDrag}
//                   onDragOver={handleDrag}
//                   onDrop={handleDrop}
//                 >
//                   <FaUpload className="upload-icon" />
//                   <p>Drag & drop files here or click to browse</p>
//                   <input
//                     type="file"
//                     id="proofDocuments"
//                     multiple
//                     onChange={handleFileUpload}
//                     className="file-input"
//                   />
//                   <label htmlFor="proofDocuments" className="file-label">
//                     Choose Files
//                   </label>
//                 </div>
                
//                 {formData.proofDocuments.length > 0 && (
//                   <div className="uploaded-files">
//                     <h4>Uploaded Files:</h4>
//                     {formData.proofDocuments.map((file, index) => (
//                       <div key={index} className="uploaded-file-item">
//                         <FaFileAlt />
//                         <span>{file}</span>
//                         <button 
//                           type="button"
//                           className="remove-file"
//                           onClick={() => removeDocument(index)}
//                         >
//                           <FaTimes />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </>
//         );
        
//       case 'final':
//         return (
//           <>
//             <div className="milestone-form-section">
//               <h3>Product Demo</h3>
//               <div className="input-with-icon">
//                 <FaLink className="input-icon" />
//                 <input
//                   type="url"
//                   name="demoLink"
//                   value={formData.demoLink}
//                   onChange={handleInputChange}
//                   placeholder="https://example.com/demo"
//                   className="styled-input"
//                 />
//               </div>
//             </div>
            
//             <div className="milestone-form-section">
//               <h3>Investor Update</h3>
//               <textarea
//                 name="investorUpdate"
//                 value={formData.investorUpdate}
//                 onChange={handleInputChange}
//                 placeholder="Provide a comprehensive update for investors about the final product..."
//                 rows="4"
//                 className="styled-textarea"
//               ></textarea>
//             </div>
            
//             <div className="milestone-form-section">
//               <h3>Final Documentation</h3>
//               <div className="file-upload-area">
//                 <div 
//                   className={`file-drop-zone ${dragActive ? 'active' : ''}`}
//                   onDragEnter={handleDrag}
//                   onDragLeave={handleDrag}
//                   onDragOver={handleDrag}
//                   onDrop={handleDrop}
//                 >
//                   <FaUpload className="upload-icon" />
//                   <p>Drag & drop files here or click to browse</p>
//                   <input
//                     type="file"
//                     id="proofDocuments"
//                     multiple
//                     onChange={handleFileUpload}
//                     className="file-input"
//                   />
//                   <label htmlFor="proofDocuments" className="file-label">
//                     Choose Files
//                   </label>
//                 </div>
                
//                 {formData.proofDocuments.length > 0 && (
//                   <div className="uploaded-files">
//                     <h4>Uploaded Files:</h4>
//                     {formData.proofDocuments.map((file, index) => (
//                       <div key={index} className="uploaded-file-item">
//                         <FaFileAlt />
//                         <span>{file}</span>
//                         <button 
//                           type="button"
//                           className="remove-file"
//                           onClick={() => removeDocument(index)}
//                         >
//                           <FaTimes />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </>
//         );
        
//       default:
//         return null;
//     }
//   };

//   if (success) {
//     return (
//       <div className="milestone-form-overlay">
//         <div className="milestone-form-modal success-modal">
//           <div className="success-animation">
//             <div className="success-circle">
//               <FaCheck className="success-check" />
//             </div>
//           </div>
//           <h2>Milestone Submitted Successfully!</h2>
//           <p>Your milestone has been submitted and is now under review.</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="milestone-form-overlay">
//       <div className="milestone-form-modal">
//         <div className="milestone-form-header">
//           <h2>Submit Milestone</h2>
//           <button className="close-btn" onClick={onClose}>
//             <FaTimes />
//           </button>
//         </div>
        
//         <form onSubmit={handleSubmit} className="milestone-form">
//           <div className="milestone-form-section">
//             <h3>Milestone Type</h3>
//             <div className="milestone-type-selector">
//               {milestoneTypes.map(type => (
//                 <button
//                   key={type.value}
//                   type="button"
//                   className={`milestone-type-btn ${milestoneType === type.value ? 'active' : ''}`}
//                   onClick={() => setMilestoneType(type.value)}
//                   style={{ borderColor: type.color }}
//                 >
//                   <div className="milestone-type-icon" style={{ color: type.color }}>
//                     {type.icon}
//                   </div>
//                   <div className="milestone-type-content">
//                     <span className="milestone-type-label">{type.label}</span>
//                     <span className="milestone-type-desc">{type.description}</span>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
          
//           <div className="milestone-form-section">
//             <h3>Milestone Details</h3>
//             <div className="form-group">
//               <label>Title</label>
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder={`Enter ${milestoneType} milestone title`}
//                 className="styled-input"
//                 required
//               />
//             </div>
            
//             <div className="form-group">
//               <label>Description</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 placeholder={`Describe the ${milestoneType} milestone...`}
//                 rows="4"
//                 className="styled-textarea"
//                 required
//               ></textarea>
//             </div>
//           </div>
          
//           {renderMilestoneSpecificFields()}
          
//           {error && <div className="error-message">{error}</div>}
          
//           <div className="form-actions">
//             <button type="button" className="btn btn-outline" onClick={onClose}>
//               Cancel
//             </button>
//             <button type="submit" className="btn btn-primary" disabled={loading}>
//               {loading ? (
//                 <>
//                   <span className="spinner"></span>
//                   Submitting...
//                 </>
//               ) : (
//                 'Submit Milestone'
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default DynamicMilestoneForm;


import React, { useState } from 'react';
import { FaUpload, FaLink, FaPercentage, FaFileAlt, FaTimes, FaCheck } from 'react-icons/fa';
import './DynamicMilestoneForm.css';
import { creatorAPI } from '../../services/api'; // Ensure API import is correct

const DynamicMilestoneForm = ({ projectId, onClose, onSuccess }) => {
  // STATE: Milestone Type Index (0, 1, or 2)
  const [milestoneType, setMilestoneType] = useState(0); 
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    progressPercentage: 50,
    proofDocuments: [],
    demoLink: '',
    investorUpdate: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  // CONFIG: Milestone Types (Index based)
  const milestoneTypes = [
    { 
      index: 0, // Explicit index
      label: 'Milestone 1: Initial Development', 
      description: 'Project initialization and core features setup.',
      icon: <FaFileAlt />,
      color: '#6366f1'
    },
    { 
      index: 1, 
      label: 'Milestone 2: Beta Release', 
      description: 'Core features complete and beta testing phase.',
      icon: <FaPercentage />,
      color: '#10b981'
    },
    { 
      index: 2, 
      label: 'Milestone 3: Final Delivery', 
      description: 'Bug fixes, final polish, and full product launch.',
      icon: <FaCheck />,
      color: '#8b5cf6'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      proofDocuments: [...prev.proofDocuments, ...files.map(file => file.name)]
    }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    setFormData(prev => ({
      ...prev,
      proofDocuments: [...prev.proofDocuments, ...files.map(file => file.name)]
    }));
  };

  const removeDocument = (index) => {
    setFormData(prev => ({
      ...prev,
      proofDocuments: prev.proofDocuments.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      // DATA PREPARATION
      // Sending milestoneIndex (0, 1, 2) instead of string type
      const submissionData = {
        projectId,
        milestoneIndex: milestoneType, 
        description: formData.description,
        proofDocuments: formData.proofDocuments
      };
      
      // API CALL: Using the CORRECT endpoint
      // This calls POST /api/creator/milestones/request
      await creatorAPI.requestMilestone(submissionData);
      
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error submitting milestone:', error);
      // Better error handling
      const errorMsg = error.response?.data?.message || error.message || 'Failed to submit milestone';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const renderMilestoneSpecificFields = () => {
    // SAFETY CHECK: Find the selected milestone object
    // We use .find() instead of direct array access [index] to prevent crash if index is invalid
    const selectedMilestone = milestoneTypes.find(m => m.index === milestoneType);

    // If no milestone found (safety), don't render
    if (!selectedMilestone) return null;

    return (
      <div className="milestone-form-section">
        <h3>Milestone Details</h3>
        <p style={{color: '#666', marginBottom: '15px'}}>{selectedMilestone.description}</p>
        
        {/* Description Input */}
        <div className="form-group">
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Work Description / Updates
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder={`Describe your work for ${selectedMilestone.label}...`}
            rows="4"
            className="styled-textarea"
            required
          ></textarea>
        </div>

        {/* File Upload */}
        <div className="file-upload-area">
          <div 
            className={`file-drop-zone ${dragActive ? 'active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <FaUpload className="upload-icon" />
            <p>Drag & drop files here or click to browse</p>
            <input
              type="file"
              id="proofDocuments"
              multiple
              onChange={handleFileUpload}
              className="file-input"
            />
            <label htmlFor="proofDocuments" className="file-label">
              Choose Files
            </label>
          </div>
          
          {formData.proofDocuments.length > 0 && (
            <div className="uploaded-files">
              <h4>Uploaded Files:</h4>
              {formData.proofDocuments.map((file, index) => (
                <div key={index} className="uploaded-file-item">
                  <FaFileAlt />
                  <span>{file}</span>
                  <button 
                    type="button"
                    className="remove-file"
                    onClick={() => removeDocument(index)}
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  if (success) {
    return (
      <div className="milestone-form-overlay">
        <div className="milestone-form-modal success-modal">
          <div className="success-animation">
            <div className="success-circle">
              <FaCheck className="success-check" />
            </div>
          </div>
          <h2>Milestone Submitted Successfully!</h2>
          <p>Your milestone has been submitted and is now under review.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="milestone-form-overlay">
      <div className="milestone-form-modal">
        <div className="milestone-form-header">
          <h2>Submit Milestone</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="milestone-form">
          <div className="milestone-form-section">
            <h3>Select Milestone</h3>
            <div className="milestone-type-selector">
              {milestoneTypes.map((type) => (
                <button
                  key={type.index}
                  type="button"
                  className={`milestone-type-btn ${milestoneType === type.index ? 'active' : ''}`}
                  onClick={() => setMilestoneType(type.index)} // Setting the INDEX (number)
                  style={{ borderColor: type.color }}
                >
                  <div className="milestone-type-icon" style={{ color: type.color }}>
                    {type.icon}
                  </div>
                  <div className="milestone-type-content">
                    <span className="milestone-type-label">{type.label}</span>
                    <span className="milestone-type-desc">{type.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Render Specific Fields based on selection */}
          {renderMilestoneSpecificFields()}
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Submitting...
                </>
              ) : (
                'Submit Milestone'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DynamicMilestoneForm;