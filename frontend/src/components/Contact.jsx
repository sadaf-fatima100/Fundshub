// // Contact.jsx
// import React from 'react';
// import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaPaperPlane } from 'react-icons/fa';
// import './Contact.css';

// const Contact = () => {
//   return (
//     <section className="contact-section">
//       <div className="contact-container">
//         <div className="section-header">
//           <div className="section-badge">Contact Us</div>
//           <h2 className="section-title">Get In Touch</h2>
//           <p className="section-subtitle">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
//         </div>
        
//         <div className="contact-wrapper">
//           {/* Contact Information */}
//           <div className="contact-info">
//             <div className="info-card">
//               <div className="info-icon">
//                 <FaMapMarkerAlt />
//               </div>
//               <div className="info-content">
//                 <h3>Visit Us</h3>
//                 <p>123 Innovation Street<br />Tech City, TC 12345</p>
//               </div>
//             </div>
            
//             <div className="info-card">
//               <div className="info-icon">
//                 <FaPhone />
//               </div>
//               <div className="info-content">
//                 <h3>Call Us</h3>
//                 <p>+1 (555) 123-4567</p>
//               </div>
//             </div>
            
//             <div className="info-card">
//               <div className="info-icon">
//                 <FaEnvelope />
//               </div>
//               <div className="info-content">
//                 <h3>Email Us</h3>
//                 <p>contact@projectfundshub.com</p>
//               </div>
//             </div>
            
//             <div className="info-card">
//               <div className="info-icon">
//                 <FaClock />
//               </div>
//               <div className="info-content">
//                 <h3>Business Hours</h3>
//                 <p>Mon-Fri: 9am - 6pm<br />Sat-Sun: Closed</p>
//               </div>
//             </div>
            
//             <div className="social-section">
//               <h4>Follow Us</h4>
//               <div className="social-icons">
//                 <a href="#" className="social-icon facebook">
//                   <FaFacebookF />
//                 </a>
//                 <a href="#" className="social-icon twitter">
//                   <FaTwitter />
//                 </a>
//                 <a href="#" className="social-icon linkedin">
//                   <FaLinkedinIn />
//                 </a>
//                 <a href="#" className="social-icon instagram">
//                   <FaInstagram />
//                 </a>
//               </div>
//             </div>
//           </div>
          
//           {/* Contact Form */}
//           <div className="contact-form-container">
//             <div className="form-header">
//               <h3>Send us a message</h3>
//               <div className="form-divider"></div>
//             </div>
            
//             <form className="contact-form">
//               <div className="form-group">
//                 <input type="text" id="name" placeholder="Your Name" required />
//                 <label htmlFor="name">Full Name</label>
//               </div>
              
//               <div className="form-group">
//                 <input type="email" id="email" placeholder="Your Email" required />
//                 <label htmlFor="email">Email Address</label>
//               </div>
              
//               <div className="form-group">
//                 <input type="text" id="subject" placeholder="Subject" required />
//                 <label htmlFor="subject">Subject</label>
//               </div>
              
//               <div className="form-group">
//                 <textarea id="message" placeholder="Your Message" required></textarea>
//                 <label htmlFor="message">Message</label>
//               </div>
              
//               <button type="submit" className="submit-btn">
//                 <span>Send Message</span>
//                 <FaPaperPlane className="btn-icon" />
//               </button>
//             </form>
//           </div>
//         </div>
        
//         {/* Map Section */}
//         <div className="map-section">
//           <div className="map-container">
//             <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Map" />
//             <div className="map-overlay">
//               <div className="map-marker">
//                 <FaMapMarkerAlt />
//               </div>
//               <div className="map-info">
//                 <h4>ProjectFundsHub Headquarters</h4>
//                 <p>123 Innovation Street, Tech City, TC 12345</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;



import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="section-header">
          <span className="section-badge">Contact Us</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
        
        <div className="contact-wrapper">
          {/* Contact Information */}
          <div className="contact-info">
            <div className="info-card">
              <FaMapMarkerAlt className="info-icon" />
              <div className="info-content">
                <h3>Visit Us</h3>
                <p>123 Innovation Street<br />Tech City, TC 12345</p>
              </div>
            </div>
            
            <div className="info-card">
              <FaPhone className="info-icon" />
              <div className="info-content">
                <h3>Call Us</h3>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="info-card">
              <FaEnvelope className="info-icon" />
              <div className="info-content">
                <h3>Email Us</h3>
                <p>contact@projectfundshub.com</p>
              </div>
            </div>
            
            <div className="info-card">
              <FaClock className="info-icon" />
              <div className="info-content">
                <h3>Business Hours</h3>
                <p>Mon-Fri: 9am - 6pm<br />Sat-Sun: Closed</p>
              </div>
            </div>
            
            <div className="social-section">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  <FaFacebookF />
                </a>
                <a href="#" className="social-icon">
                  <FaTwitter />
                </a>
                <a href="#" className="social-icon">
                  <FaLinkedinIn />
                </a>
                <a href="#" className="social-icon">
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="contact-form-container">
            <div className="form-header">
              <h3>Send us a message</h3>
              <div className="form-divider"></div>
            </div>
            
            <div className="contact-form">
              <div className="form-group">
                <input type="text" id="name" placeholder="Your Name" required />
                <label htmlFor="name">Full Name</label>
              </div>
              
              <div className="form-group">
                <input type="email" id="email" placeholder="Your Email" required />
                <label htmlFor="email">Email Address</label>
              </div>
              
              <div className="form-group">
                <input type="text" id="subject" placeholder="Subject" required />
                <label htmlFor="subject">Subject</label>
              </div>
              
              <div className="form-group">
                <textarea id="message" placeholder="Your Message" required></textarea>
                <label htmlFor="message">Message</label>
              </div>
              
              <button type="submit" className="submit-btn">
                <span>Send Message</span>
                <FaPaperPlane className="btn-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;