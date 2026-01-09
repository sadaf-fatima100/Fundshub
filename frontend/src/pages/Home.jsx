




import React from 'react';
import Hero from '../components/layout/Hero';
import Contact from '../components/Contact'; // Import the Contact component

import HowItWorks from '../components/how-it-works/HowItWorks';
import '../components/how-it-works/HowItWorks.css';
import About from '../components/about/About';
import  '../components/about/About.css';
import Footer from '../components/common/Footer';

const Home = () => {
  return (
    <div className="home-container">
      <Hero />
      
      {/* Additional sections can be added here as you build them */}
      
      {/* Contact Section */}
      <HowItWorks />
      <About />
      {/* <Contact /> */}
      <Footer />
    </div>
  );
};

export default Home;



