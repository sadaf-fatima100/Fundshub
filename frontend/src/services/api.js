


// // // // // // // // // // // // // // // // // // import axios from 'axios';

// // // // // // // // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // // // // // // // //   baseURL: '/api', // Using proxy
// // // // // // // // // // // // // // // // // //   headers: {
// // // // // // // // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // // // // // // // //   if (token) {
// // // // // // // // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // // //   return config;
// // // // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // // // Enhanced error handling
// // // // // // // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // // // // // // //   response => response,
// // // // // // // // // // // // // // // // // //   error => {
// // // // // // // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // // // // // // //       error.message = error.response.data.message || 'Server error occurred.';
// // // // // // // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // // // // // // //     }
// // // // // // // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // // // );

// // // // // // // // // // // // // // // // // // // Creator Dashboard API methods
// // // // // // // // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // // export default api;



// // // // // // // // // // // // // // // // // import axios from 'axios';

// // // // // // // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // // // // // // //   baseURL: '/api', // Using proxy
// // // // // // // // // // // // // // // // //   headers: {
// // // // // // // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // // // // // // //   if (token) {
// // // // // // // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // //   return config;
// // // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // // Enhanced error handling
// // // // // // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // // // // // //   response => response,
// // // // // // // // // // // // // // // // //   error => {
// // // // // // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // // // // // //       error.message = error.response.data.message || 'Server error occurred.';
// // // // // // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // // // // // //     }
// // // // // // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // // );

// // // // // // // // // // // // // // // // // // Creator Dashboard API methods
// // // // // // // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // // // // // // //   delete: (id) => api.delete(`/projects/${id}`),
// // // // // // // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // // // // // // //   login: (credentials) => api.post('/auth/login', credentials),
// // // // // // // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // // src/services/api.js (adminAPI section)

// // // // // // // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // // // // // // //   getDashboard: () => api.get('/admin/dashboard'),
// // // // // // // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // // // // // // //     console.log('Admin API: Fetching projects with params:', params);
// // // // // // // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => 
// // // // // // // // // // // // // // // // //     api.put(`/admin/projects/${projectId}/status`, { status, adminNotes }),
// // // // // // // // // // // // // // // // //   getUsers: (params = {}) => api.get('/admin/users', { params }),
// // // // // // // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // // // // // // //   getNotifications: (params = {}) => api.get('/admin/notifications', { params }),
// // // // // // // // // // // // // // // // //   markNotificationAsRead: (notificationId) => api.put(`/admin/notifications/${notificationId}/read`),
// // // // // // // // // // // // // // // // //   markAllNotificationsAsRead: (userId) => api.put('/admin/notifications/read-all', { userId }),
// // // // // // // // // // // // // // // // //   deleteNotification: (notificationId) => api.delete(`/admin/notifications/${notificationId}`),
// // // // // // // // // // // // // // // // //   getFees: () => api.get('/admin/fees'),
// // // // // // // // // // // // // // // // //   updateFee: (feeId, feeData) => api.put(`/admin/fees/${feeId}`, feeData)
// // // // // // // // // // // // // // // // // };
// // // // // // // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // export default api;


// // // // // // // // // // // // // // // // import axios from 'axios';

// // // // // // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // // // // // //   baseURL: '/api',
// // // // // // // // // // // // // // // //   headers: {
// // // // // // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // // // // // //   if (token) {
// // // // // // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // //   return config;
// // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // // Enhanced error handling
// // // // // // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // // // // // //   response => response,
// // // // // // // // // // // // // // // // //   error => {
// // // // // // // // // // // // // // // // //     console.error('API Error:', error);
    
// // // // // // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // // // // // //       error.message = error.response.data.message || 'Server error occurred.';
// // // // // // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // // // // // //     }
    
// // // // // // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // // );
// // // // // // // // // // // // // // // // // Enhanced error handling
// // // // // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // // // // //   response => response,
// // // // // // // // // // // // // // // //   error => {
// // // // // // // // // // // // // // // //     console.error('API Error:', error);
    
// // // // // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // // // // //       error.message = error.response.data.message || 'Server error occurred.';
// // // // // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // // // // //     }
    
// // // // // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // );
// // // // // // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // // // // // //   delete: (id) => api.delete(`/projects/${id}`),
// // // // // // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // // //   getUsers: (params = {}) => api.get('/admin/users', { params }),
// // // // // // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // Creator API methods
// // // // // // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // export default api;







// // // // // // // // // // // // // // // import axios from 'axios';

// // // // // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // // // // //   baseURL: '/api',
// // // // // // // // // // // // // // //   headers: {
// // // // // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // // // // //   if (token) {
// // // // // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // //   return config;
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // // // //   response => {
// // // // // // // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // // // // // // //       url: response.config.url,
// // // // // // // // // // // // // // //       method: response.config.method,
// // // // // // // // // // // // // // //       status: response.status,
// // // // // // // // // // // // // // //       data: response.data
// // // // // // // // // // // // // // //     });
// // // // // // // // // // // // // // //     return response;
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   error => {
// // // // // // // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // // // // // // //       url: error.config?.url,
// // // // // // // // // // // // // // //       method: error.config?.method,
// // // // // // // // // // // // // // //       status: error.response?.status,
// // // // // // // // // // // // // // //       data: error.response?.data,
// // // // // // // // // // // // // // //       message: error.message,
// // // // // // // // // // // // // // //       stack: error.stack
// // // // // // // // // // // // // // //     });
    
// // // // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // // // //     }
    
// // // // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // );

// // // // // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // // // // //   delete: (id) => api.delete(`/projects/${id}`),
// // // // // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   getUsers: (params = {}) => api.get('/admin/users', { params }),
// // // // // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Creator API methods
// // // // // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // export default api;








// // // // // // // // // // // // // // import axios from 'axios';

// // // // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // // // //   baseURL: '/api',
// // // // // // // // // // // // // //   headers: {
// // // // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // // // //   if (token) {
// // // // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // //   return config;
// // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // // //   response => {
// // // // // // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // // // // // //       url: response.config.url,
// // // // // // // // // // // // // //       method: response.config.method,
// // // // // // // // // // // // // //       status: response.status,
// // // // // // // // // // // // // //       data: response.data
// // // // // // // // // // // // // //     });
// // // // // // // // // // // // // //     return response;
// // // // // // // // // // // // // //   },
// // // // // // // // // // // // // //   error => {
// // // // // // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // // // // // //       url: error.config?.url,
// // // // // // // // // // // // // //       method: error.config?.method,
// // // // // // // // // // // // // //       status: error.response?.status,
// // // // // // // // // // // // // //       data: error.response?.data,
// // // // // // // // // // // // // //       message: error.message,
// // // // // // // // // // // // // //       stack: error.stack
// // // // // // // // // // // // // //     });
    
// // // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // // //     }
    
// // // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // );

// // // // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // // // // //   },
// // // // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // // // //   delete: (id) => api.delete(`/projects/${id}`),
// // // // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // // // // //   },
// // // // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // // // //   },
// // // // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // // // // //   },
// // // // // // // // // // // // // //   getUsers: (params = {}) => api.get('/admin/users', { params }),
// // // // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // Creator API methods
// // // // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // export default api;




// // // // // // // // // // // // // // // File: /home/z/my-project/ProjectFundsHub/frontend/src/services/api.js

// // // // // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // // // // //   baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',  // ✅ UPDATE THIS LINE
// // // // // // // // // // // // // // //   headers: {
// // // // // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // Baaki ka code bilkul same rahega...
// // // // // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // // // // //   if (token) {
// // // // // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // //   return config;
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // // // //   response => {
// // // // // // // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // // // // // // //       url: response.config.url,
// // // // // // // // // // // // // // //       method: response.config.method,
// // // // // // // // // // // // // // //       status: response.status,
// // // // // // // // // // // // // // //       data: response.data
// // // // // // // // // // // // // // //     });
// // // // // // // // // // // // // // //     return response;
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   error => {
// // // // // // // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // // // // // // //       url: error.config?.url,
// // // // // // // // // // // // // // //       method: error.config?.method,
// // // // // // // // // // // // // // //       status: error.response?.status,
// // // // // // // // // // // // // // //       data: error.response?.data,
// // // // // // // // // // // // // // //       message: error.message,
// // // // // // // // // // // // // // //       stack: error.stack
// // // // // // // // // // // // // // //     });
    
// // // // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // // // //     }
    
// // // // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // );

// // // // // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // // // // //   delete: (id) => api.delete(`/projects/${id}`),
// // // // // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // // // // // //   },
// // // // // // // // // // // // // // //   getUsers: (params = {}) => api.get('/admin/users', { params }),
// // // // // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Creator API methods
// // // // // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // export default api;









// // // // // // // // // // // // // import axios from 'axios';

// // // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // // //   baseURL: '/api',
// // // // // // // // // // // // //   headers: {
// // // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // // //   }
// // // // // // // // // // // // // });

// // // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // // //   if (token) {
// // // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // // // //   }
// // // // // // // // // // // // //   return config;
// // // // // // // // // // // // // });

// // // // // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // // //   response => {
// // // // // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // // // // //       url: response.config.url,
// // // // // // // // // // // // //       method: response.config.method,
// // // // // // // // // // // // //       status: response.status,
// // // // // // // // // // // // //       data: response.data
// // // // // // // // // // // // //     });
// // // // // // // // // // // // //     return response;
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   error => {
// // // // // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // // // // //       url: error.config?.url,
// // // // // // // // // // // // //       method: error.config?.method,
// // // // // // // // // // // // //       status: error.response?.status,
// // // // // // // // // // // // //       data: error.response?.data,
// // // // // // // // // // // // //       message: error.message,
// // // // // // // // // // // // //       stack: error.stack
// // // // // // // // // // // // //     });
    
// // // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // // //     }
    
// // // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // // //   }
// // // // // // // // // // // // // );

// // // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // // };

// // // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // // //   delete: (id) => {
// // // // // // // // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // // // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // // };

// // // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // // // //   },
// // // // // // // // // // // // //   getUsers: (params = {}) => api.get('/admin/users', { params }),
// // // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // // // //   }

// // // // // // // // // // // // // };

// // // // // // // // // // // // // // Creator API methods
// // // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // // };

// // // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // // };

// // // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // // };

// // // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // // };


// // // // // // // // // // // // // export default api;












// // // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // //   baseURL: '/api',
// // // // // // // // // // // //   headers: {
// // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // //   }
// // // // // // // // // // // // });
// // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // //   if (token) {
// // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // // //   }
// // // // // // // // // // // //   return config;
// // // // // // // // // // // // });
// // // // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // //   response => {
// // // // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // // // //       url: response.config.url,
// // // // // // // // // // // //       method: response.config.method,
// // // // // // // // // // // //       status: response.status,
// // // // // // // // // // // //       data: response.data
// // // // // // // // // // // //     });
// // // // // // // // // // // //     return response;
// // // // // // // // // // // //   },
// // // // // // // // // // // //   error => {
// // // // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // // // //       url: error.config?.url,
// // // // // // // // // // // //       method: error.config?.method,
// // // // // // // // // // // //       status: error.response?.status,
// // // // // // // // // // // //       data: error.response?.data,
// // // // // // // // // // // //       message: error.message,
// // // // // // // // // // // //       stack: error.stack
// // // // // // // // // // // //     });
    
// // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // );
// // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // // //   },
// // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // };
// // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // //   delete: (id) => {
// // // // // // // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // // // // // // //   },
// // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // };
// // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // // //   },
// // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   getUsers: (params = {}) => api.get('/admin/users', { params }),
// // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // // //   },
// // // // // // // // // // // //   // Notification endpoints - these now use mock data in the frontend
// // // // // // // // // // // //   getNotifications: () => {
// // // // // // // // // // // //     // Return a resolved promise with mock data
// // // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         success: true,
// // // // // // // // // // // //         data: [
// // // // // // // // // // // //           {
// // // // // // // // // // // //             _id: '1',
// // // // // // // // // // // //             title: 'New User Registration',
// // // // // // // // // // // //             message: 'John Doe has registered as a creator',
// // // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // // // // //             isRead: false
// // // // // // // // // // // //           },
// // // // // // // // // // // //           {
// // // // // // // // // // // //             _id: '2',
// // // // // // // // // // // //             title: 'Project Submitted',
// // // // // // // // // // // //             message: 'A new project "Tech Startup" requires approval',
// // // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // // // // //             isRead: false
// // // // // // // // // // // //           },
// // // // // // // // // // // //           {
// // // // // // // // // // // //             _id: '3',
// // // // // // // // // // // //             title: 'Milestone Request',
// // // // // // // // // // // //             message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // // // // //             isRead: true
// // // // // // // // // // // //           }
// // // // // // // // // // // //         ]
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   markNotificationAsRead: (id) => {
// // // // // // // // // // // //     // Return a resolved promise
// // // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         success: true,
// // // // // // // // // // // //         message: 'Notification marked as read'
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   markAllNotificationsAsRead: () => {
// // // // // // // // // // // //     // Return a resolved promise
// // // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         success: true,
// // // // // // // // // // // //         message: 'All notifications marked as read'
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // };
// // // // // // // // // // // // // Creator API methods
// // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // };
// // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // };
// // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // };
// // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // };

// // // // // // // // // // // // export default api;







// // // // // // // // // // // // import axios from 'axios';

// // // // // // // // // // // // const api = axios.create({
// // // // // // // // // // // //   baseURL: '/api',
// // // // // // // // // // // //   headers: {
// // // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // // Add token to requests
// // // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // // //   if (token) {
// // // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // // //   }
// // // // // // // // // // // //   return config;
// // // // // // // // // // // // });

// // // // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // // //   response => {
// // // // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // // // //       url: response.config.url,
// // // // // // // // // // // //       method: response.config.method,
// // // // // // // // // // // //       status: response.status,
// // // // // // // // // // // //       data: response.data
// // // // // // // // // // // //     });
// // // // // // // // // // // //     return response;
// // // // // // // // // // // //   },
// // // // // // // // // // // //   error => {
// // // // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // // // //       url: error.config?.url,
// // // // // // // // // // // //       method: error.config?.method,
// // // // // // // // // // // //       status: error.response?.status,
// // // // // // // // // // // //       data: error.response?.data,
// // // // // // // // // // // //       message: error.message,
// // // // // // // // // // // //       stack: error.stack
// // // // // // // // // // // //     });
    
// // // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // // //     }
    
// // // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // // //   }
// // // // // // // // // // // // );

// // // // // // // // // // // // // Auth API methods
// // // // // // // // // // // // export const authAPI = {
// // // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // // //   },
// // // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // // };

// // // // // // // // // // // // // Projects API methods
// // // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // // //   delete: (id) => {
// // // // // // // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // // // // // // //   },
// // // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // // };

// // // // // // // // // // // // // Admin API methods
// // // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // // //   },
// // // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   getUsers: (params = {}) => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // // // // // // //     return api.get('/admin/users', { params });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   getUsers: (params = {}) => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // // // // // // //     return api.get('/admin/users', { params });
// // // // // // // // // // // //   },
  
// // // // // // // // // // // //   getUserById: (id) => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // // // // // // // //     return api.get(`/admin/users/${id}`);
// // // // // // // // // // // //   },
// // // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // // //   },
// // // // // // // // // // // //   // Notification endpoints - these now use mock data in the frontend
// // // // // // // // // // // //   getNotifications: () => {
// // // // // // // // // // // //     // Return a resolved promise with mock data
// // // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         success: true,
// // // // // // // // // // // //         data: [
// // // // // // // // // // // //           {
// // // // // // // // // // // //             _id: '1',
// // // // // // // // // // // //             title: 'New User Registration',
// // // // // // // // // // // //             message: 'John Doe has registered as a creator',
// // // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // // // // //             isRead: false
// // // // // // // // // // // //           },
// // // // // // // // // // // //           {
// // // // // // // // // // // //             _id: '2',
// // // // // // // // // // // //             title: 'Project Submitted',
// // // // // // // // // // // //             message: 'A new project "Tech Startup" requires approval',
// // // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // // // // //             isRead: false
// // // // // // // // // // // //           },
// // // // // // // // // // // //           {
// // // // // // // // // // // //             _id: '3',
// // // // // // // // // // // //             title: 'Milestone Request',
// // // // // // // // // // // //             message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // // // // //             isRead: true
// // // // // // // // // // // //           }
// // // // // // // // // // // //         ]
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   markNotificationAsRead: (id) => {
// // // // // // // // // // // //     // Return a resolved promise
// // // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         success: true,
// // // // // // // // // // // //         message: 'Notification marked as read'
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   },
// // // // // // // // // // // //   markAllNotificationsAsRead: () => {
// // // // // // // // // // // //     // Return a resolved promise
// // // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // // //       data: {
// // // // // // // // // // // //         success: true,
// // // // // // // // // // // //         message: 'All notifications marked as read'
// // // // // // // // // // // //       }
// // // // // // // // // // // //     });
// // // // // // // // // // // //   }
// // // // // // // // // // // // };

// // // // // // // // // // // // // Creator API methods
// // // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // // };

// // // // // // // // // // // // // Investor API methods
// // // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // // };

// // // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // // };

// // // // // // // // // // // // // Fee API methods
// // // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // // };

// // // // // // // // // // // // export default api;












// // // // // // // // // // // import axios from 'axios';
// // // // // // // // // // // const api = axios.create({
// // // // // // // // // // //   baseURL: '/api',
// // // // // // // // // // //   headers: {
// // // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // // //   }
// // // // // // // // // // // });
// // // // // // // // // // // // Add token to requests
// // // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // // //   if (token) {
// // // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // // //   }
// // // // // // // // // // //   return config;
// // // // // // // // // // // });
// // // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // // //   response => {
// // // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // // //       url: response.config.url,
// // // // // // // // // // //       method: response.config.method,
// // // // // // // // // // //       status: response.status,
// // // // // // // // // // //       data: response.data
// // // // // // // // // // //     });
// // // // // // // // // // //     return response;
// // // // // // // // // // //   },
// // // // // // // // // // //   error => {
// // // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // // //       url: error.config?.url,
// // // // // // // // // // //       method: error.config?.method,
// // // // // // // // // // //       status: error.response?.status,
// // // // // // // // // // //       data: error.response?.data,
// // // // // // // // // // //       message: error.message,
// // // // // // // // // // //       stack: error.stack
// // // // // // // // // // //     });
    
// // // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // // //     } else if (error.response) {
// // // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // // //     } else if (error.request) {
// // // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // // //     }
    
// // // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // // //   }
// // // // // // // // // // // );
// // // // // // // // // // // // Auth API methods
// // // // // // // // // // // export const authAPI = {
// // // // // // // // // // //   login: (credentials) => {
// // // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // // //   },
// // // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // // };
// // // // // // // // // // // // Projects API methods
// // // // // // // // // // // export const projectAPI = {
// // // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // // //   delete: (id) => {
// // // // // // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // // // // // //   },
// // // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // // };
// // // // // // // // // // // // Admin API methods
// // // // // // // // // // // export const adminAPI = {
// // // // // // // // // // //   getDashboard: () => {
// // // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // // //   },
// // // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // // //   },
// // // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // // //   },
// // // // // // // // // // //   getUsers: (params = {}) => {
// // // // // // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // // // // // //     return api.get('/admin/users', { params });
// // // // // // // // // // //   },
// // // // // // // // // // //   getUserById: (id) => {
// // // // // // // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // // // // // // //     return api.get(`/admin/users/${id}`);
// // // // // // // // // // //   },
// // // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // // //   },
// // // // // // // // // // //   // Notification endpoints - these now use mock data in the frontend
// // // // // // // // // // //   getNotifications: () => {
// // // // // // // // // // //     // Return a resolved promise with mock data
// // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // //       data: {
// // // // // // // // // // //         success: true,
// // // // // // // // // // //         data: [
// // // // // // // // // // //           {
// // // // // // // // // // //             _id: '1',
// // // // // // // // // // //             title: 'New User Registration',
// // // // // // // // // // //             message: 'John Doe has registered as a creator',
// // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // // // //             isRead: false
// // // // // // // // // // //           },
// // // // // // // // // // //           {
// // // // // // // // // // //             _id: '2',
// // // // // // // // // // //             title: 'Project Submitted',
// // // // // // // // // // //             message: 'A new project "Tech Startup" requires approval',
// // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // // // //             isRead: false
// // // // // // // // // // //           },
// // // // // // // // // // //           {
// // // // // // // // // // //             _id: '3',
// // // // // // // // // // //             title: 'Milestone Request',
// // // // // // // // // // //             message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // // // //             isRead: true
// // // // // // // // // // //           }
// // // // // // // // // // //         ]
// // // // // // // // // // //       }
// // // // // // // // // // //     });
// // // // // // // // // // //   },
// // // // // // // // // // //   markNotificationAsRead: (id) => {
// // // // // // // // // // //     // Return a resolved promise
// // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // //       data: {
// // // // // // // // // // //         success: true,
// // // // // // // // // // //         message: 'Notification marked as read'
// // // // // // // // // // //       }
// // // // // // // // // // //     });
// // // // // // // // // // //   },
// // // // // // // // // // //   markAllNotificationsAsRead: () => {
// // // // // // // // // // //     // Return a resolved promise
// // // // // // // // // // //     return Promise.resolve({
// // // // // // // // // // //       data: {
// // // // // // // // // // //         success: true,
// // // // // // // // // // //         message: 'All notifications marked as read'
// // // // // // // // // // //       }
// // // // // // // // // // //     });
// // // // // // // // // // //   }
// // // // // // // // // // // };
// // // // // // // // // // // // Creator API methods
// // // // // // // // // // // export const creatorAPI = {
// // // // // // // // // // //   getDashboard: () => api.get('/creator/dashboard'),
// // // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // // };
// // // // // // // // // // // // Investor API methods
// // // // // // // // // // // export const investorAPI = {
// // // // // // // // // // //   getDashboard: () => api.get('/investor/dashboard'),
// // // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // // };
// // // // // // // // // // // // Milestone API methods
// // // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // // };
// // // // // // // // // // // // Fee API methods
// // // // // // // // // // // export const feeAPI = {
// // // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // // };
// // // // // // // // // // // export default api;









// // // // // // // // // // import axios from 'axios';

// // // // // // // // // // const api = axios.create({
// // // // // // // // // //   baseURL: '/api',
// // // // // // // // // //   headers: {
// // // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // Add token to requests
// // // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // // //   if (token) {
// // // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // // //   }
// // // // // // // // // //   return config;
// // // // // // // // // // });

// // // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // // api.interceptors.response.use(
// // // // // // // // // //   response => {
// // // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // // //       url: response.config.url,
// // // // // // // // // //       method: response.config.method,
// // // // // // // // // //       status: response.status,
// // // // // // // // // //       data: response.data
// // // // // // // // // //     });
// // // // // // // // // //     return response;
// // // // // // // // // //   },
// // // // // // // // // //   error => {
// // // // // // // // // //     console.error('API Error:', {
// // // // // // // // // //       url: error.config?.url,
// // // // // // // // // //       method: error.config?.method,
// // // // // // // // // //       status: error.response?.status,
// // // // // // // // // //       data: error.response?.data,
// // // // // // // // // //       message: error.message,
// // // // // // // // // //       stack: error.stack
// // // // // // // // // //     });
    
// // // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // // //     } else if (error.response) {
// // // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // // //     } else if (error.request) {
// // // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // // //     }
    
// // // // // // // // // //     return Promise.reject(error);
// // // // // // // // // //   }
// // // // // // // // // // );

// // // // // // // // // // // Auth API methods
// // // // // // // // // // export const authAPI = {
// // // // // // // // // //   login: (credentials) => {
// // // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // // //   },
// // // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // // };

// // // // // // // // // // // Projects API methods
// // // // // // // // // // export const projectAPI = {
// // // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // // //   delete: (id) => {
// // // // // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // // // // //   },
// // // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // // };

// // // // // // // // // // // Admin API methods
// // // // // // // // // // export const adminAPI = {
// // // // // // // // // //   getDashboard: () => {
// // // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // // //   },
// // // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // // //   },
// // // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // // //   },
// // // // // // // // // //   getUsers: (params = {}) => {
// // // // // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // // // // //     return api.get('/admin/users', { params });
// // // // // // // // // //   },
// // // // // // // // // //   getUserById: (id) => {
// // // // // // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // // // // // //     return api.get(`/admin/users/${id}`);
// // // // // // // // // //   },
// // // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // // //   getTestProjects: () => {
// // // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // // //   },
// // // // // // // // // //   // Notification endpoints - these now use mock data in the frontend
// // // // // // // // // //   getNotifications: () => {
// // // // // // // // // //     // Return a resolved promise with mock data
// // // // // // // // // //     return Promise.resolve({
// // // // // // // // // //       data: {
// // // // // // // // // //         success: true,
// // // // // // // // // //         data: [
// // // // // // // // // //           {
// // // // // // // // // //             _id: '1',
// // // // // // // // // //             title: 'New User Registration',
// // // // // // // // // //             message: 'John Doe has registered as a creator',
// // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
// // // // // // // // // //             isRead: false
// // // // // // // // // //           },
// // // // // // // // // //           {
// // // // // // // // // //             _id: '2',
// // // // // // // // // //             title: 'Project Submitted',
// // // // // // // // // //             message: 'A new project "Tech Startup" requires approval',
// // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
// // // // // // // // // //             isRead: false
// // // // // // // // // //           },
// // // // // // // // // //           {
// // // // // // // // // //             _id: '3',
// // // // // // // // // //             title: 'Milestone Request',
// // // // // // // // // //             message: 'Milestone release requested for project "Eco Initiative"',
// // // // // // // // // //             createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
// // // // // // // // // //             isRead: true
// // // // // // // // // //           }
// // // // // // // // // //         ]
// // // // // // // // // //       }
// // // // // // // // // //     });
// // // // // // // // // //   },
// // // // // // // // // //   markNotificationAsRead: (id) => {
// // // // // // // // // //     // Return a resolved promise
// // // // // // // // // //     return Promise.resolve({
// // // // // // // // // //       data: {
// // // // // // // // // //         success: true,
// // // // // // // // // //         message: 'Notification marked as read'
// // // // // // // // // //       }
// // // // // // // // // //     });
// // // // // // // // // //   },
// // // // // // // // // //   markAllNotificationsAsRead: () => {
// // // // // // // // // //     // Return a resolved promise
// // // // // // // // // //     return Promise.resolve({
// // // // // // // // // //       data: {
// // // // // // // // // //         success: true,
// // // // // // // // // //         message: 'All notifications marked as read'
// // // // // // // // // //       }
// // // // // // // // // //     });
// // // // // // // // // //   }
// // // // // // // // // // };

// // // // // // // // // // // Creator API methods
// // // // // // // // // // export const creatorAPI = {
// // // // // // // // // //   getDashboard: () => {
// // // // // // // // // //     console.log('Making request to /api/creator/dashboard');
// // // // // // // // // //     return api.get('/creator/dashboard');
// // // // // // // // // //   },
// // // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // // };

// // // // // // // // // // // Investor API methods
// // // // // // // // // // export const investorAPI = {
// // // // // // // // // //   getDashboard: () => {
// // // // // // // // // //     console.log('Making request to /api/investor/dashboard');
// // // // // // // // // //     return api.get('/investor/dashboard');
// // // // // // // // // //   },
// // // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // // //   invest: (investmentData) => api.post('/investor/invest', investmentData),
// // // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // // };

// // // // // // // // // // // Milestone API methods
// // // // // // // // // // export const milestoneAPI = {
// // // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // // };

// // // // // // // // // // // Fee API methods
// // // // // // // // // // export const feeAPI = {
// // // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // // };

// // // // // // // // // // export default api;















// // // // // // // // // // src/services/api.js
// // // // // // // // // import axios from 'axios';

// // // // // // // // // const api = axios.create({
// // // // // // // // //   baseURL: '/api',
// // // // // // // // //   headers: {
// // // // // // // // //     'Content-Type': 'application/json'
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // Add token to requests
// // // // // // // // // api.interceptors.request.use(config => {
// // // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // // //   if (token) {
// // // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // // //   }
// // // // // // // // //   return config;
// // // // // // // // // });

// // // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // // api.interceptors.response.use(
// // // // // // // // //   response => {
// // // // // // // // //     // DEBUG: Log successful responses
// // // // // // // // //     console.log('API Success Response:', {
// // // // // // // // //       url: response.config.url,
// // // // // // // // //       method: response.config.method,
// // // // // // // // //       status: response.status,
// // // // // // // // //       data: response.data
// // // // // // // // //     });
// // // // // // // // //     return response;
// // // // // // // // //   },
// // // // // // // // //   error => {
// // // // // // // // //     console.error('API Error:', {
// // // // // // // // //       url: error.config?.url,
// // // // // // // // //       method: error.config?.method,
// // // // // // // // //       status: error.response?.status,
// // // // // // // // //       data: error.response?.data,
// // // // // // // // //       message: error.message,
// // // // // // // // //       stack: error.stack
// // // // // // // // //     });
    
// // // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // // //     } else if (error.response) {
// // // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // // //     } else if (error.request) {
// // // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // // //     }
    
// // // // // // // // //     return Promise.reject(error);
// // // // // // // // //   }
// // // // // // // // // );

// // // // // // // // // // Auth API methods
// // // // // // // // // export const authAPI = {
// // // // // // // // //   login: (credentials) => {
// // // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // // //   },
// // // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // // };

// // // // // // // // // // Investor API methods
// // // // // // // // // export const investorAPI = {
// // // // // // // // //   getDashboard: () => {
// // // // // // // // //     console.log('Making request to /api/investor/dashboard');
// // // // // // // // //     return api.get('/investor/dashboard');
// // // // // // // // //   },
// // // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // // //   invest: (investmentData) => {
// // // // // // // // //     console.log('Making investment request with:', investmentData);
// // // // // // // // //     return api.post('/investor/invest', investmentData);
// // // // // // // // //   },
// // // // // // // // //   getAnalytics: () => api.get('/investor/analytics')
// // // // // // // // // };

// // // // // // // // // // Creator API methods
// // // // // // // // // export const creatorAPI = {
// // // // // // // // //   getDashboard: () => {
// // // // // // // // //     console.log('Making request to /api/creator/dashboard');
// // // // // // // // //     return api.get('/creator/dashboard');
// // // // // // // // //   },
// // // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // // };

// // // // // // // // // // Admin API methods
// // // // // // // // // export const adminAPI = {
// // // // // // // // //   getDashboard: () => {
// // // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // // //   },
// // // // // // // // //   getProjects: (params = {}) => {
// // // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // // //   },
// // // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // // //   },
// // // // // // // // //   getUsers: (params = {}) => {
// // // // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // // // //     return api.get('/admin/users', { params });
// // // // // // // // //   },
// // // // // // // // //   getUserById: (id) => {
// // // // // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // // // // //     return api.get(`/admin/users/${id}`);
// // // // // // // // //   },
// // // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // // //   getTestProjects: () => {
// // // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // // //   }
// // // // // // // // // };

// // // // // // // // // // Projects API methods
// // // // // // // // // export const projectAPI = {
// // // // // // // // //   getAll: (params) => api.get('/projects', { params }),
// // // // // // // // //   getById: (id) => api.get(`/projects/${id}`),
// // // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // // //   delete: (id) => {
// // // // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // // // //   },
// // // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params })
// // // // // // // // // };

// // // // // // // // // // Milestone API methods
// // // // // // // // // export const milestoneAPI = {
// // // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // // };

// // // // // // // // // // Fee API methods
// // // // // // // // // export const feeAPI = {
// // // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // // };

// // // // // // // // // export default api;








// // // // // // // // // src/services/api.js
// // // // // // // // import axios from 'axios';

// // // // // // // // const api = axios.create({
// // // // // // // //   baseURL: '/api',
// // // // // // // //   headers: {
// // // // // // // //     'Content-Type': 'application/json'
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // Add token to requests
// // // // // // // // api.interceptors.request.use(config => {
// // // // // // // //   const token = localStorage.getItem('token');
// // // // // // // //   if (token) {
// // // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // // //   }
// // // // // // // //   return config;
// // // // // // // // });

// // // // // // // // // Enhanced error handling with detailed logging
// // // // // // // // api.interceptors.response.use(
// // // // // // // //   response => {
// // // // // // // //     // DEBUG: Log successful responses
// // // // // // // //     console.log('API Success Response:', {
// // // // // // // //       url: response.config.url,
// // // // // // // //       method: response.config.method,
// // // // // // // //       status: response.status,
// // // // // // // //       data: response.data
// // // // // // // //     });
// // // // // // // //     return response;
// // // // // // // //   },
// // // // // // // //   error => {
// // // // // // // //     console.error('API Error:', {
// // // // // // // //       url: error.config?.url,
// // // // // // // //       method: error.config?.method,
// // // // // // // //       status: error.response?.status,
// // // // // // // //       data: error.response?.data,
// // // // // // // //       message: error.message,
// // // // // // // //       stack: error.stack
// // // // // // // //     });
    
// // // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // // //     } else if (error.response) {
// // // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // // //     } else if (error.request) {
// // // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // // //     }
    
// // // // // // // //     return Promise.reject(error);
// // // // // // // //   }
// // // // // // // // );

// // // // // // // // // Auth API methods
// // // // // // // // export const authAPI = {
// // // // // // // //   login: (credentials) => {
// // // // // // // //     console.log('Making login request with:', credentials);
// // // // // // // //     return api.post('/auth/login', credentials);
// // // // // // // //   },
// // // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // // };

// // // // // // // // // Investor API methods
// // // // // // // // export const investorAPI = {
// // // // // // // //   getDashboard: () => {
// // // // // // // //     console.log('Making request to /api/investor/dashboard');
// // // // // // // //     return api.get('/investor/dashboard');
// // // // // // // //   },
// // // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // // //   invest: (investmentData) => {
// // // // // // // //     console.log('Making investment request with:', investmentData);
// // // // // // // //     return api.post('/investor/invest', investmentData);
// // // // // // // //   },
// // // // // // // //   getAnalytics: () => api.get('/investor/analytics'),
// // // // // // // //   // Add this method to get approved projects
// // // // // // // //   getApprovedProjects: () => {
// // // // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // // // //   }
// // // // // // // // };

// // // // // // // // // Creator API methods
// // // // // // // // export const creatorAPI = {
// // // // // // // //   getDashboard: () => {
// // // // // // // //     console.log('Making request to /api/creator/dashboard');
// // // // // // // //     return api.get('/creator/dashboard');
// // // // // // // //   },
// // // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`)
// // // // // // // // };

// // // // // // // // // Admin API methods
// // // // // // // // export const adminAPI = {
// // // // // // // //   getDashboard: () => {
// // // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // // //     return api.get('/admin/dashboard');
// // // // // // // //   },
// // // // // // // //   getProjects: (params = {}) => {
// // // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // // //     return api.get('/admin/projects', { params });
// // // // // // // //   },
// // // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // // //   },
// // // // // // // //   getUsers: (params = {}) => {
// // // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // // //     return api.get('/admin/users', { params });
// // // // // // // //   },
// // // // // // // //   getUserById: (id) => {
// // // // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // // // //     return api.get(`/admin/users/${id}`);
// // // // // // // //   },
// // // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // // //   getTestProjects: () => {
// // // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // // //     return api.get('/admin/test-projects');
// // // // // // // //   },
// // // // // // // //   getNotifications: () => {
// // // // // // // //     console.log('Making request to /api/admin/notifications');
// // // // // // // //     return api.get('/admin/notifications');
// // // // // // // //   },
// // // // // // // //   markNotificationAsRead: (id) => {
// // // // // // // //     console.log(`Marking notification ${id} as read`);
// // // // // // // //     return api.put(`/admin/notifications/${id}/read`);
// // // // // // // //   },
// // // // // // // //   markAllNotificationsAsRead: () => {
// // // // // // // //     console.log('Marking all notifications as read');
// // // // // // // //     return api.put(`/admin/notifications/read-all`);
// // // // // // // //   }
// // // // // // // // };

// // // // // // // // // Projects API methods
// // // // // // // // export const projectAPI = {
// // // // // // // //   getAll: (params) => {
// // // // // // // //     console.log('Making request to /api/projects with params:', params);
// // // // // // // //     return api.get('/projects', { params });
// // // // // // // //   },
// // // // // // // //   getById: (id) => {
// // // // // // // //     console.log('Making request to /api/projects/', id);
// // // // // // // //     return api.get(`/projects/${id}`);
// // // // // // // //   },
// // // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // // //   delete: (id) => {
// // // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // // //   },
// // // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
// // // // // // // //   getApprovedProjects: () => {
// // // // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // // // //   }
// // // // // // // // };

// // // // // // // // // Milestone API methods
// // // // // // // // export const milestoneAPI = {
// // // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // // };

// // // // // // // // // Fee API methods
// // // // // // // // export const feeAPI = {
// // // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // // };

// // // // // // // // export default api;









// // // // // // // // src/services/api.js
// // // // // // // import axios from 'axios';

// // // // // // // const api = axios.create({
// // // // // // //   baseURL: '/api',
// // // // // // //   headers: {
// // // // // // //     'Content-Type': 'application/json'
// // // // // // //   }
// // // // // // // });

// // // // // // // // Add token to requests
// // // // // // // api.interceptors.request.use(config => {
// // // // // // //   const token = localStorage.getItem('token');
// // // // // // //   if (token) {
// // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // //   }
// // // // // // //   return config;
// // // // // // // });

// // // // // // // // Enhanced error handling with detailed logging
// // // // // // // api.interceptors.response.use(
// // // // // // //   response => {
// // // // // // //     // DEBUG: Log successful responses
// // // // // // //     console.log('API Success Response:', {
// // // // // // //       url: response.config.url,
// // // // // // //       method: response.config.method,
// // // // // // //       status: response.status,
// // // // // // //       data: response.data
// // // // // // //     });
// // // // // // //     return response;
// // // // // // //   },
// // // // // // //   error => {
// // // // // // //     console.error('API Error:', {
// // // // // // //       url: error.config?.url,
// // // // // // //       method: error.config?.method,
// // // // // // //       status: error.response?.status,
// // // // // // //       data: error.response?.data,
// // // // // // //       message: error.message,
// // // // // // //       stack: error.stack
// // // // // // //     });
    
// // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // //     } else if (error.response) {
// // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // //     } else if (error.request) {
// // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // //     }
    
// // // // // // //     return Promise.reject(error);
// // // // // // //   }
// // // // // // // );

// // // // // // // // Auth API methods
// // // // // // // export const authAPI = {
// // // // // // //   login: (credentials) => {
// // // // // // //     console.log('Making login request with:', credentials);
// // // // // // //     return api.post('/auth/login', credentials);
// // // // // // //   },
// // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // };

// // // // // // // // Investor API methods
// // // // // // // export const investorAPI = {
// // // // // // //   getDashboard: () => {
// // // // // // //     console.log('Making request to /api/investor/dashboard');
// // // // // // //     return api.get('/investor/dashboard');
// // // // // // //   },
// // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // //   invest: (investmentData) => {
// // // // // // //     console.log('Making investment request with:', investmentData);
// // // // // // //     return api.post('/investor/invest', investmentData);
// // // // // // //   },
// // // // // // //   getAnalytics: () => api.get('/investor/analytics'),
// // // // // // //   // Wallet methods
// // // // // // //   getWalletBalance: () => {
// // // // // // //     console.log('Making request to /api/investor/wallet/balance');
// // // // // // //     return api.get('/investor/wallet/balance');
// // // // // // //   },
// // // // // // //   fundWallet: (amount) => {
// // // // // // //     console.log('Making request to /api/investor/wallet/fund with amount:', amount);
// // // // // // //     return api.post('/investor/wallet/fund', { amount });
// // // // // // //   },
// // // // // // //   // Add this method to get approved projects
// // // // // // //   getApprovedProjects: () => {
// // // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // // //   }
// // // // // // // };

// // // // // // // // Creator API methods
// // // // // // // export const creatorAPI = {
// // // // // // //   getDashboard: () => {
// // // // // // //     console.log('Making request to /api/creator/dashboard');
// // // // // // //     return api.get('/creator/dashboard');
// // // // // // //   },
// // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
// // // // // // //   // Wallet methods
// // // // // // //   getWalletBalance: () => {
// // // // // // //     console.log('Making request to /api/creator/wallet/balance');
// // // // // // //     return api.get('/creator/wallet/balance');
// // // // // // //   }
// // // // // // // };

// // // // // // // // Admin API methods
// // // // // // // export const adminAPI = {
// // // // // // //   getDashboard: () => {
// // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // //     return api.get('/admin/dashboard');
// // // // // // //   },
// // // // // // //   getProjects: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // //     return api.get('/admin/projects', { params });
// // // // // // //   },
// // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // //   },
// // // // // // //   getUsers: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // //     return api.get('/admin/users', { params });
// // // // // // //   },
// // // // // // //   getUserById: (id) => {
// // // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // // //     return api.get(`/admin/users/${id}`);
// // // // // // //   },
// // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // //   fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
// // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // //   getTestProjects: () => {
// // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // //     return api.get('/admin/test-projects');
// // // // // // //   },
// // // // // // //   getNotifications: () => {
// // // // // // //     console.log('Making request to /api/admin/notifications');
// // // // // // //     return api.get('/admin/notifications');
// // // // // // //   },
// // // // // // //   markNotificationAsRead: (id) => {
// // // // // // //     console.log(`Marking notification ${id} as read`);
// // // // // // //     return api.put(`/admin/notifications/${id}/read`);
// // // // // // //   },
// // // // // // //   markAllNotificationsAsRead: () => {
// // // // // // //     console.log('Marking all notifications as read');
// // // // // // //     return api.put(`/admin/notifications/read-all`);
// // // // // // //   },
// // // // // // //   // Milestone management
// // // // // // //   getMilestones: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/milestones with params:', params);
// // // // // // //     return api.get('/admin/milestones', { params });
// // // // // // //   },
// // // // // // //   approveMilestone: (milestoneId) => {
// // // // // // //     console.log(`Approving milestone ${milestoneId}`);
// // // // // // //     return api.post(`/admin/milestones/${milestoneId}/release`);
// // // // // // //   },
// // // // // // //   rejectMilestone: (milestoneId, feedback, rejectionReason) => {
// // // // // // //     console.log(`Rejecting milestone ${milestoneId}`);
// // // // // // //     return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
// // // // // // //   },
// // // // // // //   // Transaction management
// // // // // // //   getTransactions: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/transactions with params:', params);
// // // // // // //     return api.get('/admin/transactions', { params });
// // // // // // //   },
// // // // // // //   // Wallet management
// // // // // // //   getWallets: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/wallets with params:', params);
// // // // // // //     return api.get('/admin/wallets', { params });
// // // // // // //   }
// // // // // // // };

// // // // // // // // Projects API methods
// // // // // // // export const projectAPI = {
// // // // // // //   getAll: (params) => {
// // // // // // //     console.log('Making request to /api/projects with params:', params);
// // // // // // //     return api.get('/projects', { params });
// // // // // // //   },
// // // // // // //   getById: (id) => {
// // // // // // //     console.log('Making request to /api/projects/', id);
// // // // // // //     return api.get(`/projects/${id}`);
// // // // // // //   },
// // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // //   delete: (id) => {
// // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // //   },
// // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
// // // // // // //   getApprovedProjects: () => {
// // // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // // //   }
// // // // // // // };

// // // // // // // // Milestone API methods
// // // // // // // export const milestoneAPI = {
// // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // };

// // // // // // // // Fee API methods
// // // // // // // export const feeAPI = {
// // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // };

// // // // // // // export default api;











// // // // // // // // src/services/api.js
// // // // // // // import axios from 'axios';

// // // // // // // const api = axios.create({
// // // // // // //   baseURL: '/api',
// // // // // // //   headers: {
// // // // // // //     'Content-Type': 'application/json'
// // // // // // //   }
// // // // // // // });

// // // // // // // // Add token to requests
// // // // // // // api.interceptors.request.use(config => {
// // // // // // //   const token = localStorage.getItem('token');
// // // // // // //   if (token) {
// // // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // // //   }
// // // // // // //   return config;
// // // // // // // });

// // // // // // // // Enhanced error handling with detailed logging
// // // // // // // api.interceptors.response.use(
// // // // // // //   response => {
// // // // // // //     // DEBUG: Log successful responses
// // // // // // //     console.log('API Success Response:', {
// // // // // // //       url: response.config.url,
// // // // // // //       method: response.config.method,
// // // // // // //       status: response.status,
// // // // // // //       data: response.data
// // // // // // //     });
// // // // // // //     return response;
// // // // // // //   },
// // // // // // //   error => {
// // // // // // //     console.error('API Error:', {
// // // // // // //       url: error.config?.url,
// // // // // // //       method: error.config?.method,
// // // // // // //       status: error.response?.status,
// // // // // // //       data: error.response?.data,
// // // // // // //       message: error.message,
// // // // // // //       stack: error.stack
// // // // // // //     });
    
// // // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // // //     } else if (error.response) {
// // // // // // //       error.message = error.response.data?.message || 'Server error occurred.';
// // // // // // //     } else if (error.request) {
// // // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // // //     }
    
// // // // // // //     return Promise.reject(error);
// // // // // // //   }
// // // // // // // );

// // // // // // // // Auth API methods
// // // // // // // export const authAPI = {
// // // // // // //   login: (credentials) => {
// // // // // // //     console.log('Making login request with:', credentials);
// // // // // // //     return api.post('/auth/login', credentials);
// // // // // // //   },
// // // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // // };

// // // // // // // // Investor API methods
// // // // // // // export const investorAPI = {
// // // // // // //   getDashboard: () => {
// // // // // // //     console.log('Making request to /api/investor/dashboard');
// // // // // // //     return api.get('/investor/dashboard');
// // // // // // //   },
// // // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // // //   invest: (investmentData) => {
// // // // // // //     console.log('Making investment request with:', investmentData);
// // // // // // //     return api.post('/investor/invest', investmentData);
// // // // // // //   },
// // // // // // //   getAnalytics: () => api.get('/investor/analytics'),
// // // // // // //   // Wallet methods
// // // // // // //   getWalletBalance: () => {
// // // // // // //     console.log('Making request to /api/investor/wallet/balance');
// // // // // // //     return api.get('/investor/wallet/balance');
// // // // // // //   },
// // // // // // //   fundWallet: (amount) => {
// // // // // // //     console.log('Making request to /api/investor/wallet/fund with amount:', amount);
// // // // // // //     return api.post('/investor/wallet/fund', { amount });
// // // // // // //   },
// // // // // // //   // Add this method to get approved projects
// // // // // // //   getApprovedProjects: () => {
// // // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // // //   }
// // // // // // // };

// // // // // // // // Creator API methods
// // // // // // // export const creatorAPI = {
// // // // // // //   getDashboard: () => {
// // // // // // //     console.log('Making request to /api/creator/dashboard');
// // // // // // //     return api.get('/creator/dashboard');
// // // // // // //   },
// // // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
// // // // // // //   // Wallet methods
// // // // // // //   getWalletBalance: () => {
// // // // // // //     console.log('Making request to /api/creator/wallet/balance');
// // // // // // //     return api.get('/creator/wallet/balance');
// // // // // // //   },
// // // // // // //   getTransactions: () => {
// // // // // // //     console.log('Making request to /api/creator/transactions');
// // // // // // //     return api.get('/creator/transactions');
// // // // // // //   }
// // // // // // // };

// // // // // // // // Admin API methods
// // // // // // // export const adminAPI = {
// // // // // // //   getDashboard: () => {
// // // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // // //     return api.get('/admin/dashboard');
// // // // // // //   },
// // // // // // //   getProjects: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // // //     return api.get('/admin/projects', { params });
// // // // // // //   },
// // // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // // //   },
// // // // // // //   getUsers: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // // //     return api.get('/admin/users', { params });
// // // // // // //   },
// // // // // // //   getUserById: (id) => {
// // // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // // //     return api.get(`/admin/users/${id}`);
// // // // // // //   },
// // // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // // //   fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
// // // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // // //   getTestProjects: () => {
// // // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // // //     return api.get('/admin/test-projects');
// // // // // // //   },
// // // // // // //   getNotifications: () => {
// // // // // // //     console.log('Making request to /api/admin/notifications');
// // // // // // //     return api.get('/admin/notifications');
// // // // // // //   },
// // // // // // //   markNotificationAsRead: (id) => {
// // // // // // //     console.log(`Marking notification ${id} as read`);
// // // // // // //     return api.put(`/admin/notifications/${id}/read`);
// // // // // // //   },
// // // // // // //   markAllNotificationsAsRead: () => {
// // // // // // //     console.log('Marking all notifications as read');
// // // // // // //     return api.put(`/admin/notifications/read-all`);
// // // // // // //   },
// // // // // // //   // Milestone management
// // // // // // //   getMilestones: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/milestones with params:', params);
// // // // // // //     return api.get('/admin/milestones', { params });
// // // // // // //   },
// // // // // // //   approveMilestone: (milestoneId) => {
// // // // // // //     console.log(`Approving milestone ${milestoneId}`);
// // // // // // //     return api.post(`/admin/milestones/${milestoneId}/release`);
// // // // // // //   },
// // // // // // //   rejectMilestone: (milestoneId, feedback, rejectionReason) => {
// // // // // // //     console.log(`Rejecting milestone ${milestoneId}`);
// // // // // // //     return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
// // // // // // //   },
// // // // // // //   // Transaction management
// // // // // // //   getTransactions: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/transactions with params:', params);
// // // // // // //     return api.get('/admin/transactions', { params });
// // // // // // //   },
// // // // // // //   // Wallet management
// // // // // // //   getWallets: (params = {}) => {
// // // // // // //     console.log('Making request to /api/admin/wallets with params:', params);
// // // // // // //     return api.get('/admin/wallets', { params });
// // // // // // //   }
// // // // // // // };

// // // // // // // // Projects API methods
// // // // // // // export const projectAPI = {
// // // // // // //   getAll: (params) => {
// // // // // // //     console.log('Making request to /api/projects with params:', params);
// // // // // // //     return api.get('/projects', { params });
// // // // // // //   },
// // // // // // //   getById: (id) => {
// // // // // // //     console.log('Making request to /api/projects/', id);
// // // // // // //     return api.get(`/projects/${id}`);
// // // // // // //   },
// // // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // // //   delete: (id) => {
// // // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // // //     return api.delete(`/projects/${id}`);
// // // // // // //   },
// // // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
// // // // // // //   getApprovedProjects: () => {
// // // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // // //   }
// // // // // // // };

// // // // // // // // Milestone API methods
// // // // // // // export const milestoneAPI = {
// // // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // // };

// // // // // // // // Fee API methods
// // // // // // // export const feeAPI = {
// // // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // // };

// // // // // // // export default api;










// // // // // // // src/services/api.js
// // // // // // import axios from 'axios';

// // // // // // const api = axios.create({
// // // // // //   baseURL: '/api',
// // // // // //   headers: {
// // // // // //     'Content-Type': 'application/json'
// // // // // //   }
// // // // // // });

// // // // // // // Add token to requests
// // // // // // api.interceptors.request.use(config => {
// // // // // //   const token = localStorage.getItem('token');
// // // // // //   if (token) {
// // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // //   }
// // // // // //   return config;
// // // // // // });

// // // // // // // Enhanced error handling with detailed logging
// // // // // // api.interceptors.response.use(
// // // // // //   response => {
// // // // // //     // DEBUG: Log successful responses
// // // // // //     console.log('API Success Response:', {
// // // // // //       url: response.config.url,
// // // // // //       method: response.config.method,
// // // // // //       status: response.status,
// // // // // //       data: response.data
// // // // // //     });
// // // // // //     return response;
// // // // // //   },
// // // // // //   error => {
// // // // // //     console.error('API Error:', {
// // // // // //       url: error.config?.url,
// // // // // //       method: error.config?.method,
// // // // // //       status: error.response?.status,
// // // // // //       data: error.response?.data,
// // // // // //       message: error.message,
// // // // // //       stack: error.stack
// // // // // //     });
    
// // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // //     } else if (error.response) {
// // // // // //       error.message = error.response?.data?.message || 'Server error occurred.';
// // // // // //     } else if (error.request) {
// // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // //     }
    
// // // // // //     return Promise.reject(error);
// // // // // //   }
// // // // // // );

// // // // // // // Auth API methods
// // // // // // export const authAPI = {
// // // // // //   login: (credentials) => {
// // // // // //     console.log('Making login request with:', credentials);
// // // // // //     return api.post('/auth/login', credentials);
// // // // // //   },
// // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // };

// // // // // // // Investor API methods
// // // // // // // Investor API methods
// // // // // // export const investorAPI = {
// // // // // //   getDashboard: () => {
// // // // // //     console.log('Making request to /api/investor/dashboard');
// // // // // //     return api.get('/investor/dashboard');
// // // // // //   },
// // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // //   invest: (investmentData) => {
// // // // // //     console.log('Making investment request with:', investmentData);
// // // // // //     return api.post('/investor/invest', investmentData);
// // // // // //   },
// // // // // //   getAnalytics: () => api.get('/investor/analytics'),
// // // // // //   // Wallet methods
// // // // // //   getWalletBalance: () => {
// // // // // //     console.log('Making request to /api/investor/wallet/balance');
// // // // // //     return api.get('/investor/wallet/balance');
// // // // // //   },
// // // // // //   fundWallet: (amount) => {
// // // // // //     console.log('Making request to /api/investor/wallet/fund with amount:', amount);
// // // // // //     return api.post('/investor/wallet/fund', { amount });
// // // // // //   },
// // // // // //   // Get transactions
// // // // // //   getTransactions: () => {
// // // // // //     console.log('Making request to /api/investor/transactions');
// // // // // //     return api.get('/investor/transactions');
// // // // // //   },
// // // // // //   // Get approved projects
// // // // // //   getApprovedProjects: () => {
// // // // // //     console.log('Making request to /api/investor/approved-projects');
// // // // // //     return api.get('/investor/approved-projects');
// // // // // //   }
// // // // // // };
// // // // // // // Creator API methods

// // // // // // // src/services/api.js

// // // // // // // Creator API methods
// // // // // // export const creatorAPI = {
// // // // // //   getDashboard: () => {
// // // // // //     console.log('Making request to /api/creator/dashboard');
// // // // // //     return api.get('/creator/dashboard');
// // // // // //   },
// // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
// // // // // //   // Wallet methods
// // // // // //   getWalletBalance: () => {
// // // // // //     console.log('Making request to /api/creator/wallet/balance');
// // // // // //     return api.get('/creator/wallet/balance');
// // // // // //   },
// // // // // //   getTransactions: () => {
// // // // // //     console.log('Making request to /api/creator/transactions');
// // // // // //     return api.get('/creator/transactions');
// // // // // //   },
// // // // // //   fundWallet: (amount) => {
// // // // // //     console.log('Making request to /api/creator/wallet/fund with amount:', amount);
// // // // // //     return api.post('/creator/wallet/fund', { amount });
// // // // // //   }
// // // // // // };
// // // // // // // Admin API methods
// // // // // // export const adminAPI = {
// // // // // //   getDashboard: () => {
// // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // //     return api.get('/admin/dashboard');
// // // // // //   },
// // // // // //   getProjects: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // //     return api.get('/admin/projects', { params });
// // // // // //   },
// // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // //   },
// // // // // //   getUsers: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // //     return api.get('/admin/users', { params });
// // // // // //   },
// // // // // //   getUserById: (id) => {
// // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // //     return api.get(`/admin/users/${id}`);
// // // // // //   },
// // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // //   fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
// // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // //   getTestProjects: () => {
// // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // //     return api.get('/admin/test-projects');
// // // // // //   },
// // // // // //   getNotifications: () => {
// // // // // //     console.log('Making request to /api/admin/notifications');
// // // // // //     return api.get('/admin/notifications');
// // // // // //   },
// // // // // //   markNotificationAsRead: (id) => {
// // // // // //     console.log(`Marking notification ${id} as read`);
// // // // // //     return api.put(`/admin/notifications/${id}/read`);
// // // // // //   },
// // // // // //   markAllNotificationsAsRead: () => {
// // // // // //     console.log('Marking all notifications as read');
// // // // // //     return api.put(`/admin/notifications/read-all`);
// // // // // //   },
// // // // // //   // Milestone management
// // // // // //   getMilestones: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/milestones with params:', params);
// // // // // //     return api.get('/admin/milestones', { params });
// // // // // //   },
// // // // // //   approveMilestone: (milestoneId) => {
// // // // // //     console.log(`Approving milestone ${milestoneId}`);
// // // // // //     return api.post(`/admin/milestones/${milestoneId}/release`);
// // // // // //   },
// // // // // //   rejectMilestone: (milestoneId, feedback, rejectionReason) => {
// // // // // //     console.log(`Rejecting milestone ${milestoneId}`);
// // // // // //     return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
// // // // // //   },
// // // // // //   // Transaction management
// // // // // //   getTransactions: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/transactions with params:', params);
// // // // // //     return api.get('/admin/transactions', { params });
// // // // // //   },
// // // // // //   // Wallet management
// // // // // //   getWallets: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/wallets with params:', params);
// // // // // //     return api.get('/admin/wallets', { params });
// // // // // //   }
// // // // // // };

// // // // // // // Projects API methods
// // // // // // export const projectAPI = {
// // // // // //   getAll: (params) => {
// // // // // //     console.log('Making request to /api/projects with params:', params);
// // // // // //     return api.get('/projects', { params });
// // // // // //   },
// // // // // //   getById: (id) => {
// // // // // //     console.log('Making request to /api/projects/', id);
// // // // // //     return api.get(`/projects/${id}`);
// // // // // //   },
// // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // //   delete: (id) => {
// // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // //     return api.delete(`/projects/${id}`);
// // // // // //   },
// // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
// // // // // //   getApprovedProjects: () => {
// // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // //   }
// // // // // // };

// // // // // // // Milestone API methods
// // // // // // export const milestoneAPI = {
// // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // };

// // // // // // // Fee API methods
// // // // // // export const feeAPI = {
// // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // };

// // // // // // export default api;




// // // // // // // src/services/api.js
// // // // // // import axios from 'axios';

// // // // // // const api = axios.create({
// // // // // //   baseURL: '/api',
// // // // // //   headers: {
// // // // // //     'Content-Type': 'application/json'
// // // // // //   }
// // // // // // });

// // // // // // // Add token to requests
// // // // // // api.interceptors.request.use(config => {
// // // // // //   const token = localStorage.getItem('token');
// // // // // //   if (token) {
// // // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // // //   }
// // // // // //   return config;
// // // // // // });

// // // // // // // Enhanced error handling with detailed logging
// // // // // // api.interceptors.response.use(
// // // // // //   response => {
// // // // // //     // DEBUG: Log successful responses
// // // // // //     console.log('API Success Response:', {
// // // // // //       url: response.config.url,
// // // // // //       method: response.config.method,
// // // // // //       status: response.status,
// // // // // //       data: response.data
// // // // // //     });
// // // // // //     return response;
// // // // // //   },
// // // // // //   error => {
// // // // // //     console.error('API Error:', {
// // // // // //       url: error.config?.url,
// // // // // //       method: error.config?.method,
// // // // // //       status: error.response?.status,
// // // // // //       data: error.response?.data,
// // // // // //       message: error.message,
// // // // // //       stack: error.stack
// // // // // //     });
    
// // // // // //     if (error.code === 'ERR_NETWORK') {
// // // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // // //     } else if (error.response) {
// // // // // //       error.message = error.response?.data?.message || 'Server error occurred.';
// // // // // //     } else if (error.request) {
// // // // // //       error.message = 'No response from server. Please try again later.';
// // // // // //     }
    
// // // // // //     return Promise.reject(error);
// // // // // //   }
// // // // // // );

// // // // // // // Auth API methods
// // // // // // export const authAPI = {
// // // // // //   login: (credentials) => {
// // // // // //     console.log('Making login request with:', credentials);
// // // // // //     return api.post('/auth/login', credentials);
// // // // // //   },
// // // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // // //   getProfile: () => api.get('/auth/profile'),
// // // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // // };

// // // // // // // Investor API methods
// // // // // // export const investorAPI = {
// // // // // //   getDashboard: () => {
// // // // // //     console.log('Making request to /api/investor/dashboard');
// // // // // //     return api.get('/investor/dashboard');
// // // // // //   },
// // // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // // //   invest: (investmentData) => {
// // // // // //     console.log('Making investment request with:', investmentData);
// // // // // //     return api.post('/investor/invest', investmentData);
// // // // // //   },
// // // // // //   getAnalytics: () => api.get('/investor/analytics'),
// // // // // //   // Wallet methods
// // // // // //   getWalletBalance: () => {
// // // // // //     console.log('Making request to /api/investor/wallet/balance');
// // // // // //     return api.get('/investor/wallet/balance');
// // // // // //   },
// // // // // //   fundWallet: (amount) => {
// // // // // //     console.log('Making request to /api/investor/wallet/fund with amount:', amount);
// // // // // //     return api.post('/investor/wallet/fund', { amount });
// // // // // //   },
// // // // // //   // Get transactions
// // // // // //   getTransactions: () => {
// // // // // //     console.log('Making request to /api/investor/transactions');
// // // // // //     return api.get('/investor/transactions');
// // // // // //   },
// // // // // //   // Get approved projects
// // // // // //   getApprovedProjects: () => {
// // // // // //     console.log('Making request to /api/investor/approved-projects');
// // // // // //     return api.get('/investor/approved-projects');
// // // // // //   }
// // // // // // };

// // // // // // // Creator API methods
// // // // // // export const creatorAPI = {
// // // // // //   getDashboard: () => {
// // // // // //     console.log('Making request to /api/creator/dashboard');
// // // // // //     return api.get('/creator/dashboard');
// // // // // //   },
// // // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
// // // // // //   // Wallet methods
// // // // // //   getWalletBalance: () => {
// // // // // //     console.log('Making request to /api/creator/wallet/balance');
// // // // // //     return api.get('/creator/wallet/balance');
// // // // // //   },
// // // // // //   getTransactions: () => {
// // // // // //     console.log('Making request to /api/creator/transactions');
// // // // // //     return api.get('/creator/transactions');
// // // // // //   }
// // // // // // };

// // // // // // // Admin API methods
// // // // // // export const adminAPI = {
// // // // // //   getDashboard: () => {
// // // // // //     console.log('Making request to /api/admin/dashboard');
// // // // // //     return api.get('/admin/dashboard');
// // // // // //   },
// // // // // //   getProjects: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // // //     return api.get('/admin/projects', { params });
// // // // // //   },
// // // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // // //   },
// // // // // //   getUsers: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // // //     return api.get('/admin/users', { params });
// // // // // //   },
// // // // // //   getUserById: (id) => {
// // // // // //     console.log('Making request to /api/admin/users/', id);
// // // // // //     return api.get(`/admin/users/${id}`);
// // // // // //   },
// // // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // // //   fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
// // // // // //   getAnalytics: () => api.get('/admin/analytics'),
// // // // // //   getTestProjects: () => {
// // // // // //     console.log('Making request to /api/admin/test-projects');
// // // // // //     return api.get('/admin/test-projects');
// // // // // //   },
// // // // // //   getNotifications: () => {
// // // // // //     console.log('Making request to /api/admin/notifications');
// // // // // //     return api.get('/admin/notifications');
// // // // // //   },
// // // // // //   markNotificationAsRead: (id) => {
// // // // // //     console.log(`Marking notification ${id} as read`);
// // // // // //     return api.put(`/admin/notifications/${id}/read`);
// // // // // //   },
// // // // // //   markAllNotificationsAsRead: () => {
// // // // // //     console.log('Marking all notifications as read');
// // // // // //     return api.put(`/admin/notifications/read-all`);
// // // // // //   },
// // // // // //   // Milestone management
// // // // // //   getMilestones: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/milestones with params:', params);
// // // // // //     return api.get('/admin/milestones', { params });
// // // // // //   },
// // // // // //   approveMilestone: (milestoneId) => {
// // // // // //     console.log(`Approving milestone ${milestoneId}`);
// // // // // //     return api.post(`/admin/milestones/${milestoneId}/release`);
// // // // // //   },
// // // // // //   rejectMilestone: (milestoneId, feedback, rejectionReason) => {
// // // // // //     console.log(`Rejecting milestone ${milestoneId}`);
// // // // // //     return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
// // // // // //   },
// // // // // //   // Transaction management
// // // // // //   getTransactions: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/transactions with params:', params);
// // // // // //     return api.get('/admin/transactions', { params });
// // // // // //   },
// // // // // //   // Wallet management
// // // // // //   getWallets: (params = {}) => {
// // // // // //     console.log('Making request to /api/admin/wallets with params:', params);
// // // // // //     return api.get('/admin/wallets', { params });
// // // // // //   }
// // // // // // };

// // // // // // // Projects API methods
// // // // // // export const projectAPI = {
// // // // // //   getAll: (params) => {
// // // // // //     console.log('Making request to /api/projects with params:', params);
// // // // // //     return api.get('/projects', { params });
// // // // // //   },
// // // // // //   getById: (id) => {
// // // // // //     console.log('Making request to /api/projects/', id);
// // // // // //     return api.get(`/projects/${id}`);
// // // // // //   },
// // // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // // //   delete: (id) => {
// // // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // // //     return api.delete(`/projects/${id}`);
// // // // // //   },
// // // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
// // // // // //   getApprovedProjects: () => {
// // // // // //     console.log('Making request to /api/projects?status=approved');
// // // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // // //   }
// // // // // // };

// // // // // // // Milestone API methods
// // // // // // export const milestoneAPI = {
// // // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // // };

// // // // // // // Fee API methods
// // // // // // export const feeAPI = {
// // // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // // };

// // // // // // export default api;


// // // // // // src/services/api.js
// // // // // import axios from 'axios';

// // // // // const api = axios.create({
// // // // //   baseURL: '/api',
// // // // //   headers: {
// // // // //     'Content-Type': 'application/json'
// // // // //   }
// // // // // });

// // // // // // Add token to requests
// // // // // api.interceptors.request.use(config => {
// // // // //   const token = localStorage.getItem('token');
// // // // //   if (token) {
// // // // //     config.headers.Authorization = `Bearer ${token}`;
// // // // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // // // //   }
// // // // //   return config;
// // // // // });

// // // // // // Enhanced error handling with detailed logging
// // // // // api.interceptors.response.use(
// // // // //   response => {
// // // // //     // DEBUG: Log successful responses
// // // // //     console.log('API Success Response:', {
// // // // //       url: response.config.url,
// // // // //       method: response.config.method,
// // // // //       status: response.status,
// // // // //       data: response.data
// // // // //     });
// // // // //     return response;
// // // // //   },
// // // // //   error => {
// // // // //     console.error('API Error:', {
// // // // //       url: error.config?.url,
// // // // //       method: error.config?.method,
// // // // //       status: error.response?.status,
// // // // //       data: error.response?.data,
// // // // //       message: error.message,
// // // // //       stack: error.stack
// // // // //     });
    
// // // // //     if (error.code === 'ERR_NETWORK') {
// // // // //       error.message = 'Network error. Please check if the server is running.';
// // // // //     } else if (error.response) {
// // // // //       error.message = error.response?.data?.message || 'Server error occurred.';
// // // // //     } else if (error.request) {
// // // // //       error.message = 'No response from server. Please try again later.';
// // // // //     }
    
// // // // //     return Promise.reject(error);
// // // // //   }
// // // // // );

// // // // // // Auth API methods
// // // // // export const authAPI = {
// // // // //   login: (credentials) => {
// // // // //     console.log('Making login request with:', credentials);
// // // // //     return api.post('/auth/login', credentials);
// // // // //   },
// // // // //   register: (userData) => api.post('/auth/register', userData),
// // // // //   getProfile: () => api.get('/auth/profile'),
// // // // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // // // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // // // };

// // // // // // Investor API methods
// // // // // export const investorAPI = {
// // // // //   getDashboard: () => {
// // // // //     console.log('Making request to /api/investor/dashboard');
// // // // //     return api.get('/investor/dashboard');
// // // // //   },
// // // // //   getInvestments: () => api.get('/investor/investments'),
// // // // //   invest: (investmentData) => {
// // // // //     console.log('Making investment request with:', investmentData);
// // // // //     return api.post('/investor/invest', investmentData);
// // // // //   },
// // // // //   getAnalytics: () => api.get('/investor/analytics'),
// // // // //   // Wallet methods
// // // // //   getWalletBalance: () => {
// // // // //     console.log('Making request to /api/investor/wallet/balance');
// // // // //     return api.get('/investor/wallet/balance');
// // // // //   },
// // // // //   fundWallet: (amount) => {
// // // // //     console.log('Making request to /api/investor/wallet/fund with amount:', amount);
// // // // //     return api.post('/investor/wallet/fund', { amount });
// // // // //   },
// // // // //   // Get transactions
// // // // //   getTransactions: () => {
// // // // //     console.log('Making request to /api/investor/transactions');
// // // // //     return api.get('/investor/transactions');
// // // // //   },
// // // // //   // Get approved projects
// // // // //   getApprovedProjects: () => {
// // // // //     console.log('Making request to /api/investor/approved-projects');
// // // // //     return api.get('/investor/approved-projects');
// // // // //   }
// // // // // };

// // // // // // Creator API methods
// // // // // export const creatorAPI = {
// // // // //   getDashboard: () => {
// // // // //     console.log('Making request to /api/creator/dashboard');
// // // // //     return api.get('/creator/dashboard');
// // // // //   },
// // // // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // // // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // // // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // // // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // // // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // // // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
// // // // //   // Wallet methods
// // // // //   getWalletBalance: () => {
// // // // //     console.log('Making request to /api/creator/wallet/balance');
// // // // //     return api.get('/creator/wallet/balance');
// // // // //   },
// // // // //   getTransactions: () => {
// // // // //     console.log('Making request to /api/creator/transactions');
// // // // //     return api.get('/creator/transactions');
// // // // //   }
// // // // // };

// // // // // // Admin API methods
// // // // // export const adminAPI = {
// // // // //   getDashboard: () => {
// // // // //     console.log('Making request to /api/admin/dashboard');
// // // // //     return api.get('/admin/dashboard');
// // // // //   },
// // // // //   getProjects: (params = {}) => {
// // // // //     console.log('Making request to /api/admin/projects with params:', params);
// // // // //     return api.get('/admin/projects', { params });
// // // // //   },
// // // // //   getApprovedProjects: () => {
// // // // //     console.log('Making request to /api/admin/projects/approved');
// // // // //     return api.get('/admin/projects/approved');
// // // // //   },
// // // // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // // // //     console.log(`Updating project ${projectId} status to ${status}`);
// // // // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // // // //   },
// // // // //   activateProject: (projectId) => {
// // // // //     console.log(`Activating project ${projectId}`);
// // // // //     return api.post(`/admin/projects/${projectId}/activate`);
// // // // //   },
// // // // //   getUsers: (params = {}) => {
// // // // //     console.log('Making request to /api/admin/users with params:', params);
// // // // //     return api.get('/admin/users', { params });
// // // // //   },
// // // // //   getUserById: (id) => {
// // // // //     console.log('Making request to /api/admin/users/', id);
// // // // //     return api.get(`/admin/users/${id}`);
// // // // //   },
// // // // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // // // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // // // //   fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
// // // // //   getTestProjects: () => {
// // // // //     console.log('Making request to /api/admin/test-projects');
// // // // //     return api.get('/admin/test-projects');
// // // // //   },
// // // // //   getNotifications: () => {
// // // // //     console.log('Making request to /api/admin/notifications');
// // // // //     return api.get('/admin/notifications');
// // // // //   },
// // // // //   markNotificationAsRead: (id) => {
// // // // //     console.log(`Marking notification ${id} as read`);
// // // // //     return api.put(`/admin/notifications/${id}/read`);
// // // // //   },
// // // // //   markAllNotificationsAsRead: () => {
// // // // //     console.log('Marking all notifications as read');
// // // // //     return api.put(`/admin/notifications/read-all`);
// // // // //   },
// // // // //   // Milestone management
// // // // //   getMilestones: (params = {}) => {
// // // // //     console.log('Making request to /api/admin/milestones with params:', params);
// // // // //     return api.get('/admin/milestones', { params });
// // // // //   },
// // // // //   approveMilestone: (milestoneId) => {
// // // // //     console.log(`Approving milestone ${milestoneId}`);
// // // // //     return api.post(`/admin/milestones/${milestoneId}/release`);
// // // // //   },
// // // // //   rejectMilestone: (milestoneId, feedback, rejectionReason) => {
// // // // //     console.log(`Rejecting milestone ${milestoneId}`);
// // // // //     return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
// // // // //   },
// // // // //   // Transaction management
// // // // //   getTransactions: (params = {}) => {
// // // // //     console.log('Making request to /api/admin/transactions with params:', params);
// // // // //     return api.get('/admin/transactions', { params });
// // // // //   },
// // // // //   // Wallet management
// // // // //   getWallets: (params = {}) => {
// // // // //     console.log('Making request to /api/admin/wallets with params:', params);
// // // // //     return api.get('/admin/wallets', { params });
// // // // //   }
// // // // // };

// // // // // // Projects API methods
// // // // // export const projectAPI = {
// // // // //   getAll: (params) => {
// // // // //     console.log('Making request to /api/projects with params:', params);
// // // // //     return api.get('/projects', { params });
// // // // //   },
// // // // //   getById: (id) => {
// // // // //     console.log('Making request to /api/projects/', id);
// // // // //     return api.get(`/projects/${id}`);
// // // // //   },
// // // // //   create: (projectData) => api.post('/projects', projectData),
// // // // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // // // //   delete: (id) => {
// // // // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // // // //     return api.delete(`/projects/${id}`);
// // // // //   },
// // // // //   getFeatured: () => api.get('/projects/featured'),
// // // // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
// // // // //   getApprovedProjects: () => {
// // // // //     console.log('Making request to /api/projects?status=approved');
// // // // //     return api.get('/projects', { params: { status: 'approved' } });
// // // // //   }
// // // // // };

// // // // // // Milestone API methods
// // // // // export const milestoneAPI = {
// // // // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // // // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // // // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // // // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // // // };

// // // // // // Fee API methods
// // // // // export const feeAPI = {
// // // // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // // // //   getHistory: (params) => api.get('/fees/history', { params }),
// // // // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // // // };

// // // // // export default api;






// // // // src/services/api.js
// // // import axios from 'axios';

// // // const api = axios.create({
// // //   baseURL: '/api',
// // //   headers: {
// // //     'Content-Type': 'application/json'
// // //   }
// // // });

// // // // Add token to requests
// // // api.interceptors.request.use(config => {
// // //   const token = localStorage.getItem('token');
// // //   if (token) {
// // //     config.headers.Authorization = `Bearer ${token}`;
// // //     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
// // //   }
// // //   return config;
// // // });

// // // // Enhanced error handling with detailed logging
// // // api.interceptors.response.use(
// // //   response => {
// // //     // DEBUG: Log successful responses
// // //     console.log('API Success Response:', {
// // //       url: response.config.url,
// // //       method: response.config.method,
// // //       status: response.status,
// // //       data: response.data
// // //     });
// // //     return response;
// // //   },
// // //   error => {
// // //     console.error('API Error:', {
// // //       url: error.config?.url,
// // //       method: error.config?.method,
// // //       status: error.response?.status,
// // //       data: error.response?.data,
// // //       message: error.message,
// // //       stack: error.stack
// // //     });
    
// // //     if (error.code === 'ERR_NETWORK') {
// // //       error.message = 'Network error. Please check if the server is running.';
// // //     } else if (error.response) {
// // //       error.message = error.response?.data?.message || 'Server error occurred.';
// // //     } else if (error.request) {
// // //       error.message = 'No response from server. Please try again later.';
// // //     }
    
// // //     return Promise.reject(error);
// // //   }
// // // );

// // // // Auth API methods
// // // export const authAPI = {
// // //   login: (credentials) => {
// // //     console.log('Making login request with:', credentials);
// // //     return api.post('/auth/login', credentials);
// // //   },
// // //   register: (userData) => api.post('/auth/register', userData),
// // //   getProfile: () => api.get('/auth/profile'),
// // //   updateProfile: (userData) => api.put('/auth/profile', userData),
// // //   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// // // };

// // // // Investor API methods
// // // export const investorAPI = {
// // //   getDashboard: () => {
// // //     console.log('Making request to /api/investor/dashboard');
// // //     return api.get('/investor/dashboard');
// // //   },
// // //   getInvestments: () => api.get('/investor/investments'),
// // //   invest: (investmentData) => {
// // //     console.log('Making investment request with:', investmentData);
// // //     return api.post('/investor/invest', investmentData);
// // //   },
// // //   getAnalytics: () => api.get('/investor/analytics'),
// // //   // Wallet methods
// // //   getWalletBalance: () => {
// // //     console.log('Making request to /api/investor/wallet/balance');
// // //     return api.get('/investor/wallet/balance');
// // //   },
// // //   fundWallet: (amount) => {
// // //     console.log('Making request to /api/investor/wallet/fund with amount:', amount);
// // //     return api.post('/investor/wallet/fund', { amount });
// // //   },
// // //   // Get transactions
// // //   getTransactions: () => {
// // //     console.log('Making request to /api/investor/transactions');
// // //     return api.get('/investor/transactions');
// // //   },
// // //   // Get approved projects
// // //   getApprovedProjects: () => {
// // //     console.log('Making request to /api/investor/approved-projects');
// // //     return api.get('/investor/approved-projects');
// // //   }
// // // };

// // // // Creator API methods
// // // export const creatorAPI = {
// // //   getDashboard: () => {
// // //     console.log('Making request to /api/creator/dashboard');
// // //     return api.get('/creator/dashboard');
// // //   },
// // //   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
// // //   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
// // //   createProject: (projectData) => api.post('/creator/projects', projectData),
// // //   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
// // //   calculateProfitDistribution: (projectId, totalProfit) => 
// // //     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
// // //   // Wallet methods
// // //   getWalletBalance: () => {
// // //     console.log('Making request to /api/creator/wallet/balance');
// // //     return api.get('/creator/wallet/balance');
// // //   },
// // //   getTransactions: () => {
// // //     console.log('Making request to /api/creator/transactions');
// // //     return api.get('/creator/transactions');
// // //   }
// // // };

// // // // Admin API methods
// // // export const adminAPI = {
// // //   getDashboard: () => {
// // //     console.log('Making request to /api/admin/dashboard');
// // //     return api.get('/admin/dashboard');
// // //   },
// // //   getProjects: (params = {}) => {
// // //     console.log('Making request to /api/admin/projects with params:', params);
// // //     return api.get('/admin/projects', { params });
// // //   },
// // //   getApprovedProjects: () => {
// // //     console.log('Making request to /api/admin/projects/approved');
// // //     return api.get('/admin/projects/approved');
// // //   },
// // //   updateProjectStatus: (projectId, status, adminNotes = '') => {
// // //     console.log(`Updating project ${projectId} status to ${status}`);
// // //     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
// // //   },
// // //   activateProject: (projectId) => {
// // //     console.log(`Activating project ${projectId}`);
// // //     return api.post(`/admin/projects/${projectId}/activate`);
// // //   },
// // //   getUsers: (params = {}) => {
// // //     console.log('Making request to /api/admin/users with params:', params);
// // //     return api.get('/admin/users', { params });
// // //   },
// // //   getUserById: (id) => {
// // //     console.log('Making request to /api/admin/users/', id);
// // //     return api.get(`/admin/users/${id}`);
// // //   },
// // //   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
// // //   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
// // //   fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
// // //   getTestProjects: () => {
// // //     console.log('Making request to /api/admin/test-projects');
// // //     return api.get('/admin/test-projects');
// // //   },
// // //   getNotifications: () => {
// // //     console.log('Making request to /api/admin/notifications');
// // //     return api.get('/admin/notifications');
// // //   },
// // //   markNotificationAsRead: (id) => {
// // //     console.log(`Marking notification ${id} as read`);
// // //     return api.put(`/admin/notifications/${id}/read`);
// // //   },
// // //   markAllNotificationsAsRead: () => {
// // //     console.log('Marking all notifications as read');
// // //     return api.put(`/admin/notifications/read-all`);
// // //   },
// // //   // Milestone management
// // //   getMilestones: (params = {}) => {
// // //     console.log('Making request to /api/admin/milestones with params:', params);
// // //     return api.get('/admin/milestones', { params });
// // //   },
// // //   approveMilestone: (milestoneId) => {
// // //     console.log(`Approving milestone ${milestoneId}`);
// // //     return api.post(`/admin/milestones/${milestoneId}/release`);
// // //   },
// // //   rejectMilestone: (milestoneId, feedback, rejectionReason) => {
// // //     console.log(`Rejecting milestone ${milestoneId}`);
// // //     return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
// // //   },
// // //   // Transaction management
// // //   getTransactions: (params = {}) => {
// // //     console.log('Making request to /api/admin/transactions with params:', params);
// // //     return api.get('/admin/transactions', { params });
// // //   },
// // //   // Wallet management
// // //   getWallets: (params = {}) => {
// // //     console.log('Making request to /api/admin/wallets with params:', params);
// // //     return api.get('/admin/wallets', { params });
// // //   }
// // // };

// // // // Projects API methods
// // // export const projectAPI = {
// // //   getAll: (params) => {
// // //     console.log('Making request to /api/projects with params:', params);
// // //     return api.get('/projects', { params });
// // //   },
// // //   getById: (id) => {
// // //     console.log('Making request to /api/projects/', id);
// // //     return api.get(`/projects/${id}`);
// // //   },
// // //   create: (projectData) => api.post('/projects', projectData),
// // //   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
// // //   delete: (id) => {
// // //     console.log('Making DELETE request to:', `/projects/${id}`);
// // //     return api.delete(`/projects/${id}`);
// // //   },
// // //   getFeatured: () => api.get('/projects/featured'),
// // //   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
// // //   getApprovedProjects: () => {
// // //     console.log('Making request to /api/projects?status=approved');
// // //     return api.get('/projects', { params: { status: 'approved' } });
// // //   }
// // // };

// // // // Milestone API methods
// // // export const milestoneAPI = {
// // //   requestRelease: (requestData) => api.post('/milestones/request', requestData),
// // //   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
// // //   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
// // //   getRequests: (params) => api.get('/milestones/requests', { params })
// // // };

// // // // Fee API methods
// // // export const feeAPI = {
// // //   calculate: (params) => api.get('/fees/calculate', { params }),
// // //   getHistory: (params) => api.get('/fees/history', { params }),
// // //   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// // // };

// // // export default api;



























// import axios from 'axios';

// const api = axios.create({
//   baseURL: '/api',
//   headers: {
//     'Content-Type': 'application/json'
//   }
// });

// // Add token to requests
// api.interceptors.request.use(config => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//     console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
//   }
//   return config;
// });

// // Enhanced error handling with detailed logging
// api.interceptors.response.use(
//   response => {
//     // DEBUG: Log successful responses
//     console.log('API Success Response:', {
//       url: response.config.url,
//       method: response.config.method,
//       status: response.status,
//       data: response.data
//     });
//     return response;
//   },
//   error => {
//     console.error('API Error:', {
//       url: error.config?.url,
//       method: error.config?.method,
//       status: error.response?.status,
//       data: error.response?.data,
//       message: error.message,
//       stack: error.stack
//     });
    
//     if (error.code === 'ERR_NETWORK') {
//       error.message = 'Network error. Please check if the server is running.';
//     } else if (error.response) {
//       error.message = error.response?.data?.message || 'Server error occurred.';
//     } else if (error.request) {
//       error.message = 'No response from server. Please try again later.';
//     }
    
//     return Promise.reject(error);
//   }
// );

// // Auth API methods
// export const authAPI = {
//   login: (credentials) => {
//     console.log('Making login request with:', credentials);
//     return api.post('/auth/login', credentials);
//   },
//   register: (userData) => api.post('/auth/register', userData),
//   getProfile: () => api.get('/auth/profile'),
//   updateProfile: (userData) => api.put('/auth/profile', userData),
//   changePassword: (passwordData) => api.put('/auth/password', passwordData)
// };

// // Investor API methods
// export const investorAPI = {
//   getDashboard: () => {
//     console.log('Making request to /api/investor/dashboard');
//     return api.get('/investor/dashboard');
//   },
//   getInvestments: () => api.get('/investor/investments'),
//   invest: (investmentData) => {
//     console.log('Making investment request with:', investmentData);
//     return api.post('/investor/invest', investmentData);
//   },
//   getAnalytics: () => api.get('/investor/analytics'),
//   // Wallet methods
//   getWalletBalance: () => {
//     console.log('Making request to /api/investor/wallet/balance');
//     return api.get('/investor/wallet/balance');
//   },
//   fundWallet: (amount) => {
//     console.log('Making request to /api/investor/wallet/fund with amount:', amount);
//     return api.post('/investor/wallet/fund', { amount });
//   },
//   // Get transactions
//   getTransactions: () => {
//     console.log('Making request to /api/investor/transactions');
//     return api.get('/investor/transactions');
//   },
//   // Get approved projects
//   getApprovedProjects: () => {
//     console.log('Making request to /api/investor/approved-projects');
//     return api.get('/investor/approved-projects');
//   }
// };

// // Creator API methods
// export const creatorAPI = {
//   getDashboard: () => {
//     console.log('Making request to /api/creator/dashboard');
//     return api.get('/creator/dashboard');
//   },
//   getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
//   getMilestoneRequests: () => api.get('/creator/milestones/requests'),
//   createProject: (projectData) => api.post('/creator/projects', projectData),
//   requestMilestoneRelease: (requestData) => api.post('/creator/milestones/request', requestData),
//   calculateProfitDistribution: (projectId, totalProfit) => 
//     api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
//   // Wallet methods
//   getWalletBalance: () => {
//     console.log('Making request to /api/creator/wallet/balance');
//     return api.get('/creator/wallet/balance');
//   },
//   getTransactions: () => {
//     console.log('Making request to /api/creator/transactions');
//     return api.get('/creator/transactions');
//   }
// };

// // Admin API methods
// export const adminAPI = {
//   getDashboard: () => {
//     console.log('Making request to /api/admin/dashboard');
//     return api.get('/admin/dashboard');
//   },
//   getProjects: (params = {}) => {
//     console.log('Making request to /api/admin/projects with params:', params);
//     return api.get('/admin/projects', { params });
//   },
//   getApprovedProjects: () => {
//     console.log('Making request to /api/admin/projects/approved');
//     return api.get('/admin/projects/approved');
//   },
//   updateProjectStatus: (projectId, status, adminNotes = '') => {
//     console.log(`Updating project ${projectId} status to ${status}`);
//     return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
//   },
//   activateProject: (projectId) => {
//     console.log(`Activating project ${projectId}`);
//     return api.post(`/admin/projects/${projectId}/activate`);
//   },
//   getUsers: (params = {}) => {
//     console.log('Making request to /api/admin/users with params:', params);
//     return api.get('/admin/users', { params });
//   },
//   getUserById: (id) => {
//     console.log('Making request to /api/admin/users/', id);
//     return api.get(`/admin/users/${id}`);
//   },
//   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
//   updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
//   fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
//   getTestProjects: () => {
//     console.log('Making request to /api/admin/test-projects');
//     return api.get('/admin/test-projects');
//   },
//   getNotifications: () => {
//     console.log('Making request to /api/admin/notifications');
//     return api.get('/admin/notifications');
//   },
//   markNotificationAsRead: (id) => {
//     console.log(`Marking notification ${id} as read`);
//     return api.put(`/admin/notifications/${id}/read`);
//   },
//   markAllNotificationsAsRead: () => {
//     console.log('Marking all notifications as read');
//     return api.put('/admin/notifications/read-all');
//   },
//   // Milestone management
//   getMilestones: (params = {}) => {
//     console.log('Making request to /api/admin/milestones with params:', params);
//     return api.get('/admin/milestones', { params });
//   },
//   approveMilestone: (milestoneId) => {
//     console.log(`Approving milestone ${milestoneId}`);
//     return api.post(`/admin/milestones/${milestoneId}/release`);
//   },
//   rejectMilestone: (milestoneId, feedback, rejectionReason) => {
//     console.log(`Rejecting milestone ${milestoneId}`);
//     return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
//   },
//   // Transaction management
//   getTransactions: (params = {}) => {
//     console.log('Making request to /api/admin/transactions with params:', params);
//     return api.get('/admin/transactions', { params });
//   },
//   // Wallet management
//   getWallets: (params = {}) => {
//     console.log('Making request to /api/admin/wallets with params:', params);
//     return api.get('/admin/wallets', { params });
//   },
//   // Payment management
//   getPendingInvestments: () => {
//     console.log('Making request to /api/admin/investments/pending');
//     return api.get('/admin/investments/pending');
//   },
//   processPayment: (data) => {
//     console.log('Making request to /api/admin/payments/process with data:', data);
//     return api.post('/admin/payments/process', data);
//   },
//   getPayments: (params) => {
//     console.log('Making request to /api/admin/payments with params:', params);
//     return api.get('/admin/payments', { params });
//   }
// };

// // Projects API methods
// export const projectAPI = {
//   getAll: (params) => {
//     console.log('Making request to /api/projects with params:', params);
//     return api.get('/projects', { params });
//   },
//   getById: (id) => {
//     console.log('Making request to /api/projects/', id);
//     return api.get(`/projects/${id}`);
//   },
//   create: (projectData) => api.post('/projects', projectData),
//   update: (id, projectData) => api.put(`/projects/${id}`, projectData),
//   delete: (id) => {
//     console.log('Making DELETE request to:', `/projects/${id}`);
//     return api.delete(`/projects/${id}`);
//   },
//   getFeatured: () => api.get('/projects/featured'),
//   getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
//   getApprovedProjects: () => {
//     console.log('Making request to /api/projects?status=approved');
//     return api.get('/projects', { params: { status: 'approved' } });
//   }
// };

// // Milestone API methods
// export const milestoneAPI = {
//   requestRelease: (requestData) => api.post('/milestones/request', requestData),
//   approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
//   rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
//   getRequests: (params) => api.get('/milestones/requests', { params })
// };

// // Fee API methods
// export const feeAPI = {
//   calculate: (params) => api.get('/fees/calculate', { params }),
//   getHistory: (params) => api.get('/fees/history', { params }),
//   getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
// };

// export default api;



import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('Adding Authorization header with token:', token.substring(0, 20) + '...');
  }
  return config;
});

// Enhanced error handling with detailed logging
api.interceptors.response.use(
  response => {
    // DEBUG: Log successful responses
    console.log('API Success Response:', {
      url: response.config.url,
      method: response.config.method,
      status: response.status,
      data: response.data
    });
    return response;
  },
  error => {
    console.error('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      stack: error.stack
    });
    
    if (error.code === 'ERR_NETWORK') {
      error.message = 'Network error. Please check if the server is running.';
    } else if (error.response) {
      error.message = error.response?.data?.message || 'Server error occurred.';
    } else if (error.request) {
      error.message = 'No response from server. Please try again later.';
    }
    
    return Promise.reject(error);
  }
);

// Auth API methods
export const authAPI = {
  login: (credentials) => {
    console.log('Making login request with:', credentials);
    return api.post('/auth/login', credentials);
  },
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
  changePassword: (passwordData) => api.put('/auth/password', passwordData)
};

// Investor API methods
export const investorAPI = {
  getDashboard: () => {
    console.log('Making request to /api/investor/dashboard');
    return api.get('/investor/dashboard');
  },
  getInvestments: () => api.get('/investor/investments'),
  invest: (investmentData) => {
    console.log('Making investment request with:', investmentData);
    return api.post('/investor/invest', investmentData);
  },
  getAnalytics: () => api.get('/investor/analytics'),
  // Wallet methods
  getWalletBalance: () => {
    console.log('Making request to /api/investor/wallet/balance');
    return api.get('/investor/wallet/balance');
  },
  fundWallet: (amount) => {
    console.log('Making request to /api/investor/wallet/fund with amount:', amount);
    return api.post('/investor/wallet/fund', { amount });
  },
  // Get transactions
  getTransactions: () => {
    console.log('Making request to /api/investor/transactions');
    return api.get('/investor/transactions');
  },
  // Get approved projects
  getApprovedProjects: () => {
    console.log('Making request to /api/investor/approved-projects');
    return api.get('/investor/approved-projects');
  }
};

// Creator API methods
export const creatorAPI = {
  getDashboard: () => {
    console.log('Making request to /api/creator/dashboard');
    return api.get('/creator/dashboard');
  },
  getProjects: (status) => api.get(`/creator/projects${status ? `?status=${status}` : ''}`),
  getMilestoneRequests: () => api.get('/creator/milestones/requests'),
  createProject: (projectData) => api.post('/creator/projects', projectData),
  requestMilestone: (requestData) => api.post('/creator/milestones/request', requestData),
  calculateProfitDistribution: (projectId, totalProfit) => 
    api.get(`/creator/profit/calculate/${projectId}?totalProfit=${totalProfit}`),
  // Wallet methods
  getWalletBalance: () => {
    console.log('Making request to /api/creator/wallet/balance');
    return api.get('/creator/wallet/balance');
  },
  getTransactions: () => {
    console.log('Making request to /api/creator/transactions');
    return api.get('/creator/transactions');
  }
};

// Admin API methods
export const adminAPI = {
  getDashboard: () => {
    console.log('Making request to /api/admin/dashboard');
    return api.get('/admin/dashboard');
  },
  getProjects: (params = {}) => {
    console.log('Making request to /api/admin/projects with params:', params);
    return api.get('/admin/projects', { params });
  },
  getApprovedProjects: () => {
    console.log('Making request to /api/admin/projects/approved');
    return api.get('/admin/projects/approved');
  },
  updateProjectStatus: (projectId, status, adminNotes = '') => {
    console.log(`Updating project ${projectId} status to ${status}`);
    return api.put(`/admin/projects/${projectId}/status`, { status, adminNotes });
  },
  activateProject: (projectId) => {
    console.log(`Activating project ${projectId}`);
    return api.post(`/admin/projects/${projectId}/activate`);
  },
  getUsers: (params = {}) => {
    console.log('Making request to /api/admin/users with params:', params);
    return api.get('/admin/users', { params });
  },
  getUserById: (id) => {
    console.log('Making request to /api/admin/users/', id);
    return api.get(`/admin/users/${id}`);
  },
  updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
  updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
  fundUserWallet: (userId, amount) => api.post(`/admin/users/${userId}/fund-wallet`, { amount }),
  getTestProjects: () => {
    console.log('Making request to /api/admin/test-projects');
    return api.get('/admin/test-projects');
  },
  getNotifications: () => {
    console.log('Making request to /api/admin/notifications');
    return api.get('/admin/notifications');
  },
  markNotificationAsRead: (id) => {
    console.log(`Marking notification ${id} as read`);
    return api.put(`/admin/notifications/${id}/read`);
  },
  markAllNotificationsAsRead: () => {
    console.log('Marking all notifications as read');
    return api.put('/admin/notifications/read-all');
  },
  // Milestone management
  getMilestones: (params = {}) => {
    console.log('Making request to /api/admin/milestones with params:', params);
    return api.get('/admin/milestones', { params });
  },
  approveMilestone: (milestoneId) => {
    console.log(`Approving milestone ${milestoneId}`);
    return api.post(`/admin/milestones/${milestoneId}/release`);
  },
  rejectMilestone: (milestoneId, feedback, rejectionReason) => {
    console.log(`Rejecting milestone ${milestoneId}`);
    return api.put(`/admin/milestones/${milestoneId}/reject`, { feedback, rejectionReason });
  },
  // Transaction management
  getTransactions: (params = {}) => {
    console.log('Making request to /api/admin/transactions with params:', params);
    return api.get('/admin/transactions', { params });
  },
  // Wallet management
  getWallets: (params = {}) => {
    console.log('Making request to /api/admin/wallets with params:', params);
    return api.get('/admin/wallets', { params });
  },
  // Payment management
  getPendingInvestments: () => {
    console.log('Making request to /api/admin/investments/pending');
    return api.get('/admin/investments/pending');
  },
  processPayment: (data) => {
    console.log('Making request to /api/admin/payments/process with data:', data);
    return api.post('/admin/payments/process', data);
  },
  getPayments: (params) => {
    console.log('Making request to /api/admin/payments with params:', params);
    return api.get('/admin/payments', { params });
  },
  getInvestments: (params) => {
    return axios.get('/api/admin/investments', { params });
  },

  // ... inside adminAPI object ...

  // --- NEW METHOD ADDED FOR MARKET SALES ---
  // Yeh function backend ke new endpoint ko call karega
  distributeMarketSales: (projectId, data) => {
    console.log(`Distributing market sales for project ${projectId}:`, data);
    // data format: { totalSalesAmount: number, proofLink: string }
    return api.post(`/admin/projects/${projectId}/distribute-market-sales`, data);
  },
  // --- NEW METHOD ADDED FOR PROFIT DISTRIBUTION ---
  // Yeh function backend ke new endpoint ko call karega
  distributeProjectProfits: (projectId, data) => {
    console.log(`Distributing profits for project ${projectId}:`, data);
    // data format: { totalRevenue: number }
    return api.post(`/admin/projects/${projectId}/distribute-profits`, data);
  }
  // ... inside adminAPI object ...

  
 
};

// Projects API methods
export const projectAPI = {
  getAll: (params) => {
    console.log('Making request to /api/projects with params:', params);
    return api.get('/projects', { params });
  },
  getById: (id) => {
    console.log('Making request to /api/projects/', id);
    return api.get(`/projects/${id}`);
  },
  create: (projectData) => api.post('/projects', projectData),
  update: (id, projectData) => api.put(`/projects/${id}`, projectData),
  delete: (id) => {
    console.log('Making DELETE request to:', `/projects/${id}`);
    return api.delete(`/projects/${id}`);
  },
  getFeatured: () => api.get('/projects/featured'),
  getByCategory: (category, params) => api.get(`/projects/category/${category}`, { params }),
  getApprovedProjects: () => {
    console.log('Making request to /api/projects?status=approved');
    return api.get('/projects', { params: { status: 'approved' } });
  }
};

// Milestone API methods
export const milestoneAPI = {
  requestRelease: (requestData) => api.post('/milestones/request', requestData),
  approveRequest: (requestId) => api.post(`/milestones/approve/${requestId}`),
  rejectRequest: (requestId, reason) => api.post(`/milestones/reject/${requestId}`, { reason }),
  getRequests: (params) => api.get('/milestones/requests', { params })
};

// Fee API methods
export const feeAPI = {
  calculate: (params) => api.get('/fees/calculate', { params }),
  getHistory: (params) => api.get('/fees/history', { params }),
  getProjectFees: (projectId) => api.get(`/fees/project-fees/${projectId}`)
};

export default api;