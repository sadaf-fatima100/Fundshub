

import React, { useState } from 'react';
import { FaUsers, FaHandshake, FaShieldAlt, FaChartLine, FaRocket, FaGlobe, FaLightbulb, FaHeart, FaAward } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaUsers />, number: "10K+", label: "Active Users" },
    { icon: <FaHandshake />, number: "500+", label: "Projects Funded" },
    { icon: <FaChartLine />, number: "$2M+", label: "Funds Raised" },
    { icon: <FaRocket />, number: "95%", label: "Success Rate" }
  ];
  
  const values = [
    {
      icon: <FaShieldAlt />,
      title: "Security First",
      description: "Bank-level encryption and secure transactions protect all users and investments.",
      color: "#6a11cb" // Purple
    },
    {
      icon: <FaHandshake />,
      title: "Trust & Transparency",
      description: "Complete transparency in project funding and profit distribution.",
      color: "#f093fb" // Pink
    },
    {
      icon: <FaUsers />,
      title: "Community Driven",
      description: "Built by creators and investors, for creators and investors.",
      color: "#4facfe" // Blue
    },
    {
      icon: <FaGlobe />,
      title: "Global Reach",
      description: "Connecting innovators and investors from around the world.",
      color: "#43e97b" // Green
    }
  ];
  
  const timeline = [
    { year: "2020", title: "Founded", description: "Started with a vision to democratize funding" },
    { year: "2021", title: "Platform Launch", description: "Launched with first 100 projects" },
    { year: "2022", title: "Growth Milestone", description: "Reached $1M in total funds raised" },
    { year: "2023", title: "Global Expansion", description: "Expanded to 50+ countries worldwide" },
    { year: "2024", title: "Innovation", description: "Launched advanced analytics and AI tools" }
  ];
  
  // Define colors for the floating icons
  const iconColors = {
    lightbulb: '#FFD700', // Gold
    heart: '#FF6B6B',    // Coral red
    award: '#4ECDC4'     // Turquoise
  };

  // State for the values carousel
  const [activeValue, setActiveValue] = useState(0);

  const handlePrev = () => {
    setActiveValue((prev) => (prev === 0 ? values.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveValue((prev) => (prev === values.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="about-section">
      <div className="about-container">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="about-hero-content">
            <div className="about-badge">About Us</div>
            <h1 className="about-title">Empowering Innovation Through Collaboration</h1>
            <p className="about-subtitle">
              ProjectFundsHub bridges the gap between groundbreaking ideas and the resources they need to succeed. 
              We're building a future where innovation knows no boundaries.
            </p>
            <div className="about-buttons">
              <a href="/projects" className="about-btn primary">Explore Projects</a>
              <a href="/register" className="about-btn secondary">Join Community</a>
            </div>
          </div>
          <div className="about-hero-visual">
            <div className="floating-element element-1" style={{ color: iconColors.lightbulb }}>
              <FaLightbulb />
            </div>
            <div className="floating-element element-2" style={{ color: iconColors.heart }}>
              <FaHeart />
            </div>
            <div className="floating-element element-3" style={{ color: iconColors.award }}>
              <FaAward />
            </div>
          </div>
        </div>
        
        {/* Mission Section */}
        <div className="about-mission">
          <div className="mission-content">
            <div className="section-badge">Our Mission</div>
            <h2 className="section-title">Democratizing Project Funding</h2>
            <p className="mission-text">
              We believe that great ideas can come from anywhere, and everyone deserves a chance to bring their vision to life. 
              ProjectFundsHub was created to break down the traditional barriers that prevent innovative projects from getting the funding they need.
            </p>
            <p className="mission-text">
              By leveraging technology and community power, we've built a platform where creators can showcase their ideas, 
              investors can discover opportunities, and together we can build a more innovative and inclusive future.
            </p>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className="about-stats">
          <div className="section-badge">By The Numbers</div>
          <h2 className="section-title">Impact in Action</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Values Section - Stacked Card Carousel */}
        <div className="about-values">
          <div className="section-badge">Our Core Values</div>
          <h2 className="section-title">What We Stand For</h2>
          
          <div className="values-carousel">
            {values.map((value, index) => (
              <div 
                key={index} 
                className={`value-card ${index === activeValue ? 'active' : ''}`}
                style={{ 
                  '--i': index,
                  '--color': value.color,
                  '--order': index === activeValue ? 3 : 
                            index === (activeValue + 1) % values.length ? 2 : 
                            index === (activeValue + 2) % values.length ? 1 : 0,
                  '--offset': index === activeValue ? '0px' : 
                             index === (activeValue + 1) % values.length ? '-60px' : 
                             index === (activeValue + 2) % values.length ? '-120px' : '-180px',
                  '--scale': index === activeValue ? 1 : 
                            index === (activeValue + 1) % values.length ? 0.9 : 
                            index === (activeValue + 2) % values.length ? 0.8 : 0.7,
                  '--opacity': index === activeValue ? 1 : 
                              index === (activeValue + 1) % values.length ? 0.8 : 
                              index === (activeValue + 2) % values.length ? 0.6 : 0.4
                }}
              >
                <div className="value-icon" style={{ color: value.color }}>
                  {value.icon}
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
            
            <div className="carousel-controls">
              <button className="carousel-control prev" onClick={handlePrev} aria-label="Previous">
                &lt;
              </button>
              <button className="carousel-control next" onClick={handleNext} aria-label="Next">
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;