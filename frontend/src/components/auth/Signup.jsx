


// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import api from '../../services/api';
// import styles from './Auth.module.css';

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     role: ''
//   });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!formData.role) {
//       setError('Please select your account type');
//       return;
//     }
    
//     setLoading(true);
//     setError('');

//     try {
//       const response = await api.post('/auth/register', {
//         name: formData.name,
//         email: formData.email,
//         password: formData.password,
//         role: formData.role
//       });

//       localStorage.setItem('token', response.data.token);
//       setSuccess(true);
      
//       setTimeout(() => {
//         navigate('/login', { 
//           state: { 
//             registrationSuccess: true,
//             email: formData.email 
//           } 
//         });
//       }, 1500);
//     } catch (err) {
//       setError(err.message || 'Registration failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className={styles.authContainer}>
//       <div className={styles.authCard}>
//         <div className={styles.authHeader}>
//           <h2 className={styles.authTitle}>Create Account</h2>
//           <p className={styles.authSubtitle}>Join our community today</p>
//         </div>
        
//         {error && (
//           <div className={styles.errorMessage}>
//             {error}
//           </div>
//         )}
        
//         {success && (
//           <div className={styles.successMessage}>
//             Account created successfully! Redirecting...
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit}>
//           <div className={styles.inputGroup}>
//             <label htmlFor="name">Full Name</label>
//             <input
//               id="name"
//               type="text"
//               placeholder="Enter your name"
//               value={formData.name}
//               onChange={(e) => setFormData({...formData, name: e.target.value})}
//               required
//             />
//           </div>
          
//           <div className={styles.inputGroup}>
//             <label htmlFor="email">Email Address</label>
//             <input
//               id="email"
//               type="email"
//               placeholder="Enter your email"
//               value={formData.email}
//               onChange={(e) => setFormData({...formData, email: e.target.value})}
//               required
//             />
//           </div>
          
//           <div className={styles.inputGroup}>
//             <label htmlFor="password">Password</label>
//             <input
//               id="password"
//               type="password"
//               placeholder="Create password"
//               value={formData.password}
//               onChange={(e) => setFormData({...formData, password: e.target.value})}
//               minLength="6"
//               required
//             />
//           </div>
          
//           <div className={styles.roleSelector}>
//             <label>I want to:</label>
//             <div className={styles.roleOptions}>
//               <div 
//                 className={`${styles.roleOption} ${formData.role === 'creator' ? styles.selected : ''}`}
//                 onClick={() => setFormData({...formData, role: 'creator'})}
//               >
//                 <div className={styles.roleIcon}>
//                   <i className="fas fa-lightbulb"></i>
//                 </div>
//                 <div className={styles.roleContent}>
//                   <h3>Create Projects</h3>
//                   <p>Fund your creative ideas</p>
//                 </div>
//               </div>
              
//               <div 
//                 className={`${styles.roleOption} ${formData.role === 'investor' ? styles.selected : ''}`}
//                 onClick={() => setFormData({...formData, role: 'investor'})}
//               >
//                 <div className={styles.roleIcon}>
//                   <i className="fas fa-chart-line"></i>
//                 </div>
//                 <div className={styles.roleContent}>
//                   <h3>Invest in Projects</h3>
//                   <p>Support innovation & earn returns</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <button 
//             type="submit" 
//             className={styles.primaryButton}
//             disabled={loading}
//           >
//             {loading ? 'Creating Account...' : 'Sign Up'}
//           </button>
//         </form>
        
//         <div className={styles.authFooter}>
//           Already have an account? <Link to="/login" className={styles.authLink}>Log in</Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;


import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import styles from './Auth.module.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  // List of allowed email domains
  const ALLOWED_EMAIL_DOMAINS = [
    'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 
    'aol.com', 'icloud.com', 'protonmail.com', 'zoho.com',
    'yandex.com', 'mail.com', 'gmx.com', 'live.com',
    'msn.com', 'comcast.net', 'verizon.net', 'att.net',
    'sbcglobal.net', 'bellsouth.net', 'telus.net', 'cox.net',
    'shaw.ca', 'rogers.com', 'sympatico.ca', 'ntlworld.com',
    'blueyonder.co.uk', 'freeserve.co.uk', 'virginmedia.com',
    'btinternet.com', 'sky.com', 'talktalk.co.uk', 'tiscali.co.uk',
    'orange.fr', 'wanadoo.fr', 'free.fr', 'sfr.fr',
    'gmx.fr', 'laposte.net', 'club-internet.fr', 'neuf.fr',
    'aliceadsl.fr', 'bbox.fr', 'numericable.fr', 'sfr.fr',
    't-online.de', 'gmx.de', 'web.de', 'yahoo.de',
    'telenet.be', 'voo.be', 'scarlet.be', 'proximus.be',
    'telenor.no', 'online.no', 'start.no', 'getmail.no',
    'telia.com', 'comhem.se', 'tele2.se', 'netzero.net',
    'earthlink.net', 'juno.com', 'netscape.net', 'aim.com',
    'mac.com', 'me.com', 'facebook.com', 'googlemail.com'
  ];

  // Function to validate email with strict domain check
  const isValidEmail = (email) => {
    // Strong regex for email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailRegex.test(email)) {
      return false;
    }
    
    // Extract domain and check if it's in allowed list
    const domain = email.split('@')[1].toLowerCase();
    return ALLOWED_EMAIL_DOMAINS.includes(domain);
  };

  // Function to validate name (only English letters)
  const isValidName = (name) => {
    // Regex to allow only English letters (both uppercase and lowercase) and spaces
    const nameRegex = /^[A-Za-z\s]+$/;
    // Check if name contains only allowed characters and is not empty
    return nameRegex.test(name) && name.trim().length > 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.role) {
      setError('Please select your account type');
      return;
    }
    
    // Validate name (only English letters)
    if (!isValidName(formData.name)) {
      setError('Name can only contain English letters and spaces. No special characters, numbers, or punctuation are allowed.');
      return;
    }
    
    // Validate email format and domain
    if (!isValidEmail(formData.email)) {
      setError('Please use a valid email from a recognized provider (e.g., gmail.com, yahoo.com, outlook.com)');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/register', {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role
      });

      localStorage.setItem('token', response.data.token);
      setSuccess(true);
      
      setTimeout(() => {
        navigate('/login', { 
          state: { 
            registrationSuccess: true,
            email: formData.email 
          } 
        });
      }, 1500);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleNameChange = (e) => {
    // Only allow English letters and spaces
    const value = e.target.value;
    // Remove any characters that are not English letters or spaces
    const filteredValue = value.replace(/[^A-Za-z\s]/g, '');
    setFormData({...formData, name: filteredValue});
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <h2 className={styles.authTitle}>Create Account</h2>
          <p className={styles.authSubtitle}>Join our community today</p>
        </div>
        
        {error && (
          <div className={styles.errorMessage}>
            {error}
          </div>
        )}
        
        {success && (
          <div className={styles.successMessage}>
            Account created successfully! Redirecting...
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleNameChange}
              required
            />
            <small className={styles.inputHint}>
              Only English letters and spaces are allowed. No special characters, numbers, or punctuation.
            </small>
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email (e.g., user@gmail.com)"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            <small className={styles.inputHint}>
              Only emails from recognized providers (Gmail, Yahoo, Outlook, etc.) are allowed
            </small>
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              minLength="6"
              required
            />
          </div>
          
          <div className={styles.roleSelector}>
            <label>I want to:</label>
            <div className={styles.roleOptions}>
              <div 
                className={`${styles.roleOption} ${formData.role === 'creator' ? styles.selected : ''}`}
                onClick={() => setFormData({...formData, role: 'creator'})}
              >
                <div className={styles.roleIcon}>
                  <i className="fas fa-lightbulb"></i>
                </div>
                <div className={styles.roleContent}>
                  <h3>Create Projects</h3>
                  <p>Fund your creative ideas</p>
                </div>
              </div>
              
              <div 
                className={`${styles.roleOption} ${formData.role === 'investor' ? styles.selected : ''}`}
                onClick={() => setFormData({...formData, role: 'investor'})}
              >
                <div className={styles.roleIcon}>
                  <i className="fas fa-chart-line"></i>
                </div>
                <div className={styles.roleContent}>
                  <h3>Invest in Projects</h3>
                  <p>Support innovation & earn returns</p>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            type="submit" 
            className={styles.primaryButton}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        
        <div className={styles.authFooter}>
          Already have an account? <Link to="/login" className={styles.authLink}>Log in</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;