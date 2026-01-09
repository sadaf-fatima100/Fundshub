import React, { useState, useEffect } from 'react';
import { FaTimes, FaProjectDiagram, FaDollarSign, FaCalendarAlt, FaEnvelope, FaUser, FaExternalLinkAlt } from 'react-icons/fa';
import { adminAPI } from '../../services/api';
import './UserDetailsModal.css';

const UserDetailsModal = ({ user, onClose }) => {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchUserDetails();
    }
  }, [user]);

  const fetchUserDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await adminAPI.getUserById(user._id);
      if (response.data.success) {
        setUserDetails(response.data.data);
      }
    } catch (error) {
      setError('Failed to fetch user details');
      console.error('Error fetching user details:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="modal loading">
          <div className="spinner"></div>
          <p>Loading user details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="modal-overlay">
        <div className="modal error">
          <p>{error}</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal user-details-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>User Details</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {userDetails && (
          <div className="modal-content">
            <div className="user-info-section">
              <h3>Basic Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-icon"><FaUser /></div>
                  <div>
                    <div className="info-label">Name</div>
                    <div className="info-value">{userDetails.user.name}</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><FaEnvelope /></div>
                  <div>
                    <div className="info-label">Email</div>
                    <div className="info-value">{userDetails.user.email}</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><FaCalendarAlt /></div>
                  <div>
                    <div className="info-label">Joined</div>
                    <div className="info-value">{formatDate(userDetails.user.createdAt)}</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-label">Role</div>
                  <div className="info-value">{userDetails.user.role}</div>
                </div>
              </div>
            </div>

            {userDetails.createdProjects && userDetails.createdProjects.length > 0 && (
              <div className="projects-section">
                <h3>Created Projects</h3>
                <div className="projects-list">
                  {userDetails.createdProjects.map(project => (
                    <div key={project._id} className="project-item">
                      <div className="project-title">{project.title}</div>
                      <div className="project-meta">
                        <span className={`status-badge status-${project.status}`}>
                          {project.status}
                        </span>
                        <span>{formatCurrency(project.currentFunding)} raised</span>
                        <span>{formatDate(project.createdAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {userDetails.investments && userDetails.investments.length > 0 && (
              <div className="investments-section">
                <h3>Investments</h3>
                <div className="investments-list">
                  {userDetails.investments.map(investment => (
                    <div key={investment._id} className="investment-item">
                      <div className="investment-project">
                        <FaProjectDiagram />
                        {investment.projectId.title}
                      </div>
                      <div className="investment-amount">
                        <FaDollarSign />
                        {formatCurrency(investment.amount)}
                      </div>
                      <div className="investment-date">
                        {formatDate(investment.createdAt)}
                      </div>
                      <div className={`status-badge status-${investment.status}`}>
                        {investment.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetailsModal;