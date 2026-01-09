






// // // // // import { useState, useEffect } from 'react';
// // // // // import { Link, useNavigate, useLocation } from 'react-router-dom';
// // // // // import { useAuth } from '../../context/AuthContext';
// // // // // import styles from './Auth.module.css';

// // // // // const Login = () => {
// // // // //   const [formData, setFormData] = useState({
// // // // //     email: '',
// // // // //     password: ''
// // // // //   });
// // // // //   const [error, setError] = useState('');
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [successMessage, setSuccessMessage] = useState('');
// // // // //   const { login } = useAuth();
// // // // //   const navigate = useNavigate();
// // // // //   const location = useLocation();
  
// // // // //   useEffect(() => {
// // // // //     if (location.state?.registrationSuccess) {
// // // // //       setSuccessMessage(
// // // // //         `Registration successful! Please log in with your email: ${location.state.email}`
// // // // //       );
// // // // //       window.history.replaceState({}, document.title);
// // // // //     }
// // // // //   }, [location]);
  
// // // // //   const handleChange = (e) => {
// // // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // // //   };
  
// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setLoading(true);
// // // // //     setError('');
    
// // // // //     try {
// // // // //       // Use AuthContext login function instead of direct API call
// // // // //       const result = await login({
// // // // //         email: formData.email,
// // // // //         password: formData.password
// // // // //       });
      
// // // // //       if (result.success) {
// // // // //         // Get user from AuthContext (it should be updated after login)
// // // // //         const { user } = result; // We'll modify AuthContext to return user data
        
// // // // //         // Redirect based on user role
// // // // //         if (user.role === 'admin') {
// // // // //           navigate('/admin-dashboard');
// // // // //         } else if (user.role === 'creator') {
// // // // //           navigate('/creator-dashboard');
// // // // //         } else if (user.role === 'investor') {
// // // // //           navigate('/investor-dashboard');
// // // // //         } else {
// // // // //           throw new Error('Invalid account type');
// // // // //         }
// // // // //       } else {
// // // // //         setError(result.message || 'Login failed');
// // // // //       }
// // // // //     } catch (err) {
// // // // //       // Enhanced error handling
// // // // //       if (err.response) {
// // // // //         // Server responded with error status
// // // // //         setError(err.response.data?.message || 'Login failed. Please check your credentials.');
// // // // //       } else if (err.request) {
// // // // //         // Request made but no response received
// // // // //         setError('Network error. Please check your connection and try again.');
// // // // //       } else {
// // // // //         // Something else happened
// // // // //         setError(err.message || 'An unexpected error occurred during login.');
// // // // //       }
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className={styles.authContainer}>
// // // // //       <div className={styles.authCard}>
// // // // //         <div className={styles.authHeader}>
// // // // //           <h2 className={styles.authTitle}>Welcome Back</h2>
// // // // //           <p className={styles.authSubtitle}>Log in to your account</p>
// // // // //         </div>
        
// // // // //         {successMessage && (
// // // // //           <div className={styles.successMessage}>
// // // // //             {successMessage}
// // // // //           </div>
// // // // //         )}
        
// // // // //         {error && (
// // // // //           <div className={styles.errorMessage}>
// // // // //             {error}
// // // // //           </div>
// // // // //         )}
        
// // // // //         <form onSubmit={handleSubmit}>
// // // // //           <div className={styles.inputGroup}>
// // // // //             <label htmlFor="email">Email Address</label>
// // // // //             <input
// // // // //               id="email"
// // // // //               name="email"
// // // // //               type="email"
// // // // //               placeholder="Enter your email"
// // // // //               value={formData.email}
// // // // //               onChange={handleChange}
// // // // //               required
// // // // //             />
// // // // //           </div>
          
// // // // //           <div className={styles.inputGroup}>
// // // // //             <label htmlFor="password">Password</label>
// // // // //             <input
// // // // //               id="password"
// // // // //               name="password"
// // // // //               type="password"
// // // // //               placeholder="Enter your password"
// // // // //               value={formData.password}
// // // // //               onChange={handleChange}
// // // // //               required
// // // // //               minLength="6"
// // // // //             />
// // // // //             <Link to="/forgot-password" className={styles.forgotPassword}>
// // // // //               Forgot password?
// // // // //             </Link>
// // // // //           </div>
          
// // // // //           <button
// // // // //             type="submit"
// // // // //             className={styles.primaryButton}
// // // // //             disabled={loading}
// // // // //           >
// // // // //             {loading ? 'Logging In...' : 'Log In'}
// // // // //           </button>
// // // // //         </form>
        
// // // // //         <div className={styles.authFooter}>
// // // // //           Don't have an account?{' '}
// // // // //           <Link to="/signup" className={styles.authLink}>
// // // // //             Sign up
// // // // //           </Link>
// // // // //         </div>
        
// // // // //         <div className={styles.adminLogin}>
// // // // //           <Link to="/admin-login" className={styles.adminLink}>
// // // // //             Admin Login
// // // // //           </Link>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Login;




















// // // // import { useState, useEffect } from 'react';
// // // // import { Link, useNavigate, useLocation } from 'react-router-dom';
// // // // import { useAuth } from '../../context/AuthContext';
// // // // import styles from './Auth.module.css';

// // // // const Login = () => {
// // // //   const [formData, setFormData] = useState({
// // // //     email: '',
// // // //     password: ''
// // // //   });
// // // //   const [error, setError] = useState('');
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [successMessage, setSuccessMessage] = useState('');
// // // //   const { login } = useAuth();
// // // //   const navigate = useNavigate();
// // // //   const location = useLocation();
  
// // // //   useEffect(() => {
// // // //     if (location.state?.registrationSuccess) {
// // // //       setSuccessMessage(
// // // //         `Registration successful! Please log in with your email: ${location.state.email}`
// // // //       );
// // // //       window.history.replaceState({}, document.title);
// // // //     }
// // // //   }, [location]);
  
// // // //   const handleChange = (e) => {
// // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // //   };
  
// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setLoading(true);
// // // //     setError('');
    
// // // //     try {
// // // //       const result = await login({
// // // //         email: formData.email,
// // // //         password: formData.password
// // // //       });
      
// // // //       if (result.success) {
// // // //         // Navigate based on user role
// // // //         if (result.user.role === 'admin') {
// // // //           navigate('/admin-dashboard');
// // // //         } else if (result.user.role === 'creator') {
// // // //           navigate('/creator-dashboard');
// // // //         } else if (result.user.role === 'investor') {
// // // //           navigate('/investor-dashboard');
// // // //         } else {
// // // //           throw new Error('Invalid account type');
// // // //         }
// // // //       } else {
// // // //         setError(result.message || 'Login failed');
// // // //       }
// // // //     } catch (err) {
// // // //       // Enhanced error handling
// // // //       if (err.response) {
// // // //         // Server responded with error status
// // // //         setError(err.response.data?.message || 'Login failed. Please check your credentials.');
// // // //       } else if (err.request) {
// // // //         // Request made but no response received
// // // //         setError('Network error. Please check your connection and try again.');
// // // //       } else {
// // // //         // Something else happened
// // // //         setError(err.message || 'An unexpected error occurred during login.');
// // // //       }
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className={styles.authContainer}>
// // // //       <div className={styles.authCard}>
// // // //         <div className={styles.authHeader}>
// // // //           <h2 className={styles.authTitle}>Welcome Back</h2>
// // // //           <p className={styles.authSubtitle}>Log in to your account</p>
// // // //         </div>
        
// // // //         {successMessage && (
// // // //           <div className={styles.successMessage}>
// // // //             {successMessage}
// // // //           </div>
// // // //         )}
        
// // // //         {error && (
// // // //           <div className={styles.errorMessage}>
// // // //             {error}
// // // //           </div>
// // // //         )}
        
// // // //         <form onSubmit={handleSubmit}>
// // // //           <div className={styles.inputGroup}>
// // // //             <label htmlFor="email">Email Address</label>
// // // //             <input
// // // //               id="email"
// // // //               name="email"
// // // //               type="email"
// // // //               placeholder="Enter your email"
// // // //               value={formData.email}
// // // //               onChange={handleChange}
// // // //               required
// // // //             />
// // // //           </div>
          
// // // //           <div className={styles.inputGroup}>
// // // //             <label htmlFor="password">Password</label>
// // // //             <input
// // // //               id="password"
// // // //               name="password"
// // // //               type="password"
// // // //               placeholder="Enter your password"
// // // //               value={formData.password}
// // // //               onChange={handleChange}
// // // //               required
// // // //               minLength="6"
// // // //             />
// // // //             <Link to="/forgot-password" className={styles.forgotPassword}>
// // // //               Forgot password?
// // // //             </Link>
// // // //           </div>
          
// // // //           <button
// // // //             type="submit"
// // // //             className={styles.primaryButton}
// // // //             disabled={loading}
// // // //           >
// // // //             {loading ? 'Logging In...' : 'Log In'}
// // // //           </button>
// // // //         </form>
        
// // // //         <div className={styles.authFooter}>
// // // //           Don't have an account?{' '}
// // // //           <Link to="/signup" className={styles.authLink}>
// // // //             Sign up
// // // //           </Link>
// // // //         </div>
        
// // // //         <div className={styles.adminLogin}>
// // // //           <Link to="/admin-login" className={styles.adminLink}>
// // // //             Admin Login
// // // //           </Link>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Login;










// // // // src/components/auth/Login.jsx
// // // import { useState, useEffect } from 'react';
// // // import { Link, useNavigate, useLocation } from 'react-router-dom';
// // // import { useAuth } from '../../context/AuthContext';
// // // import styles from './Auth.module.css';

// // // const Login = () => {
// // //   const [formData, setFormData] = useState({
// // //     email: '',
// // //     password: ''
// // //   });
// // //   const [error, setError] = useState('');
// // //   const [loading, setLoading] = useState(false);
// // //   const [successMessage, setSuccessMessage] = useState('');
// // //   const { login, user } = useAuth();
// // //   const navigate = useNavigate();
// // //   const location = useLocation();
  
// // //   // Add this useEffect to handle redirection when user changes
// // //   useEffect(() => {
// // //     if (user) {
// // //       // Navigate based on user role
// // //       if (user.role === 'admin') {
// // //         navigate('/admin-dashboard');
// // //       } else if (user.role === 'creator') {
// // //         navigate('/creator-dashboard');
// // //       } else if (user.role === 'investor') {
// // //         navigate('/investor-dashboard');
// // //       } else {
// // //         navigate('/dashboard');
// // //       }
// // //     }
// // //   }, [user, navigate]);
  
// // //   useEffect(() => {
// // //     if (location.state?.registrationSuccess) {
// // //       setSuccessMessage(
// // //         `Registration successful! Please log in with your email: ${location.state.email}`
// // //       );
// // //       window.history.replaceState({}, document.title);
// // //     }
// // //   }, [location]);
  
// // //   const handleChange = (e) => {
// // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // //   };
  
// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);
// // //     setError('');
    
// // //     try {
// // //       const result = await login({
// // //         email: formData.email,
// // //         password: formData.password
// // //       });
      
// // //       if (result.success) {
// // //         // The navigation will be handled by the useEffect above
// // //         console.log('Login successful, user role:', result.user.role);
// // //       } else {
// // //         setError(result.message || 'Login failed');
// // //       }
// // //     } catch (err) {
// // //       // Enhanced error handling
// // //       if (err.response) {
// // //         // Server responded with error status
// // //         setError(err.response.data?.message || 'Login failed. Please check your credentials.');
// // //       } else if (err.request) {
// // //         // Request made but no response received
// // //         setError('Network error. Please check your connection and try again.');
// // //       } else {
// // //         // Something else happened
// // //         setError(err.message || 'An unexpected error occurred during login.');
// // //       }
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };
  
// // //   return (
// // //     <div className={styles.authContainer}>
// // //       <div className={styles.authCard}>
// // //         <div className={styles.authHeader}>
// // //           <h2 className={styles.authTitle}>Welcome Back</h2>
// // //           <p className={styles.authSubtitle}>Log in to your account</p>
// // //         </div>
        
// // //         {successMessage && (
// // //           <div className={styles.successMessage}>
// // //             {successMessage}
// // //           </div>
// // //         )}
        
// // //         {error && (
// // //           <div className={styles.errorMessage}>
// // //             {error}
// // //           </div>
// // //         )}
        
// // //         <form onSubmit={handleSubmit}>
// // //           <div className={styles.inputGroup}>
// // //             <label htmlFor="email">Email Address</label>
// // //             <input
// // //               id="email"
// // //               name="email"
// // //               type="email"
// // //               placeholder="Enter your email"
// // //               value={formData.email}
// // //               onChange={handleChange}
// // //               required
// // //             />
// // //           </div>
          
// // //           <div className={styles.inputGroup}>
// // //             <label htmlFor="password">Password</label>
// // //             <input
// // //               id="password"
// // //               name="password"
// // //               type="password"
// // //               placeholder="Enter your password"
// // //               value={formData.password}
// // //               onChange={handleChange}
// // //               required
// // //               minLength="6"
// // //             />
// // //             <Link to="/forgot-password" className={styles.forgotPassword}>
// // //               Forgot password?
// // //             </Link>
// // //           </div>
          
// // //           <button
// // //             type="submit"
// // //             className={styles.primaryButton}
// // //             disabled={loading}
// // //           >
// // //             {loading ? 'Logging In...' : 'Log In'}
// // //           </button>
// // //         </form>
        
// // //         <div className={styles.authFooter}>
// // //           Don't have an account?{' '}
// // //           <Link to="/signup" className={styles.authLink}>
// // //             Sign up
// // //           </Link>
// // //         </div>
        
// // //         <div className={styles.adminLogin}>
// // //           <Link to="/admin-login" className={styles.adminLink}>
// // //             Admin Login
// // //           </Link>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Login;











// // // src/components/auth/Login.jsx
// // import { useState, useEffect } from 'react';
// // import { Link, useNavigate, useLocation } from 'react-router-dom';
// // import { useAuth } from '../../context/AuthContext';
// // import styles from './Auth.module.css';

// // const Login = () => {
// //   const [formData, setFormData] = useState({
// //     email: '',
// //     password: ''
// //   });
// //   const [error, setError] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [successMessage, setSuccessMessage] = useState('');
// //   const { login, user, isAuthenticated } = useAuth();
// //   const navigate = useNavigate();
// //   const location = useLocation();
  
// //   // Handle navigation when user is authenticated
// //   useEffect(() => {
// //     if (isAuthenticated && user) {
// //       console.log('User is authenticated, role:', user.role);
      
// //       // Navigate based on user role
// //       if (user.role === 'admin') {
// //         navigate('/admin-dashboard');
// //       } else if (user.role === 'creator') {
// //         navigate('/creator-dashboard');
// //       } else if (user.role === 'investor') {
// //         navigate('/investor-dashboard');
// //       } else {
// //         navigate('/dashboard');
// //       }
// //     }
// //   }, [isAuthenticated, user, navigate]);
  
// //   useEffect(() => {
// //     if (location.state?.registrationSuccess) {
// //       setSuccessMessage(
// //         `Registration successful! Please log in with your email: ${location.state.email}`
// //       );
// //       window.history.replaceState({}, document.title);
// //     }
// //   }, [location]);
  
// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };
  
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError('');
    
// //     try {
// //       const result = await login({
// //         email: formData.email,
// //         password: formData.password
// //       });
      
// //       if (result.success) {
// //         console.log('Login successful, user role:', result.user.role);
// //         // The navigation will be handled by the useEffect above
// //       } else {
// //         setError(result.message || 'Login failed');
// //       }
// //     } catch (err) {
// //       // Enhanced error handling
// //       if (err.response) {
// //         // Server responded with error status
// //         setError(err.response.data?.message || 'Login failed. Please check your credentials.');
// //       } else if (err.request) {
// //         // Request made but no response received
// //         setError('Network error. Please check your connection and try again.');
// //       } else {
// //         // Something else happened
// //         setError(err.message || 'An unexpected error occurred during login.');
// //       }
// //     } finally {
// //       setLoading(false);
// //     }
// //   };
  
// //   return (
// //     <div className={styles.authContainer}>
// //       <div className={styles.authCard}>
// //         <div className={styles.authHeader}>
// //           <h2 className={styles.authTitle}>Welcome Back</h2>
// //           <p className={styles.authSubtitle}>Log in to your account</p>
// //         </div>
        
// //         {successMessage && (
// //           <div className={styles.successMessage}>
// //             {successMessage}
// //           </div>
// //         )}
        
// //         {error && (
// //           <div className={styles.errorMessage}>
// //             {error}
// //           </div>
// //         )}
        
// //         <form onSubmit={handleSubmit}>
// //           <div className={styles.inputGroup}>
// //             <label htmlFor="email">Email Address</label>
// //             <input
// //               id="email"
// //               name="email"
// //               type="email"
// //               placeholder="Enter your email"
// //               value={formData.email}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>
          
// //           <div className={styles.inputGroup}>
// //             <label htmlFor="password">Password</label>
// //             <input
// //               id="password"
// //               name="password"
// //               type="password"
// //               placeholder="Enter your password"
// //               value={formData.password}
// //               onChange={handleChange}
// //               required
// //               minLength="6"
// //             />
// //             <Link to="/forgot-password" className={styles.forgotPassword}>
// //               Forgot password?
// //             </Link>
// //           </div>
          
// //           <button
// //             type="submit"
// //             className={styles.primaryButton}
// //             disabled={loading}
// //           >
// //             {loading ? 'Logging In...' : 'Log In'}
// //           </button>
// //         </form>
        
// //         <div className={styles.authFooter}>
// //           Don't have an account?{' '}
// //           <Link to="/signup" className={styles.authLink}>
// //             Sign up
// //           </Link>
// //         </div>
        
// //         <div className={styles.adminLogin}>
// //           <Link to="/admin-login" className={styles.adminLink}>
// //             Admin Login
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;










// // src/components/auth/Login.jsx
// import { useState, useEffect } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import styles from './Auth.module.css';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const { login, user, isAuthenticated, forceLogout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   // Add this useEffect to clear authentication when visiting login page
//   useEffect(() => {
//     // If user is already authenticated and visits the login page,
//     // we should log them out first to allow them to log in again
//     if (isAuthenticated && user) {
//       console.log('User is already authenticated but visiting login page, logging out...');
//       forceLogout();
//     }
//   }, [isAuthenticated, user, forceLogout]);
  
//   // Handle navigation when user becomes authenticated
//   useEffect(() => {
//     if (isAuthenticated && user) {
//       console.log('User is authenticated, role:', user.role);
      
//       // Navigate based on user role
//       if (user.role === 'admin') {
//         navigate('/admin-dashboard');
//       } else if (user.role === 'creator') {
//         navigate('/creator-dashboard');
//       } else if (user.role === 'investor') {
//         navigate('/investor-dashboard');
//       } else {
//         navigate('/dashboard');
//       }
//     }
//   }, [isAuthenticated, user, navigate]);
  
//   useEffect(() => {
//     if (location.state?.registrationSuccess) {
//       setSuccessMessage(
//         `Registration successful! Please log in with your email: ${location.state.email}`
//       );
//       window.history.replaceState({}, document.title);
//     }
//   }, [location]);
  
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };
  
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
    
//     try {
//       const result = await login({
//         email: formData.email,
//         password: formData.password
//       });
      
//       if (result.success) {
//         console.log('Login successful, user role:', result.user.role);
//         // The navigation will be handled by the useEffect above
//       } else {
//         setError(result.message || 'Login failed');
//       }
//     } catch (err) {
//       // Enhanced error handling
//       if (err.response) {
//         // Server responded with error status
//         setError(err.response.data?.message || 'Login failed. Please check your credentials.');
//       } else if (err.request) {
//         // Request made but no response received
//         setError('Network error. Please check your connection and try again.');
//       } else {
//         // Something else happened
//         setError(err.message || 'An unexpected error occurred during login.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   return (
//     <div className={styles.authContainer}>
//       <div className={styles.authCard}>
//         <div className={styles.authHeader}>
//           <h2 className={styles.authTitle}>Welcome Back</h2>
//           <p className={styles.authSubtitle}>Log in to your account</p>
//         </div>
        
//         {successMessage && (
//           <div className={styles.successMessage}>
//             {successMessage}
//           </div>
//         )}
        
//         {error && (
//           <div className={styles.errorMessage}>
//             {error}
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit}>
//           <div className={styles.inputGroup}>
//             <label htmlFor="email">Email Address</label>
//             <input
//               id="email"
//               name="email"
//               type="email"
//               placeholder="Enter your email"
//               value={formData.email}
//               onChange={handleChange}
//               required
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
//               minLength="6"
//             />
//             <Link to="/forgot-password" className={styles.forgotPassword}>
//               Forgot password?
//             </Link>
//           </div>
          
//           <button
//             type="submit"
//             className={styles.primaryButton}
//             disabled={loading}
//           >
//             {loading ? 'Logging In...' : 'Log In'}
//           </button>
//         </form>
        
//         <div className={styles.authFooter}>
//           Don't have an account?{' '}
//           <Link to="/signup" className={styles.authLink}>
//             Sign up
//           </Link>
//         </div>
        
//         <div className={styles.adminLogin}>
//           <Link to="/admin-login" className={styles.adminLink}>
//             Admin Login
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;









// src/components/auth/Login.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Auth.module.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const { login, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Handle navigation when user becomes authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      console.log('User is authenticated, role:', user.role);
      
      // Navigate based on user role
      if (user.role === 'admin') {
        navigate('/admin-dashboard');
      } else if (user.role === 'creator') {
        navigate('/creator-dashboard');
      } else if (user.role === 'investor') {
        navigate('/investor-dashboard');
      } else {
        navigate('/dashboard');
      }
    }
  }, [isAuthenticated, user, navigate]);
  
  useEffect(() => {
    if (location.state?.registrationSuccess) {
      setSuccessMessage(
        `Registration successful! Please log in with your email: ${location.state.email}`
      );
      window.history.replaceState({}, document.title);
    }
  }, [location]);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const result = await login({
        email: formData.email,
        password: formData.password
      });
      
      if (result.success) {
        console.log('Login successful, user role:', result.user.role);
        // The navigation will be handled by the useEffect above
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      // Enhanced error handling
      if (err.response) {
        // Server responded with error status
        setError(err.response.data?.message || 'Login failed. Please check your credentials.');
      } else if (err.request) {
        // Request made but no response received
        setError('Network error. Please check your connection and try again.');
      } else {
        // Something else happened
        setError(err.message || 'An unexpected error occurred during login.');
      }
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <h2 className={styles.authTitle}>Welcome Back</h2>
          <p className={styles.authSubtitle}>Log in to your account</p>
        </div>
        
        {successMessage && (
          <div className={styles.successMessage}>
            {successMessage}
          </div>
        )}
        
        {error && (
          <div className={styles.errorMessage}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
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
              minLength="6"
            />
            <Link to="/forgot-password" className={styles.forgotPassword}>
              Forgot password?
            </Link>
          </div>
          
          <button
            type="submit"
            className={styles.primaryButton}
            disabled={loading}
          >
            {loading ? 'Logging In...' : 'Log In'}
          </button>
        </form>
        
        <div className={styles.authFooter}>
          Don't have an account?{' '}
          <Link to="/signup" className={styles.authLink}>
            Sign up
          </Link>
        </div>
        
        <div className={styles.adminLogin}>
          <Link to="/admin-login" className={styles.adminLink}>
            Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;