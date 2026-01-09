




import React from 'react';
import { FaLightbulb, FaUserCheck, FaMoneyBillWave, FaTasks, FaChartLine } from 'react-icons/fa';
import './HowItWorks.css'
const HowItWorks = () => {
  const steps = [
    {
      icon: <FaLightbulb />,
      title: "Project Creation",
      description: "Creators submit their innovative project ideas with detailed plans, funding goals, and milestones.",
      iconColor: "#FFD700" // Gold color for lightbulb
    },
    {
      icon: <FaUserCheck />,
      title: "Project Review",
      description: "Our admin team carefully reviews each project for quality, feasibility, and legitimacy.",
      iconColor: "#FF6B6B" // Coral color for user check
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Funding Phase",
      description: "Approved projects are open for funding where investors can support projects they believe in.",
      iconColor: "#4ECDC4" // Turquoise color for money
    },
    {
      icon: <FaTasks />,
      title: "Milestone Management",
      description: "Creators complete project milestones and request fund releases as they progress.",
      iconColor: "#FF9F1C" // Orange color for tasks
    },
    {
      icon: <FaChartLine />,
      title: "Profit Distribution",
      description: "Upon project success, profits are distributed to investors and creators according to agreed terms.",
      iconColor: "#9B5DE5" // Purple color for chart
    }
  ];
  return (
    <section className="how-it-works-section">
      <div className="how-it-works-container">
        <div className="section-header">
          <div className="section-badge">Our Process</div>
          <h2 className="section-title">How ProjectFundsHub Works</h2>
          <p className="section-subtitle">
            Our streamlined process connects innovative creators with savvy investors
          </p>
        </div>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="how-step-number">{index + 1}</div>
              <div className="step-icon" style={{ color: step.iconColor }}>
              
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default HowItWorks;