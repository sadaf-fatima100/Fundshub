// import React, { useState, useEffect } from 'react';
// import { FaTimes, FaProjectDiagram, FaCalendarAlt, FaDollarSign, FaEye, FaSpinner } from 'react-icons/fa';
// import ProjectDetails from './ProjectDetails';
// import './UserInvestmentsModal.css';

// const UserInvestmentsModal = ({ user, onClose }) => {
//   const [investments, setInvestments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedProject, setSelectedProject] = useState(null);

//   useEffect(() => {
//     const fetchUserInvestments = async () => {
//       setLoading(true);
//       try {
//         // We'll use the existing investorAPI but filter by investorId
//         const response = await investorAPI.getInvestments();
//         if (response.data && response.data.success) {
//           const allInvestments = response.data.investments;
//           const userInvestments = allInvestments.filter(investment => 
//             investment.investorId && investment.investorId._id === user._id
//           );
//           setInvestments(userInvestments);
//         }
//       } catch (error) {
//         console.error('Error fetching user investments:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUserInvestments();
//   }, [user]);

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

//   return (
//     <>
//       <div className="user-investments-modal-overlay" onClick={onClose}>
//         <div className="user-investments-modal" onClick={(e) => e.stopPropagation()}>
//           <div className="modal-header">
//             <h2>Investments by {user.name}</h2>
//             <button className="close-btn" onClick={onClose}>
//               <FaTimes />
//             </button>
//           </div>

//           {loading ? (
//             <div className="loading">
//               <div className="spinner"></div>
//               <p>Loading investments...</p>
//             </div>
//           ) : investments.length === 0 ? (
//             <div className="no-investments">
//               <FaProjectDiagram className="no-investments-icon" />
//               <h3>No investments found</h3>
//               <p>This user hasn't made any investments yet.</p>
//             </div>
//           ) : (
//             <div className="investments-list">
//               {investments.map(investment => (
//                 <div key={investment._id} className="investment-item">
//                   <div className="investment-header">
//                     <h3>{investment.projectId?.title || 'Unknown Project'}</h3>
//                     <span className={`investment-status status-${investment.status}`}>
//                       {investment.status}
//                     </span>
//                   </div>
//                   <div className="investment-meta">
//                     <div className="meta-item">
//                       <FaCalendarAlt />
//                       <span>Date: {formatDate(investment.createdAt)}</span>
//                     </div>
//                     <div className="meta-item">
//                       <FaDollarSign />
//                       <span>Amount: {formatCurrency(investment.amount)}</span>
//                     </div>
//                     <div className="meta-item">
//                       <FaDollarSign />
//                       <span>Expected Return: {investment.expectedReturn}%</span>
//                     </div>
//                   </div>
//                   <div className="investment-actions">
//                     <button 
//                       className="view-btn"
//                       onClick={() => setSelectedProject(investment.projectId)}
//                     >
//                       <FaEye /> View Project
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {selectedProject && (
//         <ProjectDetails
//           project={selectedProject}
//           onClose={() => setSelectedProject(null)}
//         />
//       )}
//     </>
//   );
// };

// export default UserInvestmentsModal;







// src/components/admin/UserInvestmentsModal.jsx
import React, { useState, useEffect } from 'react';
import { FaTimes, FaProjectDiagram, FaCalendarAlt, FaDollarSign, FaEye, FaSpinner } from 'react-icons/fa';
import ProjectDetails from '../dashboard/ProjectDetails'; // Fixed import path
import { adminAPI } from '../../services/api';
import './UserInvestmentsModal.css';

const UserInvestmentsModal = ({ user, onClose }) => {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  
  useEffect(() => {
    const fetchUserInvestments = async () => {
      setLoading(true);
      try {
        // We'll use the existing adminAPI to get user details which includes investments
        const response = await adminAPI.getUserById(user._id);
        if (response.data && response.data.success) {
          const userData = response.data.data;
          // Extract investments from the user data
          setInvestments(userData.investments || []);
        }
      } catch (error) {
        console.error('Error fetching user investments:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserInvestments();
  }, [user]);
  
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
  
  return (
    <>
      <div className="user-investments-modal-overlay" onClick={onClose}>
        <div className="user-investments-modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Investments by {user.name}</h2>
            <button className="close-btn" onClick={onClose}>
              <FaTimes />
            </button>
          </div>
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading investments...</p>
            </div>
          ) : investments.length === 0 ? (
            <div className="no-investments">
              <FaProjectDiagram className="no-investments-icon" />
              <h3>No investments found</h3>
              <p>This user hasn't made any investments yet.</p>
            </div>
          ) : (
            <div className="investments-list">
              {investments.map(investment => (
                <div key={investment._id} className="investment-item">
                  <div className="investment-header">
                    <h3>{investment.projectId?.title || 'Unknown Project'}</h3>
                    <span className={`investment-status status-${investment.status}`}>
                      {investment.status}
                    </span>
                  </div>
                  <div className="investment-meta">
                    <div className="meta-item">
                      <FaCalendarAlt />
                      <span>Date: {formatDate(investment.createdAt)}</span>
                    </div>
                    <div className="meta-item">
                      <FaDollarSign />
                      <span>Amount: {formatCurrency(investment.amount)}</span>
                    </div>
                    <div className="meta-item">
                      <FaDollarSign />
                      <span>Expected Return: {investment.expectedReturn}%</span>
                    </div>
                  </div>
                  <div className="investment-actions">
                    <button 
                      className="view-btn"
                      onClick={() => setSelectedProject(investment.projectId)}
                    >
                      <FaEye /> View Project
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {selectedProject && (
        <ProjectDetails
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};

export default UserInvestmentsModal;