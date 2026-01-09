


// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import styles from './Auth.module.css';

// const AdminLogin = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Validation
//     if (!formData.email || !formData.password) {
//       setError('Please fill in all fields');
//       return;
//     }
    
//     if (!formData.email.includes('@')) {
//       setError('Please enter a valid email address');
//       return;
//     }
    
//     setLoading(true);
//     setError('');
    
//     try {
//       console.log('Attempting admin login...');
      
//       // Use AuthContext login function
//       const result = await login({
//         email: formData.email,
//         password: formData.password
//       });
      
//       if (result.success) {
//         // Check if user is admin
//         if (result.user.role === 'admin') {
//           console.log('Admin login successful, redirecting...');
//           navigate('/admin-dashboard');
//         } else {
//           setError('Access denied. Admin privileges required.');
//         }
//       } else {
//         setError(result.message || 'Login failed');
//       }
      
//     } catch (err) {
//       console.error('Login error:', err);
//       let errorMessage = 'Login failed. Please try again.';
      
//       if (err.response) {
//         // Server responded with error status
//         errorMessage = err.response.data?.message || errorMessage;
//       } else if (err.request) {
//         // Request made but no response received
//         errorMessage = 'Network error. Please check your connection.';
//       } else {
//         // Something else happened
//         errorMessage = err.message || errorMessage;
//       }
      
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className={styles.authContainer}>
//       <div className={`${styles.authCard} ${styles.adminCard}`}>
//         <div className={styles.authHeader}>
//           <div className={styles.adminIcon}>
//             <i className="fas fa-user-shield"></i>
//           </div>
//           <h2 className={styles.authTitle}>Admin Login</h2>
//           <p className={styles.authSubtitle}>Access your admin dashboard</p>
//         </div>
        
//         {error && (
//           <div className={styles.errorMessage}>
//             <i className="fas fa-exclamation-circle"></i> {error}
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit}>
//           <div className={styles.inputGroup}>
//             <label htmlFor="email">Admin Email</label>
//             <input
//               id="email"
//               name="email"
//               type="email"
//               placeholder="Enter your admin email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               autoComplete="email"
//             />
//           </div>
          
//           <div className={styles.inputGroup}>
//             <label htmlFor="password">Password</label>
//             <input
//               id="password"
//               name="password"
//               type="password"
//               placeholder="Enter your password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               autoComplete="current-password"
//               minLength="6"
//             />
//           </div>
          
//           <button
//             type="submit"
//             className={`${styles.primaryButton} ${styles.adminButton}`}
//             disabled={loading}
//             aria-busy={loading}
//           >
//             {loading ? (
//               <>
//                 <span className={styles.spinner}></span>
//                 Authenticating...
//               </>
//             ) : (
//               'Admin Login'
//             )}
//           </button>
//         </form>
        
//         <div className={styles.authFooter}>
//           <Link to="/login" className={styles.authLink}>
//             Back to User Login
//           </Link>
//         </div>
        
//         <div className={styles.authFooter}>
//           <Link to="/forgot-password" className={styles.authLink}>
//             Forgot Password?
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;







import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Auth.module.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }
    
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      console.log('Attempting admin login...');
      
      // Use AuthContext login function
      const result = await login({
        email: formData.email,
        password: formData.password
      });
      
      if (result.success) {
        // Check if user is admin
        if (result.user.role === 'admin') {
          console.log('Admin login successful, redirecting...');
          navigate('/admin-dashboard');
        } else {
          setError('Access denied. Admin privileges required.');
        }
      } else {
        setError(result.message || 'Login failed');
      }
      
    } catch (err) {
      console.error('Login error:', err);
      let errorMessage = 'Login failed. Please try again.';
      
      if (err.response) {
        // Server responded with error status
        errorMessage = err.response.data?.message || errorMessage;
      } else if (err.request) {
        // Request made but no response received
        errorMessage = 'Network error. Please check your connection.';
      } else {
        // Something else happened
        errorMessage = err.message || errorMessage;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={`${styles.authCard} ${styles.adminCard}`}>
        <div className={styles.authHeader}>
          <div className={styles.adminIcon}>
            <i className="fas fa-user-shield"></i>
          </div>
          <h2 className={styles.authTitle}>Admin Login</h2>
          <p className={styles.authSubtitle}>Access your admin dashboard</p>
        </div>
        
        {error && (
          <div className={styles.errorMessage}>
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Admin Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your admin email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              minLength="6"
            />
          </div>
          
          <button
            type="submit"
            className={`${styles.primaryButton} ${styles.adminButton}`}
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <span className={styles.spinner}></span>
                Authenticating...
              </>
            ) : (
              'Admin Login'
            )}
          </button>
        </form>
        
        <div className={styles.authFooter}>
          <Link to="/login" className={styles.authLink}>
            Back to User Login
          </Link>
        </div>
        
        <div className={styles.authFooter}>
          <Link to="/forgot-password" className={styles.authLink}>
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;