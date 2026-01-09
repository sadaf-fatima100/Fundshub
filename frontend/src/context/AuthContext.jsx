// // // // // // // // // // // import React, { createContext, useState, useEffect, useContext } from 'react';
// // // // // // // // // // // import api from '../services/api';

// // // // // // // // // // // const AuthContext = createContext();

// // // // // // // // // // // export const useAuth = () => {
// // // // // // // // // // //   return useContext(AuthContext);
// // // // // // // // // // // };

// // // // // // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     const token = localStorage.getItem('token');
// // // // // // // // // // //     if (token) {
// // // // // // // // // // //       api.get('/auth/profile')
// // // // // // // // // // //         .then(response => {
// // // // // // // // // // //           setUser(response.data.data);
// // // // // // // // // // //           setIsAuthenticated(true);
// // // // // // // // // // //         })
// // // // // // // // // // //         .catch(error => {
// // // // // // // // // // //           console.error('Authentication error:', error);
// // // // // // // // // // //           localStorage.removeItem('token');
// // // // // // // // // // //         })
// // // // // // // // // // //         .finally(() => {
// // // // // // // // // // //           setLoading(false);
// // // // // // // // // // //         });
// // // // // // // // // // //     } else {
// // // // // // // // // // //       setLoading(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   }, []);

// // // // // // // // // // //   const login = (token, userData) => {
// // // // // // // // // // //     localStorage.setItem('token', token);
// // // // // // // // // // //     setUser(userData);
// // // // // // // // // // //     setIsAuthenticated(true);
// // // // // // // // // // //   };

// // // // // // // // // // //   const logout = () => {
// // // // // // // // // // //     localStorage.removeItem('token');
// // // // // // // // // // //     setUser(null);
// // // // // // // // // // //     setIsAuthenticated(false);
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <AuthContext.Provider value={{ 
// // // // // // // // // // //       isAuthenticated, 
// // // // // // // // // // //       user, 
// // // // // // // // // // //       loading, 
// // // // // // // // // // //       login, 
// // // // // // // // // // //       logout 
// // // // // // // // // // //     }}>
// // // // // // // // // // //       {children}
// // // // // // // // // // //     </AuthContext.Provider>
// // // // // // // // // // //   );
// // // // // // // // // // // };




// // // // // // // // // // // import React, { createContext, useState, useEffect, useContext } from 'react';
// // // // // // // // // // // import api from '../services/api';

// // // // // // // // // // // const AuthContext = createContext();

// // // // // // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     const token = localStorage.getItem('token');
// // // // // // // // // // //     if (token) {
// // // // // // // // // // //       api.get('/auth/profile')
// // // // // // // // // // //         .then(response => {
// // // // // // // // // // //           setUser(response.data.data);
// // // // // // // // // // //           setIsAuthenticated(true);
// // // // // // // // // // //         })
// // // // // // // // // // //         .catch(error => {
// // // // // // // // // // //           console.error('Authentication error:', error);
// // // // // // // // // // //           localStorage.removeItem('token');
// // // // // // // // // // //         })
// // // // // // // // // // //         .finally(() => {
// // // // // // // // // // //           setLoading(false);
// // // // // // // // // // //         });
// // // // // // // // // // //     } else {
// // // // // // // // // // //       setLoading(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   }, []);

// // // // // // // // // // //   const login = (token, userData) => {
// // // // // // // // // // //     localStorage.setItem('token', token);
// // // // // // // // // // //     setUser(userData);
// // // // // // // // // // //     setIsAuthenticated(true);
// // // // // // // // // // //   };

// // // // // // // // // // //   const logout = () => {
// // // // // // // // // // //     localStorage.removeItem('token');
// // // // // // // // // // //     setUser(null);
// // // // // // // // // // //     setIsAuthenticated(false);
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <AuthContext.Provider value={{ 
// // // // // // // // // // //       isAuthenticated, 
// // // // // // // // // // //       user, 
// // // // // // // // // // //       loading, 
// // // // // // // // // // //       login, 
// // // // // // // // // // //       logout 
// // // // // // // // // // //     }}>
// // // // // // // // // // //       {children}
// // // // // // // // // // //     </AuthContext.Provider>
// // // // // // // // // // //   );
// // // // // // // // // // // };

// // // // // // // // // // // export const useAuth = () => {
// // // // // // // // // // //   const context = useContext(AuthContext);
// // // // // // // // // // //   if (!context) {
// // // // // // // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // // // // // // //   }
// // // // // // // // // // //   return context;
// // // // // // // // // // // };

// // // // // // // // // // // export default AuthContext;



// // // // // // // // // // // import React, { createContext, useState, useEffect, useContext } from 'react';
// // // // // // // // // // // import api from '../services/api';

// // // // // // // // // // // // Create the context
// // // // // // // // // // // const AuthContext = createContext();

// // // // // // // // // // // // Named export of the context
// // // // // // // // // // // export { AuthContext };

// // // // // // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     const token = localStorage.getItem('token');
// // // // // // // // // // //     if (token) {
// // // // // // // // // // //       api.get('/auth/profile')
// // // // // // // // // // //         .then(response => {
// // // // // // // // // // //           setUser(response.data.data);
// // // // // // // // // // //           setIsAuthenticated(true);
// // // // // // // // // // //         })
// // // // // // // // // // //         .catch(error => {
// // // // // // // // // // //           console.error('Authentication error:', error);
// // // // // // // // // // //           localStorage.removeItem('token');
// // // // // // // // // // //         })
// // // // // // // // // // //         .finally(() => {
// // // // // // // // // // //           setLoading(false);
// // // // // // // // // // //         });
// // // // // // // // // // //     } else {
// // // // // // // // // // //       setLoading(false);
// // // // // // // // // // //     }
// // // // // // // // // // //   }, []);

// // // // // // // // // // //   const login = (token, userData) => {
// // // // // // // // // // //     localStorage.setItem('token', token);
// // // // // // // // // // //     setUser(userData);
// // // // // // // // // // //     setIsAuthenticated(true);
// // // // // // // // // // //   };

// // // // // // // // // // //   const logout = () => {
// // // // // // // // // // //     localStorage.removeItem('token');
// // // // // // // // // // //     setUser(null);
// // // // // // // // // // //     setIsAuthenticated(false);
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <AuthContext.Provider value={{ 
// // // // // // // // // // //       isAuthenticated, 
// // // // // // // // // // //       user, 
// // // // // // // // // // //       loading, 
// // // // // // // // // // //       login, 
// // // // // // // // // // //       logout 
// // // // // // // // // // //     }}>
// // // // // // // // // // //       {children}
// // // // // // // // // // //     </AuthContext.Provider>
// // // // // // // // // // //   );
// // // // // // // // // // // };

// // // // // // // // // // // export const useAuth = () => {
// // // // // // // // // // //   const context = useContext(AuthContext);
// // // // // // // // // // //   if (!context) {
// // // // // // // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // // // // // // //   }
// // // // // // // // // // //   return context;
// // // // // // // // // // // };

// // // // // // // // // // // export default AuthContext;



// // // // // // // // // // import React, { createContext, useState, useEffect, useContext } from 'react';
// // // // // // // // // // import api from '../services/api';

// // // // // // // // // // const AuthContext = createContext();

// // // // // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     const token = localStorage.getItem('token');
// // // // // // // // // //     if (token) {
// // // // // // // // // //       api.get('/auth/profile')
// // // // // // // // // //         .then(response => {
// // // // // // // // // //           const userData = response.data.data;
// // // // // // // // // //           setUser(userData);
// // // // // // // // // //           setIsAuthenticated(true);
// // // // // // // // // //         })
// // // // // // // // // //         .catch(error => {
// // // // // // // // // //           console.error('Authentication error:', error);
// // // // // // // // // //           localStorage.removeItem('token');
// // // // // // // // // //           setUser(null);
// // // // // // // // // //           setIsAuthenticated(false);
// // // // // // // // // //         })
// // // // // // // // // //         .finally(() => {
// // // // // // // // // //           setLoading(false);
// // // // // // // // // //         });
// // // // // // // // // //     } else {
// // // // // // // // // //       setLoading(false);
// // // // // // // // // //     }
// // // // // // // // // //   }, []);

// // // // // // // // // //   const login = (token, userData) => {
// // // // // // // // // //     localStorage.setItem('token', token);
// // // // // // // // // //     setUser(userData);
// // // // // // // // // //     setIsAuthenticated(true);
// // // // // // // // // //   };

// // // // // // // // // //   const logout = () => {
// // // // // // // // // //     localStorage.removeItem('token');
// // // // // // // // // //     setUser(null);
// // // // // // // // // //     setIsAuthenticated(false);
// // // // // // // // // //   };

// // // // // // // // // //   return (
// // // // // // // // // //     <AuthContext.Provider value={{ 
// // // // // // // // // //       isAuthenticated, 
// // // // // // // // // //       user, 
// // // // // // // // // //       loading, 
// // // // // // // // // //       login, 
// // // // // // // // // //       logout 
// // // // // // // // // //     }}>
// // // // // // // // // //       {children}
// // // // // // // // // //     </AuthContext.Provider>
// // // // // // // // // //   );
// // // // // // // // // // };

// // // // // // // // // // export const useAuth = () => {
// // // // // // // // // //   const context = useContext(AuthContext);
// // // // // // // // // //   if (!context) {
// // // // // // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // // // // // //   }
// // // // // // // // // //   return context;
// // // // // // // // // // };

// // // // // // // // // // export default AuthContext;


// // // // // // // // // import React, { createContext, useState, useEffect, useContext } from 'react';
// // // // // // // // // import { authAPI } from '../services/api';

// // // // // // // // // const AuthContext = createContext();

// // // // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const token = localStorage.getItem('token');
// // // // // // // // //     if (token) {
// // // // // // // // //       console.log('Found token in localStorage, verifying...');
// // // // // // // // //       authAPI.getProfile()
// // // // // // // // //         .then(response => {
// // // // // // // // //           console.log('Profile verification successful:', response.data);
// // // // // // // // //           const userData = response.data.data;
// // // // // // // // //           setUser(userData);
// // // // // // // // //           setIsAuthenticated(true);
// // // // // // // // //         })
// // // // // // // // //         .catch(error => {
// // // // // // // // //           console.error('Authentication error:', error);
// // // // // // // // //           localStorage.removeItem('token');
// // // // // // // // //           setUser(null);
// // // // // // // // //           setIsAuthenticated(false);
// // // // // // // // //         })
// // // // // // // // //         .finally(() => {
// // // // // // // // //           setLoading(false);
// // // // // // // // //         });
// // // // // // // // //     } else {
// // // // // // // // //       console.log('No token found in localStorage');
// // // // // // // // //       setLoading(false);
// // // // // // // // //     }
// // // // // // // // //   }, []);

// // // // // // // // //   const login = async (credentials) => {
// // // // // // // // //     try {
// // // // // // // // //       console.log('Attempting login with:', credentials);
// // // // // // // // //       const response = await authAPI.login(credentials);
// // // // // // // // //       console.log('Login response:', response.data);
      
// // // // // // // // //       const { token, user } = response.data.data;
// // // // // // // // //       localStorage.setItem('token', token);
// // // // // // // // //       setUser(user);
// // // // // // // // //       setIsAuthenticated(true);
      
// // // // // // // // //       return { success: true };
// // // // // // // // //     } catch (error) {
// // // // // // // // //       console.error('Login error:', error);
// // // // // // // // //       return { 
// // // // // // // // //         success: false, 
// // // // // // // // //         message: error.response?.data?.message || 'Login failed' 
// // // // // // // // //       };
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const logout = () => {
// // // // // // // // //     console.log('Logging out...');
// // // // // // // // //     localStorage.removeItem('token');
// // // // // // // // //     setUser(null);
// // // // // // // // //     setIsAuthenticated(false);
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <AuthContext.Provider value={{ 
// // // // // // // // //       isAuthenticated, 
// // // // // // // // //       user, 
// // // // // // // // //       loading, 
// // // // // // // // //       login, 
// // // // // // // // //       logout 
// // // // // // // // //     }}>
// // // // // // // // //       {children}
// // // // // // // // //     </AuthContext.Provider>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export const useAuth = () => {
// // // // // // // // //   const context = useContext(AuthContext);
// // // // // // // // //   if (!context) {
// // // // // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // // // // //   }
// // // // // // // // //   return context;
// // // // // // // // // };

// // // // // // // // // export default AuthContext;




// // // // // // // // import React, { createContext, useState, useEffect, useContext } from 'react';
// // // // // // // // import { authAPI } from '../services/api';

// // // // // // // // const AuthContext = createContext();

// // // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const token = localStorage.getItem('token');
// // // // // // // //     if (token) {
// // // // // // // //       console.log('Found token in localStorage, verifying...');
// // // // // // // //       authAPI.getProfile()
// // // // // // // //         .then(response => {
// // // // // // // //           console.log('Profile verification successful:', response.data);
// // // // // // // //           const userData = response.data.data.user; // FIXED: Access nested user object
// // // // // // // //           setUser(userData);
// // // // // // // //           setIsAuthenticated(true);
// // // // // // // //         })
// // // // // // // //         .catch(error => {
// // // // // // // //           console.error('Authentication error:', error);
// // // // // // // //           localStorage.removeItem('token');
// // // // // // // //           setUser(null);
// // // // // // // //           setIsAuthenticated(false);
// // // // // // // //         })
// // // // // // // //         .finally(() => {
// // // // // // // //           setLoading(false);
// // // // // // // //         });
// // // // // // // //     } else {
// // // // // // // //       console.log('No token found in localStorage');
// // // // // // // //       setLoading(false);
// // // // // // // //     }
// // // // // // // //   }, []);

// // // // // // // //   const login = async (credentials) => {
// // // // // // // //     try {
// // // // // // // //       console.log('Attempting login with:', credentials);
// // // // // // // //       const response = await authAPI.login(credentials);
// // // // // // // //       console.log('Login response:', response.data);
      
// // // // // // // //       const { token, user } = response.data.data;
// // // // // // // //       localStorage.setItem('token', token);
// // // // // // // //       setUser(user);
// // // // // // // //       setIsAuthenticated(true);
      
// // // // // // // //       return { success: true };
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Login error:', error);
// // // // // // // //       return { 
// // // // // // // //         success: false, 
// // // // // // // //         message: error.response?.data?.message || 'Login failed' 
// // // // // // // //       };
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const logout = () => {
// // // // // // // //     console.log('Logging out...');
// // // // // // // //     localStorage.removeItem('token');
// // // // // // // //     setUser(null);
// // // // // // // //     setIsAuthenticated(false);
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <AuthContext.Provider value={{ 
// // // // // // // //       isAuthenticated, 
// // // // // // // //       user, 
// // // // // // // //       loading, 
// // // // // // // //       login, 
// // // // // // // //       logout 
// // // // // // // //     }}>
// // // // // // // //       {children}
// // // // // // // //     </AuthContext.Provider>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export const useAuth = () => {
// // // // // // // //   const context = useContext(AuthContext);
// // // // // // // //   if (!context) {
// // // // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // // // //   }
// // // // // // // //   return context;
// // // // // // // // };

// // // // // // // // export default AuthContext;






// // // // // // // // import React, { createContext, useState, useEffect, useContext } from 'react';
// // // // // // // // import { authAPI } from '../services/api';

// // // // // // // // const AuthContext = createContext();

// // // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const token = localStorage.getItem('token');
// // // // // // // //     if (token) {
// // // // // // // //       console.log('Found token in localStorage, verifying...');
// // // // // // // //       authAPI.getProfile()
// // // // // // // //         .then(response => {
// // // // // // // //           console.log('Profile verification successful:', response.data);
// // // // // // // //           const userData = response.data.data.user; // FIXED: Access nested user object
// // // // // // // //           setUser(userData);
// // // // // // // //           setIsAuthenticated(true);
// // // // // // // //         })
// // // // // // // //         .catch(error => {
// // // // // // // //           console.error('Authentication error:', error);
// // // // // // // //           localStorage.removeItem('token');
// // // // // // // //           setUser(null);
// // // // // // // //           setIsAuthenticated(false);
// // // // // // // //         })
// // // // // // // //         .finally(() => {
// // // // // // // //           setLoading(false);
// // // // // // // //         });
// // // // // // // //     } else {
// // // // // // // //       console.log('No token found in localStorage');
// // // // // // // //       setLoading(false);
// // // // // // // //     }
// // // // // // // //   }, []);

// // // // // // // //   const login = async (credentials) => {
// // // // // // // //     try {
// // // // // // // //       console.log('Attempting login with:', credentials);
// // // // // // // //       const response = await authAPI.login(credentials);
// // // // // // // //       console.log('Login response:', response.data);
      
// // // // // // // //       // FIXED: Access the correct structure from the response
// // // // // // // //       const { token, user } = response.data.data;
// // // // // // // //       localStorage.setItem('token', token);
// // // // // // // //       setUser(user);
// // // // // // // //       setIsAuthenticated(true);
      
// // // // // // // //       // Return user data along with success status
// // // // // // // //       return { success: true, user };
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Login error:', error);
// // // // // // // //       return { 
// // // // // // // //         success: false, 
// // // // // // // //         message: error.response?.data?.message || 'Login failed' 
// // // // // // // //       };
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const logout = () => {
// // // // // // // //     console.log('Logging out...');
// // // // // // // //     localStorage.removeItem('token');
// // // // // // // //     setUser(null);
// // // // // // // //     setIsAuthenticated(false);
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <AuthContext.Provider value={{ 
// // // // // // // //       isAuthenticated, 
// // // // // // // //       user, 
// // // // // // // //       loading, 
// // // // // // // //       login, 
// // // // // // // //       logout 
// // // // // // // //     }}>
// // // // // // // //       {children}
// // // // // // // //     </AuthContext.Provider>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export const useAuth = () => {
// // // // // // // //   const context = useContext(AuthContext);
// // // // // // // //   if (!context) {
// // // // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // // // //   }
// // // // // // // //   return context;
// // // // // // // // };

// // // // // // // // export default AuthContext;





// // // // // // // // src/context/AuthContext.jsx
// // // // // // // import React, { createContext, useContext, useState, useEffect } from 'react';
// // // // // // // import { useNavigate } from 'react-router-dom';
// // // // // // // import { authAPI } from '../services/api';

// // // // // // // const AuthContext = createContext();

// // // // // // // export const AuthProvider = ({ children }) => {
// // // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // // //   const [user, setUser] = useState(null);
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const navigate = useNavigate();

// // // // // // //   useEffect(() => {
// // // // // // //     const checkAuthStatus = async () => {
// // // // // // //       const token = localStorage.getItem('token');
// // // // // // //       if (token) {
// // // // // // //         console.log('Found token in localStorage, verifying...');
// // // // // // //         try {
// // // // // // //           // Decode the token to get user info
// // // // // // //           const payload = JSON.parse(atob(token.split('.')[1]));
// // // // // // //           console.log('Token payload:', payload);
          
// // // // // // //           // Set user from token payload
// // // // // // //           setUser(payload.user || payload); // Handle both possible structures
// // // // // // //           setIsAuthenticated(true);
// // // // // // //         } catch (error) {
// // // // // // //           console.error('Token verification error:', error);
// // // // // // //           localStorage.removeItem('token');
// // // // // // //           setUser(null);
// // // // // // //           setIsAuthenticated(false);
// // // // // // //         }
// // // // // // //       } else {
// // // // // // //         console.log('No token found in localStorage');
// // // // // // //       }
// // // // // // //       setLoading(false);
// // // // // // //     };

// // // // // // //     checkAuthStatus();
// // // // // // //   }, []);

// // // // // // //   const login = async (credentials) => {
// // // // // // //     try {
// // // // // // //       console.log('Attempting login with:', credentials);
// // // // // // //       const response = await authAPI.login(credentials);
// // // // // // //       console.log('Login response:', response.data);
      
// // // // // // //       // FIXED: Access the correct structure from the response
// // // // // // //       const { data } = response.data; // This is the inner data object
// // // // // // //       const token = data.token;
// // // // // // //       const userData = data.user;
      
// // // // // // //       console.log('Extracted user data:', userData);
      
// // // // // // //       // Store token in localStorage
// // // // // // //       localStorage.setItem('token', token);
      
// // // // // // //       // Update context state
// // // // // // //       setUser(userData);
// // // // // // //       setIsAuthenticated(true);
      
// // // // // // //       // FIXED: Add navigation based on user role
// // // // // // //       if (userData.role === 'admin') {
// // // // // // //         console.log('Navigating to admin dashboard');
// // // // // // //         navigate('/admin-dashboard');
// // // // // // //       } else if (userData.role === 'creator') {
// // // // // // //         console.log('Navigating to creator dashboard');
// // // // // // //         navigate('/creator-dashboard');
// // // // // // //       } else if (userData.role === 'investor') {
// // // // // // //         console.log('Navigating to investor dashboard');
// // // // // // //         navigate('/investor-dashboard');
// // // // // // //       }
      
// // // // // // //       // Return user data along with success status
// // // // // // //       return { success: true, user: userData };
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Login error:', error);
// // // // // // //       return { 
// // // // // // //         success: false, 
// // // // // // //         message: error.response?.data?.message || 'Login failed' 
// // // // // // //       };
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const logout = () => {
// // // // // // //     console.log('Logging out...');
// // // // // // //     localStorage.removeItem('token');
// // // // // // //     setUser(null);
// // // // // // //     setIsAuthenticated(false);
// // // // // // //     navigate('/login');
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <AuthContext.Provider value={{ 
// // // // // // //       isAuthenticated, 
// // // // // // //       user, 
// // // // // // //       loading, 
// // // // // // //       login, 
// // // // // // //       logout 
// // // // // // //     }}>
// // // // // // //       {children}
// // // // // // //     </AuthContext.Provider>
// // // // // // //   );
// // // // // // // };

// // // // // // // export const useAuth = () => {
// // // // // // //   const context = useContext(AuthContext);
// // // // // // //   if (!context) {
// // // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // // //   }
// // // // // // //   return context;
// // // // // // // };







// // // // // // // src/context/AuthContext.jsx
// // // // // // import React, { createContext, useContext, useState, useEffect } from 'react';
// // // // // // import { useNavigate } from 'react-router-dom';
// // // // // // import { authAPI } from '../services/api';

// // // // // // const AuthContext = createContext();

// // // // // // export const AuthProvider = ({ children }) => {
// // // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // // //   const [user, setUser] = useState(null);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const navigate = useNavigate();

// // // // // //   useEffect(() => {
// // // // // //     const checkAuthStatus = async () => {
// // // // // //       const token = localStorage.getItem('token');
// // // // // //       if (token) {
// // // // // //         try {
// // // // // //           // Decode the token to get user info
// // // // // //           const payload = JSON.parse(atob(token.split('.')[1]));
          
// // // // // //           // Set user from token payload
// // // // // //           setUser({
// // // // // //             id: payload.id,
// // // // // //             email: payload.email,
// // // // // //             role: payload.role,
// // // // // //             name: payload.name
// // // // // //           });
// // // // // //           setIsAuthenticated(true);
// // // // // //         } catch (error) {
// // // // // //           console.error('Token verification error:', error);
// // // // // //           localStorage.removeItem('token');
// // // // // //           setUser(null);
// // // // // //           setIsAuthenticated(false);
// // // // // //         }
// // // // // //       }
// // // // // //       setLoading(false);
// // // // // //     };
    
// // // // // //     checkAuthStatus();
// // // // // //   }, []);

// // // // // //   const login = async (credentials) => {
// // // // // //     try {
// // // // // //       console.log('Attempting login with:', credentials);
// // // // // //       const response = await authAPI.login(credentials);
// // // // // //       console.log('Login response:', response.data);
      
// // // // // //       // Access the correct structure from the response
// // // // // //       const { data } = response.data;
// // // // // //       const token = data.token;
// // // // // //       const userData = data.user;
      
// // // // // //       console.log('Extracted user data:', userData);
      
// // // // // //       // Store token in localStorage
// // // // // //       localStorage.setItem('token', token);
      
// // // // // //       // Update context state
// // // // // //       setUser(userData);
// // // // // //       setIsAuthenticated(true);
      
// // // // // //       // Navigation based on user role
// // // // // //       if (userData.role === 'admin') {
// // // // // //         console.log('Navigating to admin dashboard');
// // // // // //         navigate('/admin-dashboard');
// // // // // //       } else if (userData.role === 'creator') {
// // // // // //         console.log('Navigating to creator dashboard');
// // // // // //         navigate('/creator-dashboard');
// // // // // //       } else if (userData.role === 'investor') {
// // // // // //         console.log('Navigating to investor dashboard');
// // // // // //         navigate('/investor-dashboard');
// // // // // //       }
      
// // // // // //       return { success: true, user: userData };
// // // // // //     } catch (error) {
// // // // // //       console.error('Login error:', error);
// // // // // //       return { 
// // // // // //         success: false, 
// // // // // //         message: error.response?.data?.message || 'Login failed' 
// // // // // //       };
// // // // // //     }
// // // // // //   };

// // // // // //   const logout = () => {
// // // // // //     console.log('Logging out...');
// // // // // //     localStorage.removeItem('token');
// // // // // //     setUser(null);
// // // // // //     setIsAuthenticated(false);
// // // // // //     navigate('/login');
// // // // // //   };

// // // // // //   return (
// // // // // //     <AuthContext.Provider value={{ 
// // // // // //       isAuthenticated, 
// // // // // //       user, 
// // // // // //       loading, 
// // // // // //       login, 
// // // // // //       logout 
// // // // // //     }}>
// // // // // //       {children}
// // // // // //     </AuthContext.Provider>
// // // // // //   );
// // // // // // };

// // // // // // export const useAuth = () => {
// // // // // //   const context = useContext(AuthContext);
// // // // // //   if (!context) {
// // // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // // //   }
// // // // // //   return context;
// // // // // // };









// // // // // // src/context/AuthContext.jsx
// // // // // import React, { createContext, useContext, useState, useEffect } from 'react';
// // // // // import { authAPI } from '../services/api';

// // // // // const AuthContext = createContext();

// // // // // export const AuthProvider = ({ children }) => {
// // // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // // //   const [user, setUser] = useState(null);
// // // // //   const [loading, setLoading] = useState(true);

// // // // //   useEffect(() => {
// // // // //     const checkAuthStatus = async () => {
// // // // //       const token = localStorage.getItem('token');
// // // // //       if (token) {
// // // // //         try {
// // // // //           // Decode the token to get user info
// // // // //           const payload = JSON.parse(atob(token.split('.')[1]));
// // // // //           console.log('Token payload:', payload);
          
// // // // //           // Set user from token payload
// // // // //           setUser({
// // // // //             id: payload.id,
// // // // //             email: payload.email,
// // // // //             role: payload.role,
// // // // //             name: payload.name
// // // // //           });
// // // // //           setIsAuthenticated(true);
// // // // //         } catch (error) {
// // // // //           console.error('Token verification error:', error);
// // // // //           localStorage.removeItem('token');
// // // // //           setUser(null);
// // // // //           setIsAuthenticated(false);
// // // // //         }
// // // // //       }
// // // // //       setLoading(false);
// // // // //     };
    
// // // // //     checkAuthStatus();
// // // // //   }, []);

// // // // //   const login = async (credentials) => {
// // // // //     try {
// // // // //       console.log('Attempting login with:', credentials);
// // // // //       const response = await authAPI.login(credentials);
// // // // //       console.log('Login response:', response.data);
      
// // // // //       // Access the correct structure from the response
// // // // //       const { data } = response.data;
// // // // //       const token = data.token;
// // // // //       const userData = data.user;
      
// // // // //       console.log('Extracted user data:', userData);
      
// // // // //       // Store token in localStorage
// // // // //       localStorage.setItem('token', token);
      
// // // // //       // Update context state
// // // // //       setUser(userData);
// // // // //       setIsAuthenticated(true);
      
// // // // //       // Return user data for component to handle navigation
// // // // //       return { success: true, user: userData };
// // // // //     } catch (error) {
// // // // //       console.error('Login error:', error);
// // // // //       return { 
// // // // //         success: false, 
// // // // //         message: error.response?.data?.message || 'Login failed' 
// // // // //       };
// // // // //     }
// // // // //   };

// // // // //   const logout = () => {
// // // // //     console.log('Logging out...');
// // // // //     localStorage.removeItem('token');
// // // // //     setUser(null);
// // // // //     setIsAuthenticated(false);
// // // // //   };

// // // // //   return (
// // // // //     <AuthContext.Provider value={{ 
// // // // //       isAuthenticated, 
// // // // //       user, 
// // // // //       loading, 
// // // // //       login, 
// // // // //       logout 
// // // // //     }}>
// // // // //       {children}
// // // // //     </AuthContext.Provider>
// // // // //   );
// // // // // };

// // // // // export const useAuth = () => {
// // // // //   const context = useContext(AuthContext);
// // // // //   if (!context) {
// // // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // // //   }
// // // // //   return context;
// // // // // };

















// // // // // src/context/AuthContext.jsx
// // // // import React, { createContext, useContext, useState, useEffect } from 'react';
// // // // import { authAPI } from '../services/api';

// // // // const AuthContext = createContext();

// // // // export const AuthProvider = ({ children }) => {
// // // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // // //   const [user, setUser] = useState(null);
// // // //   const [loading, setLoading] = useState(true);

// // // //   useEffect(() => {
// // // //     const checkAuthStatus = async () => {
// // // //       const token = localStorage.getItem('token');
// // // //       if (token) {
// // // //         try {
// // // //           // Set the token in the API headers
// // // //           authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
// // // //           // Get user profile from the server
// // // //           const response = await authAPI.getProfile();
          
// // // //           if (response.data.success) {
// // // //             setUser(response.data.data.user);
// // // //             setIsAuthenticated(true);
// // // //           } else {
// // // //             // Token is invalid, clear it
// // // //             localStorage.removeItem('token');
// // // //             delete authAPI.defaults.headers.common['Authorization'];
// // // //             setUser(null);
// // // //             setIsAuthenticated(false);
// // // //           }
// // // //         } catch (error) {
// // // //           console.error('Token verification error:', error);
// // // //           localStorage.removeItem('token');
// // // //           delete authAPI.defaults.headers.common['Authorization'];
// // // //           setUser(null);
// // // //           setIsAuthenticated(false);
// // // //         }
// // // //       }
// // // //       setLoading(false);
// // // //     };
    
// // // //     checkAuthStatus();
// // // //   }, []);

// // // //   const login = async (credentials) => {
// // // //     try {
// // // //       console.log('Attempting login with:', credentials);
// // // //       const response = await authAPI.login(credentials);
// // // //       console.log('Login response:', response.data);
      
// // // //       // Access the correct structure from the response
// // // //       const { data } = response.data;
// // // //       const token = data.token;
// // // //       const userData = data.user;
      
// // // //       console.log('Extracted user data:', userData);
      
// // // //       // Store token in localStorage
// // // //       localStorage.setItem('token', token);
      
// // // //       // Set the token in the API headers
// // // //       authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
// // // //       // Update context state
// // // //       setUser(userData);
// // // //       setIsAuthenticated(true);
      
// // // //       // Return user data for component to handle navigation
// // // //       return { success: true, user: userData };
// // // //     } catch (error) {
// // // //       console.error('Login error:', error);
// // // //       return { 
// // // //         success: false, 
// // // //         message: error.response?.data?.message || 'Login failed' 
// // // //       };
// // // //     }
// // // //   };

// // // //   const logout = () => {
// // // //     console.log('Logging out...');
// // // //     localStorage.removeItem('token');
// // // //     delete authAPI.defaults.headers.common['Authorization'];
// // // //     setUser(null);
// // // //     setIsAuthenticated(false);
// // // //   };

// // // //   return (
// // // //     <AuthContext.Provider value={{ 
// // // //       isAuthenticated, 
// // // //       user, 
// // // //       loading, 
// // // //       login, 
// // // //       logout 
// // // //     }}>
// // // //       {children}
// // // //     </AuthContext.Provider>
// // // //   );
// // // // };

// // // // export const useAuth = () => {
// // // //   const context = useContext(AuthContext);
// // // //   if (!context) {
// // // //     throw new Error('useAuth must be used within an AuthProvider');
// // // //   }
// // // //   return context;
// // // // };

















// // // // src/context/AuthContext.jsx
// // // import React, { createContext, useContext, useState, useEffect } from 'react';
// // // import axios from 'axios';
// // // import { authAPI } from '../services/api';

// // // const AuthContext = createContext();

// // // export const AuthProvider = ({ children }) => {
// // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // //   const [user, setUser] = useState(null);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     const checkAuthStatus = async () => {
// // //       const token = localStorage.getItem('token');
// // //       if (token) {
// // //         try {
// // //           // Set the token in the API headers
// // //           axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
// // //           // Get user profile from the server
// // //           const response = await authAPI.getProfile();
          
// // //           if (response.data.success) {
// // //             setUser(response.data.data.user);
// // //             setIsAuthenticated(true);
// // //           } else {
// // //             // Token is invalid, clear it
// // //             localStorage.removeItem('token');
// // //             delete axios.defaults.headers.common['Authorization'];
// // //             setUser(null);
// // //             setIsAuthenticated(false);
// // //           }
// // //         } catch (error) {
// // //           console.error('Token verification error:', error);
// // //           localStorage.removeItem('token');
// // //           delete axios.defaults.headers.common['Authorization'];
// // //           setUser(null);
// // //           setIsAuthenticated(false);
// // //         }
// // //       }
// // //       setLoading(false);
// // //     };
    
// // //     checkAuthStatus();
// // //   }, []);

// // //   const login = async (credentials) => {
// // //     try {
// // //       console.log('Attempting login with:', credentials);
// // //       const response = await authAPI.login(credentials);
// // //       console.log('Login response:', response.data);
      
// // //       // Access the correct structure from the response
// // //       const { data } = response.data;
// // //       const token = data.token;
// // //       const userData = data.user;
      
// // //       console.log('Extracted user data:', userData);
      
// // //       // Store token in localStorage
// // //       localStorage.setItem('token', token);
      
// // //       // Set the token in the API headers using axios directly
// // //       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
// // //       // Update context state
// // //       setUser(userData);
// // //       setIsAuthenticated(true);
      
// // //       // Return user data for component to handle navigation
// // //       return { success: true, user: userData };
// // //     } catch (error) {
// // //       console.error('Login error:', error);
// // //       return { 
// // //         success: false, 
// // //         message: error.response?.data?.message || 'Login failed' 
// // //       };
// // //     }
// // //   };

// // //   const logout = () => {
// // //     console.log('Logging out...');
// // //     localStorage.removeItem('token');
// // //     delete axios.defaults.headers.common['Authorization'];
// // //     setUser(null);
// // //     setIsAuthenticated(false);
// // //   };

// // //   return (
// // //     <AuthContext.Provider value={{ 
// // //       isAuthenticated, 
// // //       user, 
// // //       loading, 
// // //       login, 
// // //       logout 
// // //     }}>
// // //       {children}
// // //     </AuthContext.Provider>
// // //   );
// // // };

// // // export const useAuth = () => {
// // //   const context = useContext(AuthContext);
// // //   if (!context) {
// // //     throw new Error('useAuth must be used within an AuthProvider');
// // //   }
// // //   return context;
// // // };













// // // src/context/AuthContext.jsx
// // import React, { createContext, useContext, useState, useEffect } from 'react';
// // import axios from 'axios';
// // import { authAPI } from '../services/api';

// // const AuthContext = createContext();

// // export const AuthProvider = ({ children }) => {
// //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// //   const [user, setUser] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const checkAuthStatus = async () => {
// //       const token = localStorage.getItem('token');
// //       if (token) {
// //         try {
// //           // Set the token in the API headers
// //           axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
// //           // Get user profile from the server
// //           const response = await authAPI.getProfile();
          
// //           if (response.data.success) {
// //             setUser(response.data.data.user);
// //             setIsAuthenticated(true);
// //           } else {
// //             // Token is invalid, clear it
// //             localStorage.removeItem('token');
// //             delete axios.defaults.headers.common['Authorization'];
// //             setUser(null);
// //             setIsAuthenticated(false);
// //           }
// //         } catch (error) {
// //           console.error('Token verification error:', error);
// //           localStorage.removeItem('token');
// //           delete axios.defaults.headers.common['Authorization'];
// //           setUser(null);
// //           setIsAuthenticated(false);
// //         }
// //       }
// //       setLoading(false);
// //     };
    
// //     checkAuthStatus();
// //   }, []);

// //   const login = async (credentials) => {
// //     try {
// //       console.log('Attempting login with:', credentials);
// //       const response = await authAPI.login(credentials);
// //       console.log('Login response:', response.data);
      
// //       // Access the correct structure from the response
// //       const { data } = response.data;
// //       const token = data.token;
// //       const userData = data.user;
      
// //       console.log('Extracted user data:', userData);
      
// //       // Store token in localStorage
// //       localStorage.setItem('token', token);
      
// //       // Set the token in the API headers using axios directly
// //       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
// //       // Update context state
// //       setUser(userData);
// //       setIsAuthenticated(true);
      
// //       // Return user data for component to handle navigation
// //       return { success: true, user: userData };
// //     } catch (error) {
// //       console.error('Login error:', error);
// //       return { 
// //         success: false, 
// //         message: error.response?.data?.message || 'Login failed' 
// //       };
// //     }
// //   };

// //   const logout = () => {
// //     console.log('Logging out...');
// //     localStorage.removeItem('token');
// //     delete axios.defaults.headers.common['Authorization'];
// //     setUser(null);
// //     setIsAuthenticated(false);
// //   };

// //   // Add a function to force logout and clear authentication
// //   const forceLogout = () => {
// //     console.log('Force logging out...');
// //     localStorage.removeItem('token');
// //     delete axios.defaults.headers.common['Authorization'];
// //     setUser(null);
// //     setIsAuthenticated(false);
// //   };

// //   return (
// //     <AuthContext.Provider value={{ 
// //       isAuthenticated, 
// //       user, 
// //       loading, 
// //       login, 
// //       logout,
// //       forceLogout  // Add this new function
// //     }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (!context) {
// //     throw new Error('useAuth must be used within an AuthProvider');
// //   }
// //   return context;
// // };











// // src/context/AuthContext.jsx
// import React, { createContext, useContext, useState, useEffect } from 'react';
// import axios from 'axios';
// import { authAPI } from '../services/api';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const checkAuthStatus = async () => {
//       const token = localStorage.getItem('token');
//       if (token) {
//         try {
//           // Set the token in the API headers
//           axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
//           // Get user profile from the server
//           const response = await authAPI.getProfile();
          
//           if (response.data.success) {
//             setUser(response.data.data.user);
//             setIsAuthenticated(true);
//           } else {
//             // Token is invalid, clear it
//             localStorage.removeItem('token');
//             delete axios.defaults.headers.common['Authorization'];
//             setUser(null);
//             setIsAuthenticated(false);
//           }
//         } catch (error) {
//           console.error('Token verification error:', error);
//           localStorage.removeItem('token');
//           delete axios.defaults.headers.common['Authorization'];
//           setUser(null);
//           setIsAuthenticated(false);
//         }
//       }
//       setLoading(false);
//     };
    
//     checkAuthStatus();
//   }, []);

//   const login = async (credentials) => {
//     try {
//       console.log('Attempting login with:', credentials);
//       const response = await authAPI.login(credentials);
//       console.log('Login response:', response.data);
      
//       // Access the correct structure from the response
//       const { data } = response.data;
//       const token = data.token;
//       const userData = data.user;
      
//       console.log('Extracted user data:', userData);
      
//       // Store token in localStorage
//       localStorage.setItem('token', token);
      
//       // Set the token in the API headers using axios directly
//       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
//       // Update context state
//       setUser(userData);
//       setIsAuthenticated(true);
      
//       // Return user data for component to handle navigation
//       return { success: true, user: userData };
//     } catch (error) {
//       console.error('Login error:', error);
//       return { 
//         success: false, 
//         message: error.response?.data?.message || 'Login failed' 
//       };
//     }
//   };

//   const logout = () => {
//     console.log('Logging out...');
//     localStorage.removeItem('token');
//     delete axios.defaults.headers.common['Authorization'];
//     setUser(null);
//     setIsAuthenticated(false);
//   };

//   // Add a function to force logout and clear authentication
//   const forceLogout = () => {
//     console.log('Force logging out...');
//     localStorage.removeItem('token');
//     delete axios.defaults.headers.common['Authorization'];
//     setUser(null);
//     setIsAuthenticated(false);
//   };

//   return (
//     <AuthContext.Provider value={{ 
//       isAuthenticated, 
//       user, 
//       loading, 
//       login, 
//       logout,
//       forceLogout
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };









// // src/context/AuthContext.jsx
// import React, { createContext, useContext, useState, useEffect } from 'react';
// import axios from 'axios';
// import { authAPI } from '../services/api';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
  
//   useEffect(() => {
//     const checkAuthStatus = async () => {
//       const token = localStorage.getItem('token');
//       if (token) {
//         try {
//           // Set the token in the API headers
//           axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
//           // Get user profile from the server
//           const response = await authAPI.getProfile();
//           console.log('Auth profile response:', response.data);
          
//           if (response.data && response.data.success) {
//             setUser(response.data.data.user);
//             setIsAuthenticated(true);
//           } else {
//             // Token is invalid, clear it
//             localStorage.removeItem('token');
//             delete axios.defaults.headers.common['Authorization'];
//             setUser(null);
//             setIsAuthenticated(false);
//           }
//         } catch (error) {
//           console.error('Token verification error:', error);
//           localStorage.removeItem('token');
//           delete axios.defaults.headers.common['Authorization'];
//           setUser(null);
//           setIsAuthenticated(false);
//         }
//       }
//       setLoading(false);
//     };
    
//     checkAuthStatus();
//   }, []);
  
//   const login = async (credentials) => {
//     try {
//       console.log('Attempting login with:', credentials);
//       const response = await authAPI.login(credentials);
//       console.log('Login response:', response.data);
      
//       // Access the correct structure from the response
//       const { data } = response.data;
//       const token = data.token;
//       const userData = data.user;
      
//       console.log('Extracted user data:', userData);
      
//       // Store token in localStorage
//       localStorage.setItem('token', token);
      
//       // Set the token in the API headers using axios directly
//       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
//       // Update context state
//       setUser(userData);
//       setIsAuthenticated(true);
      
//       // Return user data for component to handle navigation
//       return { success: true, user: userData };
//     } catch (error) {
//       console.error('Login error:', error);
//       return { 
//         success: false, 
//         message: error.response?.data?.message || 'Login failed' 
//       };
//     }
//   };
  
//   const logout = () => {
//     console.log('Logging out...');
//     localStorage.removeItem('token');
//     delete axios.defaults.headers.common['Authorization'];
//     setUser(null);
//     setIsAuthenticated(false);
//   };
  
//   // Add a function to force logout and clear authentication
//   const forceLogout = () => {
//     console.log('Force logging out...');
//     localStorage.removeItem('token');
//     delete axios.defaults.headers.common['Authorization'];
//     setUser(null);
//     setIsAuthenticated(false);
//   };
  
//   return (
//     <AuthContext.Provider value={{ 
//       isAuthenticated, 
//       user, 
//       loading, 
//       login, 
//       logout,
//       forceLogout
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };





// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Set the token in the API headers
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
          // Get user profile from the server
          const response = await authAPI.getProfile();
          console.log('Auth profile response:', response.data);
          
          if (response.data && response.data.success) {
            setUser(response.data.data.user);
            setIsAuthenticated(true);
          } else {
            // Token is invalid, clear it
            localStorage.removeItem('token');
            delete axios.defaults.headers.common['Authorization'];
            setUser(null);
            setIsAuthenticated(false);
          }
        } catch (error) {
          console.error('Token verification error:', error);
          localStorage.removeItem('token');
          delete axios.defaults.headers.common['Authorization'];
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      setLoading(false);
    };
    
    checkAuthStatus();
  }, []);
  
  const login = async (credentials) => {
    try {
      console.log('Attempting login with:', credentials);
      const response = await authAPI.login(credentials);
      console.log('Login response:', response.data);
      
      // Access the correct structure from the response
      const { data } = response.data;
      const token = data.token;
      const userData = data.user;
      
      console.log('Extracted user data:', userData);
      
      // Store token in localStorage
      localStorage.setItem('token', token);
      
      // Set the token in the API headers using axios directly
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // Update context state
      setUser(userData);
      setIsAuthenticated(true);
      
      // Return user data for component to handle navigation
      return { success: true, user: userData };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };
  
  const logout = () => {
    console.log('Logging out...');
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setIsAuthenticated(false);
  };
  
  // Add a function to force logout and clear authentication
  const forceLogout = () => {
    console.log('Force logging out...');
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setIsAuthenticated(false);
  };
  
  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      user, 
      loading, 
      login, 
      logout,
      forceLogout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Create a named export for useAuth
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Also export the context as default for any imports that might need it
export default AuthContext;