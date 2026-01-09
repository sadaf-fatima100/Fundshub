// In ApprovedProjectsTab.jsx
import React from 'react';
import { FaEye, FaPlay, FaProjectDiagram } from 'react-icons/fa';

const ApprovedProjectsTab = ({ approvedProjects, formatCurrency, formatDate, handleViewProject, handleActivateProject, loading }) => {
  // Add error handling
  if (loading) {
    return (
      <div className="admin-section">
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <p>Loading approved projects...</p>
        </div>
      </div>
    );
  }

  // Add error handling for empty projects
  if (!approvedProjects || approvedProjects.length === 0) {
    return (
      <div className="admin-section">
        <div className="admin-empty-state">
          <FaProjectDiagram className="admin-empty-state-icon" />
          <h3>No Approved Projects</h3>
          <p>There are no approved projects at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Approved Projects</h2>
      </div>
      
      <div className="admin-approved-projects-table">
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Creator</th>
              <th>Category</th>
              <th>Funding Goal</th>
              <th>Current Funding</th>
              <th>Progress</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {approvedProjects.map(project => (
              <tr key={project._id}>
                <td className="admin-project-name">
                  <div className="admin-project-title">{project.title}</div>
                  <div className="admin-project-description">{project.description ? project.description.substring(0, 100) + '...' : 'No description available'}</div>
                </td>
                <td>{project.creatorId?.name || 'Unknown'}</td>
                <td>{project.category || 'N/A'}</td>
                <td>{formatCurrency(project.fundingGoal || 0)}</td>
                <td>{formatCurrency(project.currentFunding || 0)}</td>
                <td>
                  <div className="admin-progress-bar">
                    <div 
                      className="admin-progress-fill" 
                      style={{ width: `${project.fundingGoal > 0 ? (project.currentFunding / project.fundingGoal) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <div className="admin-progress-text">
                    {project.fundingGoal > 0 ? Math.round((project.currentFunding / project.fundingGoal) * 100) : 0}%
                  </div>
                </td>
                <td>{formatDate(project.createdAt)}</td>
                <td className="admin-actions">
                  <button 
                    className="admin-action-btn"
                    onClick={() => handleViewProject(project)}
                    title="View Details"
                  >
                    <FaEye />
                  </button>
                  {project.milestones && project.milestones.length > 0 && (
                    <button 
                      className="admin-action-btn"
                      onClick={() => handleActivateProject(project._id)}
                      title="Activate Project"
                    >
                      <FaPlay />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApprovedProjectsTab;