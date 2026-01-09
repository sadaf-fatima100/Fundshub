// // Footer.jsx
// import React from 'react';
// import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
// import './Footer.css';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-container">
//         <div className="footer-content">
//           {/* Company Info */}
//           <div className="footer-column">
//             <div className="footer-logo">
//               <h2>ProjectFundsHub</h2>
//               <div className="logo-divider"></div>
//             </div>
//             <p className="footer-description">
//               Empowering innovation through collaboration. We connect creators with investors to bring groundbreaking ideas to life.
//             </p>
//             <div className="social-icons">
//               <a href="#" className="social-icon facebook"><FaFacebookF /></a>
//               <a href="#" className="social-icon twitter"><FaTwitter /></a>
//               <a href="#" className="social-icon linkedin"><FaLinkedinIn /></a>
//               <a href="#" className="social-icon instagram"><FaInstagram /></a>
//             </div>
//           </div>
          
//           {/* Quick Links */}
//           <div className="footer-column">
//             <h3 className="footer-title">Quick Links</h3>
//             <ul className="footer-links">
//               <li><a href="/">Home</a></li>
//               <li><a href="/about">About Us</a></li>
//               <li><a href="/projects">Projects</a></li>
//               <li><a href="/investors">Investors</a></li>
//               <li><a href="/creators">Creators</a></li>
//               <li><a href="/contact">Contact</a></li>
//             </ul>
//           </div>
          
//           {/* Resources */}
//           <div className="footer-column">
//             <h3 className="footer-title">Resources</h3>
//             <ul className="footer-links">
//               <li><a href="/blog">Blog</a></li>
//               <li><a href="/faq">FAQ</a></li>
//               <li><a href="/help">Help Center</a></li>
//               <li><a href="/terms">Terms of Service</a></li>
//               <li><a href="/privacy">Privacy Policy</a></li>
//               <li><a href="/guidelines">Community Guidelines</a></li>
//             </ul>
//           </div>
          
//           {/* Contact Info */}
//           <div className="footer-column">
//             <h3 className="footer-title">Contact Us</h3>
//             <div className="contact-info">
//               <div className="contact-item">
//                 <div className="contact-icon">
//                   <FaMapMarkerAlt />
//                 </div>
//                 <p>123 Innovation Street, Tech City, TC 12345</p>
//               </div>
//               <div className="contact-item">
//                 <div className="contact-icon">
//                   <FaPhone />
//                 </div>
//                 <p>+1 (555) 123-4567</p>
//               </div>
//               <div className="contact-item">
//                 <div className="contact-icon">
//                   <FaEnvelope />
//                 </div>
//                 <p>contact@projectfundshub.com</p>
//               </div>
//             </div>
            
//             {/* Newsletter */}
//             <div className="newsletter">
//               <h4>Subscribe to our newsletter</h4>
//               <form className="newsletter-form">
//                 <input type="email" placeholder="Your email address" required />
//                 <button type="submit">Subscribe</button>
//               </form>
//             </div>
//           </div>
//         </div>
        
//         {/* Footer Bottom */}
//         <div className="footer-bottom">
//           <div className="copyright">
//             <p>&copy; {new Date().getFullYear()} ProjectFundsHub. All rights reserved.</p>
//           </div>
//           <div className="footer-bottom-links">
//             <a href="/terms">Terms</a>
//             <a href="/privacy">Privacy</a>
//             <a href="/cookies">Cookies</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-column">
            <div className="footer-logo">
              <h2>ProjectFundsHub</h2>
            </div>
            <p className="footer-description">
              Empowering innovation through collaboration and funding.
            </p>
            <div className="social-icons">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaLinkedinIn /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="footer-column">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/projects">Projects</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="footer-column">
            <h3 className="footer-title">Contact Us</h3>
            <div className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <p>123 Innovation Street, Tech City, TC 12345</p>
              </div>
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <p>+1 (555) 123-4567</p>
              </div>
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <p>contact@projectfundshub.com</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ProjectFundsHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;