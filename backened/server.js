



// // // // // const express = require('express');
// // // // // const mongoose = require('mongoose');
// // // // // const cors = require('cors');
// // // // // const dotenv = require('dotenv');
// // // // // const path = require('path');
// // // // // const http = require('http');

// // // // // // Load environment variables
// // // // // dotenv.config();

// // // // // // Route imports
// // // // // const authRoutes = require('./routes/auth');
// // // // // const projectRoutes = require('./routes/projects');
// // // // // const adminRoutes = require('./routes/Admin');
// // // // // const creatorRoutes = require('./routes/creator');
// // // // // const investorRoutes = require('./routes/investor');
// // // // // const milestoneRoutes = require('./routes/milestones');
// // // // // const feeRoutes = require('./routes/fees');

// // // // // // Create Express app
// // // // // const app = express();

// // // // // // Middleware
// // // // // app.use(cors({
// // // // //   origin: process.env.FRONTEND_URL || 'http://localhost:5173',
// // // // //   credentials: true
// // // // // }));
// // // // // app.use(express.json({ limit: '10mb' }));
// // // // // app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// // // // // // Request logging middleware
// // // // // app.use((req, res, next) => {
// // // // //   console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - ${req.ip}`);
// // // // //   next();
// // // // // });

// // // // // // Database connection
// // // // // mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/projectfundshub', {
// // // // //   // useNewUrlParser: true,
// // // // //   // useUnifiedTopology: true,
// // // // //   serverSelectionTimeoutMS: 5000,
// // // // //   socketTimeoutMS: 45000,
// // // // // })
// // // // // .then(() => {
// // // // //   console.log('✅ MongoDB connected successfully');
// // // // //   console.log(`📊 Database: ${mongoose.connection.host}/${mongoose.connection.name}`);
// // // // // })
// // // // // .catch((error) => {
// // // // //   console.error('❌ MongoDB connection error:', error);
// // // // //   process.exit(1);
// // // // // });

// // // // // // Database connection event handlers
// // // // // mongoose.connection.on('disconnected', () => {
// // // // //   console.warn('⚠️  MongoDB disconnected');
// // // // // });

// // // // // mongoose.connection.on('reconnected', () => {
// // // // //   console.log('✅ MongoDB reconnected');
// // // // // });

// // // // // mongoose.connection.on('error', (error) => {
// // // // //   console.error('❌ MongoDB connection error:', error);
// // // // // });

// // // // // // Health check endpoint
// // // // // app.get('/health', (req, res) => {
// // // // //   const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
// // // // //   res.status(200).json({
// // // // //     success: true,
// // // // //     message: 'ProjectFundsHub API is running',
// // // // //     timestamp: new Date().toISOString(),
// // // // //     environment: process.env.NODE_ENV || 'development',
// // // // //     database: dbStatus,
// // // // //     uptime: process.uptime(),
// // // // //     memory: process.memoryUsage(),
// // // // //     version: '1.0.0'
// // // // //   });
// // // // // });

// // // // // // API Routes
// // // // // app.use('/api/auth', authRoutes);
// // // // // app.use('/api/projects', projectRoutes);
// // // // // app.use('/api/admin', adminRoutes);
// // // // // app.use('/api/creator', creatorRoutes);
// // // // // app.use('/api/investor', investorRoutes);
// // // // // app.use('/api/milestones', milestoneRoutes);
// // // // // app.use('/api/fees', feeRoutes);

// // // // // // Root endpoint
// // // // // app.get('/', (req, res) => {
// // // // //   res.json({
// // // // //     success: true,
// // // // //     message: 'Welcome to ProjectFundsHub API',
// // // // //     version: '1.0.0',
// // // // //     timestamp: new Date().toISOString(),
// // // // //     environment: process.env.NODE_ENV || 'development',
// // // // //     endpoints: {
// // // // //       auth: '/api/auth',
// // // // //       projects: '/api/projects',
// // // // //       admin: '/api/admin',
// // // // //       creator: '/api/creator',
// // // // //       investor: '/api/investor',
// // // // //       milestones: '/api/milestones',
// // // // //       fees: '/api/fees',
// // // // //       health: '/health'
// // // // //     },
// // // // //     documentation: 'https://api.projectfundshub.com/docs',
// // // // //     repository: 'https://github.com/projectfundshub/backend'
// // // // //   });
// // // // // });

// // // // // // API documentation endpoint
// // // // // app.get('/api/docs', (req, res) => {
// // // // //   res.json({
// // // // //     success: true,
// // // // //     message: 'ProjectFundsHub API Documentation',
// // // // //     version: '1.0.0',
// // // // //     authentication: {
// // // // //       type: 'JWT Bearer Token',
// // // // //       header: 'Authorization: Bearer <token>'
// // // // //     },
// // // // //     endpoints: {
// // // // //       auth: {
// // // // //         register: 'POST /api/auth/register',
// // // // //         login: 'POST /api/auth/login',
// // // // //         profile: 'GET /api/auth/profile',
// // // // //         updateProfile: 'PUT /api/auth/profile',
// // // // //         changePassword: 'PUT /api/auth/password',
// // // // //         logout: 'POST /api/auth/logout'
// // // // //       },
// // // // //       projects: {
// // // // //         getAll: 'GET /api/projects',
// // // // //         getById: 'GET /api/projects/:id',
// // // // //         create: 'POST /api/projects',
// // // // //         update: 'PUT /api/projects/:id',
// // // // //         delete: 'DELETE /api/projects/:id'
// // // // //       },
// // // // //       admin: {
// // // // //         dashboard: 'GET /api/admin/dashboard',
// // // // //         users: 'GET /api/admin/users',
// // // // //         projects: 'GET /api/admin/projects',
// // // // //         analytics: 'GET /api/admin/analytics'
// // // // //       },
// // // // //       creator: {
// // // // //         dashboard: 'GET /api/creator/dashboard',
// // // // //         myProjects: 'GET /api/creator/projects',
// // // // //         createProject: 'POST /api/creator/projects',
// // // // //         updateProject: 'PUT /api/creator/projects/:id'
// // // // //       },
// // // // //       investor: {
// // // // //         dashboard: 'GET /api/investor/dashboard',
// // // // //         invest: 'POST /api/investor/invest',
// // // // //         investments: 'GET /api/investor/investments',
// // // // //         analytics: 'GET /api/investor/analytics'
// // // // //       },
// // // // //       milestones: {
// // // // //         request: 'POST /api/milestones/request',
// // // // //         approve: 'POST /api/milestones/approve/:requestId',
// // // // //         reject: 'POST /api/milestones/reject/:requestId'
// // // // //       },
// // // // //       fees: {
// // // // //         calculate: 'GET /api/fees/calculate',
// // // // //         history: 'GET /api/fees/history',
// // // // //         projectFees: 'GET /api/fees/project-fees/:projectId'
// // // // //       }
// // // // //     }
// // // // //   });
// // // // // });

// // // // // // 404 handler
// // // // // app.use('*', (req, res) => {
// // // // //   res.status(404).json({
// // // // //     success: false,
// // // // //     message: 'Route not found',
// // // // //     path: req.originalUrl,
// // // // //     method: req.method,
// // // // //     suggestions: [
// // // // //       'Check the URL for typos',
// // // // //       'Verify the HTTP method',
// // // // //       'Visit /api/docs for available endpoints',
// // // // //       'Contact support if the issue persists'
// // // // //     ]
// // // // //   });
// // // // // });

// // // // // // Global error handler
// // // // // app.use((error, req, res, next) => {
// // // // //   console.error('🚨 Global error handler:', {
// // // // //     error: error.message,
// // // // //     stack: error.stack,
// // // // //     url: req.originalUrl,
// // // // //     method: req.method,
// // // // //     timestamp: new Date().toISOString()
// // // // //   });
  
// // // // //   // Mongoose validation error
// // // // //   if (error.name === 'ValidationError') {
// // // // //     const messages = Object.values(error.errors).map(val => val.message);
// // // // //     return res.status(400).json({
// // // // //       success: false,
// // // // //       message: 'Validation Error',
// // // // //       errors: messages,
// // // // //       field: Object.keys(error.errors)[0]
// // // // //     });
// // // // //   }
  
// // // // //   // Mongoose duplicate key error
// // // // //   if (error.name === 'MongoError' && error.code === 11000) {
// // // // //     const field = Object.keys(error.keyPattern)[0];
// // // // //     const value = error.keyValue[field];
// // // // //     return res.status(400).json({
// // // // //       success: false,
// // // // //       message: `${field} already exists`,
// // // // //       field,
// // // // //       value,
// // // // //       code: 'DUPLICATE_KEY'
// // // // //     });
// // // // //   }
  
// // // // //   // JWT errors
// // // // //   if (error.name === 'JsonWebTokenError') {
// // // // //     return res.status(401).json({
// // // // //       success: false,
// // // // //       message: 'Invalid token',
// // // // //       code: 'INVALID_TOKEN'
// // // // //     });
// // // // //   }
  
// // // // //   if (error.name === 'TokenExpiredError') {
// // // // //     return res.status(401).json({
// // // // //       success: false,
// // // // //       message: 'Token expired',
// // // // //       code: 'TOKEN_EXPIRED'
// // // // //     });
// // // // //   }
  
// // // // //   // Cast error (invalid ObjectId)
// // // // //   if (error.name === 'CastError') {
// // // // //     return res.status(400).json({
// // // // //       success: false,
// // // // //       message: 'Invalid ID format',
// // // // //       field: error.path,
// // // // //       value: error.value,
// // // // //       code: 'INVALID_ID'
// // // // //     });
// // // // //   }
  
// // // // //   // Default error
// // // // //   const statusCode = error.statusCode || 500;
// // // // //   const response = {
// // // // //     success: false,
// // // // //     message: error.message || 'Internal Server Error',
// // // // //     code: error.code || 'INTERNAL_ERROR',
// // // // //     timestamp: new Date().toISOString()
// // // // //   };
  
// // // // //   // Add stack trace in development
// // // // //   if (process.env.NODE_ENV === 'development') {
// // // // //     response.stack = error.stack;
// // // // //   }
  
// // // // //   res.status(statusCode).json(response);
// // // // // });

// // // // // // Start server
// // // // // const PORT = process.env.PORT || 5000;
// // // // // const server = app.listen(PORT, () => {
// // // // //   console.log(`🚀 Server running on port ${PORT}`);
// // // // //   console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
// // // // //   console.log(`🌐 Health check: http://localhost:${PORT}/health`);
// // // // //   console.log(`📖 API Docs: http://localhost:${PORT}/api/docs`);
// // // // //   console.log(`🏠 Base URL: http://localhost:${PORT}`);
// // // // // });

// // // // // // Graceful shutdown
// // // // // const gracefulShutdown = (signal) => {
// // // // //   console.log(`📴 Received ${signal}. Shutting down gracefully...`);
  
// // // // //   server.close(() => {
// // // // //     console.log('✅ HTTP server closed');
// // // // //     mongoose.connection.close(() => {
// // // // //       console.log('✅ MongoDB connection closed');
// // // // //       process.exit(0);
// // // // //     });
// // // // //   });
  
// // // // //   // Force shutdown after timeout
// // // // //   setTimeout(() => {
// // // // //     console.error('❌ Forced shutdown due to timeout');
// // // // //     process.exit(1);
// // // // //   }, 10000);
// // // // // };

// // // // // // Handle shutdown signals
// // // // // process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
// // // // // process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// // // // // // Handle unhandled promise rejections
// // // // // process.on('unhandledRejection', (error, promise) => {
// // // // //   console.error('❌ Unhandled Promise Rejection:', {
// // // // //     error: error.message,
// // // // //     stack: error.stack,
// // // // //     promise: promise
// // // // //   });
  
// // // // //   // Don't exit the process in production, just log the error
// // // // //   if (process.env.NODE_ENV === 'development') {
// // // // //     gracefulShutdown('unhandledRejection');
// // // // //   }
// // // // // });

// // // // // // Handle uncaught exceptions
// // // // // process.on('uncaughtException', (error) => {
// // // // //   console.error('❌ Uncaught Exception:', {
// // // // //     error: error.message,
// // // // //     stack: error.stack
// // // // //   });
  
// // // // //   // Don't exit the process in production, just log the error
// // // // //   if (process.env.NODE_ENV === 'development') {
// // // // //     gracefulShutdown('uncaughtException');
// // // // //   }
// // // // // });

// // // // // module.exports = app;

// // // const express = require('express');
// // // const mongoose = require('mongoose');
// // // const cors = require('cors');
// // // const dotenv = require('dotenv');
// // // const path = require('path');
// // // const http = require('http');
// // // // Load environment variables
// // // dotenv.config();
// // // // Route imports
// // // const authRoutes = require('./routes/auth');
// // // const projectRoutes = require('./routes/projects');
// // // const adminRoutes = require('./routes/admin'); // FIXED: Use correct filename (lowercase)
// // // const creatorRoutes = require('./routes/creator');
// // // const investorRoutes = require('./routes/investor');
// // // const milestoneRoutes = require('./routes/milestones');
// // // const feeRoutes = require('./routes/fees');
// // // // Create Express app
// // // const app = express();
// // // // Middleware
// // // app.use(cors({
// // //   origin: process.env.FRONTEND_URL || 'http://localhost:5173',
// // //   credentials: true
// // // }));
// // // app.use(express.json({ limit: '10mb' }));
// // // app.use(express.urlencoded({ extended: true, limit: '10mb' }));
// // // // Request logging middleware
// // // app.use((req, res, next) => {
// // //   console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - ${req.ip}`);
// // //   next();
// // // });
// // // // Database connection
// // // mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/projectfundshub', {
// // //   // useNewUrlParser: true,
// // //   // useUnifiedTopology: true,
// // //   serverSelectionTimeoutMS: 5000,
// // //   socketTimeoutMS: 45000,
// // // })
// // // .then(() => {
// // //   console.log('✅ MongoDB connected successfully');
// // //   console.log(`📊 Database: ${mongoose.connection.host}/${mongoose.connection.name}`);
// // // })
// // // .catch((error) => {
// // //   console.error('❌ MongoDB connection error:', error);
// // //   process.exit(1);
// // // });
// // // // Database connection event handlers
// // // mongoose.connection.on('disconnected', () => {
// // //   console.warn('⚠️  MongoDB disconnected');
// // // });
// // // mongoose.connection.on('reconnected', () => {
// // //   console.log('✅ MongoDB reconnected');
// // // });
// // // mongoose.connection.on('error', (error) => {
// // //   console.error('❌ MongoDB connection error:', error);
// // // });
// // // // Health check endpoint
// // // app.get('/health', (req, res) => {
// // //   const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
// // //   res.status(200).json({
// // //     success: true,
// // //     message: 'ProjectFundsHub API is running',
// // //     timestamp: new Date().toISOString(),
// // //     environment: process.env.NODE_ENV || 'development',
// // //     database: dbStatus,
// // //     uptime: process.uptime(),
// // //     memory: process.memoryUsage(),
// // //     version: '1.0.0'
// // //   });
// // // });
// // // // API Routes
// // // app.use('/api/auth', authRoutes);
// // // app.use('/api/projects', projectRoutes);
// // // app.use('/api/admin', adminRoutes); // FIXED: Use correct variable name
// // // app.use('/api/creator', creatorRoutes);
// // // app.use('/api/investor', investorRoutes);
// // // app.use('/api/milestones', milestoneRoutes);
// // // app.use('/api/fees', feeRoutes);
// // // // Root endpoint
// // // app.get('/', (req, res) => {
// // //   res.json({
// // //     success: true,
// // //     message: 'Welcome to ProjectFundsHub API',
// // //     version: '1.0.0',
// // //     timestamp: new Date().toISOString(),
// // //     environment: process.env.NODE_ENV || 'development',
// // //     endpoints: {
// // //       auth: '/api/auth',
// // //       projects: '/api/projects',
// // //       admin: '/api/admin',
// // //       creator: '/api/creator',
// // //       investor: '/api/investor',
// // //       milestones: '/api/milestones',
// // //       fees: '/api/fees',
// // //       health: '/health'
// // //     },
// // //     documentation: 'https://api.projectfundshub.com/docs',
// // //     repository: 'https://github.com/projectfundshub/backend'
// // //   });
// // // });
// // // // API documentation endpoint
// // // app.get('/api/docs', (req, res) => {
// // //   res.json({
// // //     success: true,
// // //     message: 'ProjectFundsHub API Documentation',
// // //     version: '1.0.0',
// // //     authentication: {
// // //       type: 'JWT Bearer Token',
// // //       header: 'Authorization: Bearer <token>'
// // //     },
// // //     endpoints: {
// // //       auth: {
// // //         register: 'POST /api/auth/register',
// // //         login: 'POST /api/auth/login',
// // //         profile: 'GET /api/auth/profile',
// // //         updateProfile: 'PUT /api/auth/profile',
// // //         changePassword: 'PUT /api/auth/password',
// // //         logout: 'POST /api/auth/logout'
// // //       },
// // //       projects: {
// // //         getAll: 'GET /api/projects',
// // //         getById: 'GET /api/projects/:id',
// // //         create: 'POST /api/projects',
// // //         update: 'PUT /api/projects/:id',
// // //         delete: 'DELETE /api/projects/:id'
// // //       },
// // //       admin: {
// // //         dashboard: 'GET /api/admin/dashboard',
// // //         users: 'GET /api/admin/users',
// // //         projects: 'GET /api/admin/projects',
// // //         analytics: 'GET /api/admin/analytics'
// // //       },
// // //       creator: {
// // //         dashboard: 'GET /api/creator/dashboard',
// // //         myProjects: 'GET /api/creator/projects',
// // //         createProject: 'POST /api/creator/projects',
// // //         updateProject: 'PUT /api/creator/projects/:id'
// // //       },
// // //       investor: {
// // //         dashboard: 'GET /api/investor/dashboard',
// // //         invest: 'POST /api/investor/invest',
// // //         investments: 'GET /api/investor/investments',
// // //         analytics: 'GET /api/investor/analytics'
// // //       },
// // //       milestones: {
// // //         request: 'POST /api/milestones/request',
// // //         approve: 'POST /api/milestones/approve/:requestId',
// // //         reject: 'POST /api/milestones/reject/:requestId'
// // //       },
// // //       fees: {
// // //         calculate: 'GET /api/fees/calculate',
// // //         history: 'GET /api/fees/history',
// // //         projectFees: 'GET /api/fees/project-fees/:projectId'
// // //       }
// // //     }
// // //   });
// // // });
// // // // 404 handler
// // // app.use('*', (req, res) => {
// // //   res.status(404).json({
// // //     success: false,
// // //     message: 'Route not found',
// // //     path: req.originalUrl,
// // //     method: req.method,
// // //     suggestions: [
// // //       'Check the URL for typos',
// // //       'Verify the HTTP method',
// // //       'Visit /api/docs for available endpoints',
// // //       'Contact support if the issue persists'
// // //     ]
// // //   });
// // // });
// // // // Global error handler
// // // app.use((error, req, res, next) => {
// // //   console.error('🚨 Global error handler:', {
// // //     error: error.message,
// // //     stack: error.stack,
// // //     url: req.originalUrl,
// // //     method: req.method,
// // //     timestamp: new Date().toISOString()
// // //   });
  
// // //   // Mongoose validation error
// // //   if (error.name === 'ValidationError') {
// // //     const messages = Object.values(error.errors).map(val => val.message);
// // //     return res.status(400).json({
// // //       success: false,
// // //       message: 'Validation Error',
// // //       errors: messages,
// // //       field: Object.keys(error.errors)[0]
// // //     });
// // //   }
  
// // //   // Mongoose duplicate key error
// // //   if (error.name === 'MongoError' && error.code === 11000) {
// // //     const field = Object.keys(error.keyPattern)[0];
// // //     const value = error.keyValue[field];
// // //     return res.status(400).json({
// // //       success: false,
// // //       message: `${field} already exists`,
// // //       field,
// // //       value,
// // //       code: 'DUPLICATE_KEY'
// // //     });
// // //   }
  
// // //   // JWT errors
// // //   if (error.name === 'JsonWebTokenError') {
// // //     return res.status(401).json({
// // //       success: false,
// // //       message: 'Invalid token',
// // //       code: 'INVALID_TOKEN'
// // //     });
// // //   }
  
// // //   if (error.name === 'TokenExpiredError') {
// // //     return res.status(401).json({
// // //       success: false,
// // //       message: 'Token expired',
// // //       code: 'TOKEN_EXPIRED'
// // //     });
// // //   }
  
// // //   // Cast error (invalid ObjectId)
// // //   if (error.name === 'CastError') {
// // //     return res.status(400).json({
// // //       success: false,
// // //       message: 'Invalid ID format',
// // //       field: error.path,
// // //       value: error.value,
// // //       code: 'INVALID_ID'
// // //     });
// // //   }
  
// // //   // Default error
// // //   const statusCode = error.statusCode || 500;
// // //   const response = {
// // //     success: false,
// // //     message: error.message || 'Internal Server Error',
// // //     code: error.code || 'INTERNAL_ERROR',
// // //     timestamp: new Date().toISOString()
// // //   };
  
// // //   // Add stack trace in development
// // //   if (process.env.NODE_ENV === 'development') {
// // //     response.stack = error.stack;
// // //   }
  
// // //   res.status(statusCode).json(response);
// // // });
// // // // Start server
// // // const PORT = process.env.PORT || 5000;
// // // const server = app.listen(PORT, () => {
// // //   console.log(`🚀 Server running on port ${PORT}`);
// // //   console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
// // //   console.log(`🌐 Health check: http://localhost:${PORT}/health`);
// // //   console.log(`📖 API Docs: http://localhost:${PORT}/api/docs`);
// // //   console.log(`🏠 Base URL: http://localhost:${PORT}`);
// // // });
// // // // Graceful shutdown
// // // const gracefulShutdown = (signal) => {
// // //   console.log(`📴 Received ${signal}. Shutting down gracefully...`);
  
// // //   server.close(() => {
// // //     console.log('✅ HTTP server closed');
// // //     mongoose.connection.close(() => {
// // //       console.log('✅ MongoDB connection closed');
// // //       process.exit(0);
// // //     });
// // //   });
  
// // //   // Force shutdown after timeout
// // //   setTimeout(() => {
// // //     console.error('❌ Forced shutdown due to timeout');
// // //     process.exit(1);
// // //   }, 10000);
// // // };
// // // // Handle shutdown signals
// // // process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
// // // process.on('SIGINT', () => gracefulShutdown('SIGINT'));
// // // // Handle unhandled promise rejections
// // // process.on('unhandledRejection', (error, promise) => {
// // //   console.error('❌ Unhandled Promise Rejection:', {
// // //     error: error.message,
// // //     stack: error.stack,
// // //     promise: promise
// // //   });
  
// // //   // Don't exit the process in production, just log the error
// // //   if (process.env.NODE_ENV === 'development') {
// // //     gracefulShutdown('unhandledRejection');
// // //   }
// // // });
// // // // Handle uncaught exceptions
// // // process.on('uncaughtException', (error) => {
// // //   console.error('❌ Uncaught Exception:', {
// // //     error: error.message,
// // //     stack: error.stack
// // //   });
  
// // //   // Don't exit the process in production, just log the error
// // //   if (process.env.NODE_ENV === 'development') {
// // //     gracefulShutdown('uncaughtException');
// // //   }
// // // });
// // // module.exports = app;



// // const express = require('express');
// // const mongoose = require('mongoose');
// // const cors = require('cors');
// // const dotenv = require('dotenv');
// // const path = require('path');
// // const http = require('http');

// // // Load environment variables
// // dotenv.config();

// // // Route imports
// // const authRoutes = require('./routes/auth');
// // const projectRoutes = require('./routes/projects');
// // const adminRoutes = require('./routes/Admin');
// // const creatorRoutes = require('./routes/creator');
// // const investorRoutes = require('./routes/investor');
// // const milestoneRoutes = require('./routes/milestones');
// // const feeRoutes = require('./routes/fees');

// // // Create Express app
// // const app = express();

// // // Middleware
// // app.use(cors({
// //   origin: process.env.FRONTEND_URL || 'http://localhost:5173',
// //   credentials: true
// // }));

// // // FIXED: Increased JSON payload limit and added proper error handling
// // app.use(express.json({ 
// //   limit: '10mb',
// //   verify: (req, res, buf, encoding) => {
// //     try {
// //       JSON.parse(buf.toString());
// //     } catch (e) {
// //       console.error('Invalid JSON received:', e);
// //       throw new Error('Invalid JSON');
// //     }
// //   }
// // }));

// // app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// // // Request logging middleware
// // app.use((req, res, next) => {
// //   console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - ${req.ip}`);
// //   next();
// // });

// // // Database connection
// // mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/projectfundshub', {
// //   serverSelectionTimeoutMS: 5000,
// //   socketTimeoutMS: 45000,
// // })
// // .then(() => {
// //   console.log('✅ MongoDB connected successfully');
// //   console.log(`📊 Database: ${mongoose.connection.host}/${mongoose.connection.name}`);
// // })
// // .catch((error) => {
// //   console.error('❌ MongoDB connection error:', error);
// //   process.exit(1);
// // });

// // // Database connection event handlers
// // mongoose.connection.on('disconnected', () => {
// //   console.warn('⚠️  MongoDB disconnected');
// // });

// // mongoose.connection.on('reconnected', () => {
// //   console.log('✅ MongoDB reconnected');
// // });

// // mongoose.connection.on('error', (error) => {
// //   console.error('❌ MongoDB connection error:', error);
// // });

// // // Health check endpoint
// // app.get('/health', (req, res) => {
// //   const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
// //   res.status(200).json({
// //     success: true,
// //     message: 'ProjectFundsHub API is running',
// //     timestamp: new Date().toISOString(),
// //     environment: process.env.NODE_ENV || 'development',
// //     database: dbStatus,
// //     uptime: process.uptime(),
// //     memory: process.memoryUsage(),
// //     version: '1.0.0'
// //   });
// // });

// // // FIXED: Added response validation middleware
// // const validateResponse = (req, res, next) => {
// //   const originalJson = res.json;
  
// //   res.json = function(data) {
// //     try {
// //       // Validate that the response is valid JSON
// //       const jsonString = JSON.stringify(data);
// //       JSON.parse(jsonString); // This will throw if invalid
      
// //       // Special handling for auth responses to ensure proper format
// //       if (req.path.includes('/auth/login') && data.success && data.data) {
// //         console.log('Auth login response validation passed');
// //       }
      
// //       // Call the original json method
// //       return originalJson.call(this, data);
// //     } catch (error) {
// //       console.error('❌ Invalid JSON response detected:', error);
// //       console.error('Response data:', data);
      
// //       return res.status(500).json({
// //         success: false,
// //         message: 'Internal server error: Invalid response format',
// //         error: process.env.NODE_ENV === 'development' ? error.message : undefined
// //       });
// //     }
// //   };
  
// //   next();
// // };

// // // Add response validation middleware
// // app.use(validateResponse);

// // // API Routes
// // app.use('/api/auth', authRoutes);
// // app.use('/api/projects', projectRoutes);
// // app.use('/api/admin', adminRoutes);
// // app.use('/api/creator', creatorRoutes);
// // app.use('/api/investor', investorRoutes);
// // app.use('/api/milestones', milestoneRoutes);
// // app.use('/api/fees', feeRoutes);

// // // Root endpoint
// // app.get('/', (req, res) => {
// //   res.json({
// //     success: true,
// //     message: 'Welcome to ProjectFundsHub API',
// //     version: '1.0.0',
// //     timestamp: new Date().toISOString(),
// //     environment: process.env.NODE_ENV || 'development',
// //     endpoints: {
// //       auth: '/api/auth',
// //       projects: '/api/projects',
// //       admin: '/api/admin',
// //       creator: '/api/creator',
// //       investor: '/api/investor',
// //       milestones: '/api/milestones',
// //       fees: '/api/fees',
// //       health: '/health'
// //     },
// //     documentation: 'https://api.projectfundshub.com/docs',
// //     repository: 'https://github.com/projectfundshub/backend'
// //   });
// // });

// // // API documentation endpoint
// // app.get('/api/docs', (req, res) => {
// //   res.json({
// //     success: true,
// //     message: 'ProjectFundsHub API Documentation',
// //     version: '1.0.0',
// //     authentication: {
// //       type: 'JWT Bearer Token',
// //       header: 'Authorization: Bearer <token>'
// //     },
// //     endpoints: {
// //       auth: {
// //         register: 'POST /api/auth/register',
// //         login: 'POST /api/auth/login',
// //         profile: 'GET /api/auth/profile',
// //         updateProfile: 'PUT /api/auth/profile',
// //         changePassword: 'PUT /api/auth/password',
// //         logout: 'POST /api/auth/logout'
// //       },
// //       projects: {
// //         getAll: 'GET /api/projects',
// //         getById: 'GET /api/projects/:id',
// //         create: 'POST /api/projects',
// //         update: 'PUT /api/projects/:id',
// //         delete: 'DELETE /api/projects/:id'
// //       },
// //       admin: {
// //         dashboard: 'GET /api/admin/dashboard',
// //         users: 'GET /api/admin/users',
// //         projects: 'GET /api/admin/projects',
// //         analytics: 'GET /api/admin/analytics'
// //       },
// //       creator: {
// //         dashboard: 'GET /api/creator/dashboard',
// //         myProjects: 'GET /api/creator/projects',
// //         createProject: 'POST /api/creator/projects',
// //         updateProject: 'PUT /api/creator/projects/:id'
// //       },
// //       investor: {
// //         dashboard: 'GET /api/investor/dashboard',
// //         invest: 'POST /api/investor/invest',
// //         investments: 'GET /api/investor/investments',
// //         analytics: 'GET /api/investor/analytics'
// //       },
// //       milestones: {
// //         request: 'POST /api/milestones/request',
// //         approve: 'POST /api/milestones/approve/:requestId',
// //         reject: 'POST /api/milestones/reject/:requestId'
// //       },
// //       fees: {
// //         calculate: 'GET /api/fees/calculate',
// //         history: 'GET /api/fees/history',
// //         projectFees: 'GET /api/fees/project-fees/:projectId'
// //       }
// //     }
// //   });
// // });

// // // 404 handler
// // app.use('*', (req, res) => {
// //   res.status(404).json({
// //     success: false,
// //     message: 'Route not found',
// //     path: req.originalUrl,
// //     method: req.method,
// //     suggestions: [
// //       'Check the URL for typos',
// //       'Verify the HTTP method',
// //       'Visit /api/docs for available endpoints',
// //       'Contact support if the issue persists'
// //     ]
// //   });
// // });

// // // FIXED: Enhanced global error handler
// // app.use((error, req, res, next) => {
// //   console.error('🚨 Global error handler:', {
// //     error: error.message,
// //     stack: error.stack,
// //     url: req.originalUrl,
// //     method: req.method,
// //     timestamp: new Date().toISOString(),
// //     requestBody: req.body,
// //     params: req.params,
// //     query: req.query
// //   });
  
// //   // Mongoose validation error
// //   if (error.name === 'ValidationError') {
// //     const messages = Object.values(error.errors).map(val => val.message);
// //     return res.status(400).json({
// //       success: false,
// //       message: 'Validation Error',
// //       errors: messages,
// //       field: Object.keys(error.errors)[0]
// //     });
// //   }
  
// //   // Mongoose duplicate key error
// //   if (error.name === 'MongoError' && error.code === 11000) {
// //     const field = Object.keys(error.keyPattern)[0];
// //     const value = error.keyValue[field];
// //     return res.status(400).json({
// //       success: false,
// //       message: `${field} already exists`,
// //       field,
// //       value,
// //       code: 'DUPLICATE_KEY'
// //     });
// //   }
  
// //   // JWT errors
// //   if (error.name === 'JsonWebTokenError') {
// //     return res.status(401).json({
// //       success: false,
// //       message: 'Invalid token',
// //       code: 'INVALID_TOKEN'
// //     });
// //   }
  
// //   if (error.name === 'TokenExpiredError') {
// //     return res.status(401).json({
// //       success: false,
// //       message: 'Token expired',
// //       code: 'TOKEN_EXPIRED'
// //     });
// //   }
  
// //   // Cast error (invalid ObjectId)
// //   if (error.name === 'CastError') {
// //     return res.status(400).json({
// //       success: false,
// //       message: 'Invalid ID format',
// //       field: error.path,
// //       value: error.value,
// //       code: 'INVALID_ID'
// //     });
// //   }
  
// //   // JSON parsing error
// //   if (error instanceof SyntaxError && error.message.includes('Unexpected token')) {
// //     return res.status(400).json({
// //       success: false,
// //       message: 'Invalid JSON format',
// //       code: 'INVALID_JSON'
// //     });
// //   }
  
// //   // Default error
// //   const statusCode = error.statusCode || 500;
// //   const response = {
// //     success: false,
// //     message: error.message || 'Internal Server Error',
// //     code: error.code || 'INTERNAL_ERROR',
// //     timestamp: new Date().toISOString()
// //   };
  
// //   // Add stack trace in development
// //   if (process.env.NODE_ENV === 'development') {
// //     response.stack = error.stack;
// //     response.debug = {
// //       url: req.originalUrl,
// //       method: req.method,
// //       body: req.body
// //     };
// //   }
  
// //   res.status(statusCode).json(response);
// // });

// // // Start server
// // const PORT = process.env.PORT || 5000;
// // const server = app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// //   console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
// //   console.log(`🌐 Health check: http://localhost:${PORT}/health`);
// //   console.log(`📖 API Docs: http://localhost:${PORT}/api/docs`);
// //   console.log(`🏠 Base URL: http://localhost:${PORT}`);
// //   console.log(`🔐 Auth endpoint: http://localhost:${PORT}/api/auth/login`);
// // });

// // // Graceful shutdown
// // const gracefulShutdown = (signal) => {
// //   console.log(`📴 Received ${signal}. Shutting down gracefully...`);
  
// //   server.close(() => {
// //     console.log('✅ HTTP server closed');
// //     mongoose.connection.close(() => {
// //       console.log('✅ MongoDB connection closed');
// //       process.exit(0);
// //     });
// //   });
  
// //   // Force shutdown after timeout
// //   setTimeout(() => {
// //     console.error('❌ Forced shutdown due to timeout');
// //     process.exit(1);
// //   }, 10000);
// // };

// // // Handle shutdown signals
// // process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
// // process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// // // Handle unhandled promise rejections
// // process.on('unhandledRejection', (error, promise) => {
// //   console.error('❌ Unhandled Promise Rejection:', {
// //     error: error.message,
// //     stack: error.stack,
// //     promise: promise
// //   });
  
// //   // Don't exit the process in production, just log the error
// //   if (process.env.NODE_ENV === 'development') {
// //     gracefulShutdown('unhandledRejection');
// //   }
// // });

// // // Handle uncaught exceptions
// // process.on('uncaughtException', (error) => {
// //   console.error('❌ Uncaught Exception:', {
// //     error: error.message,
// //     stack: error.stack
// //   });
  
// //   // Don't exit the process in production, just log the error
// //   if (process.env.NODE_ENV === 'development') {
// //     gracefulShutdown('uncaughtException');
// //   }
// // });

// // module.exports = app;











// // server.js
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const path = require('path');
// const http = require('http');

// // Load environment variables
// dotenv.config();

// // Route imports
// const authRoutes = require('./routes/auth');
// const projectRoutes = require('./routes/projects');
// const adminRoutes = require('./routes/Admin');
// const creatorRoutes = require('./routes/creator');
// const investorRoutes = require('./routes/investor');
// const milestoneRoutes = require('./routes/milestones');
// const feeRoutes = require('./routes/fees');

// // Create Express app
// const app = express();

// // Middleware
// app.use(cors({
//   origin: process.env.FRONTEND_URL || 'http://localhost:5173',
//   credentials: true
// }));

// // FIXED: Increased JSON payload limit and added proper error handling
// app.use(express.json({ 
//   limit: '10mb',
//   verify: (req, res, buf, encoding) => {
//     try {
//       JSON.parse(buf.toString());
//     } catch (e) {
//       console.error('Invalid JSON received:', e);
//       throw new Error('Invalid JSON');
//     }
//   }
// }));
// app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// // Request logging middleware
// app.use((req, res, next) => {
//   console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - ${req.ip}`);
//   next();
// });

// // Database connection
// mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/projectfundshub', {
//   serverSelectionTimeoutMS: 5000,
//   socketTimeoutMS: 45000,
// })
// .then(() => {
//   console.log('✅ MongoDB connected successfully');
//   console.log(`📊 Database: ${mongoose.connection.host}/${mongoose.connection.name}`);
// })
// .catch((error) => {
//   console.error('❌ MongoDB connection error:', error);
//   process.exit(1);
// });

// // Database connection event handlers
// mongoose.connection.on('disconnected', () => {
//   console.warn('⚠️  MongoDB disconnected');
// });

// mongoose.connection.on('reconnected', () => {
//   console.log('✅ MongoDB reconnected');
// });

// mongoose.connection.on('error', (error) => {
//   console.error('❌ MongoDB connection error:', error);
// });

// // Health check endpoint
// app.get('/health', (req, res) => {
//   const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
//   res.status(200).json({
//     success: true,
//     message: 'ProjectFundsHub API is running',
//     timestamp: new Date().toISOString(),
//     environment: process.env.NODE_ENV || 'development',
//     database: dbStatus,
//     uptime: process.uptime(),
//     memory: process.memoryUsage(),
//     version: '1.0.0'
//   });
// });

// // FIXED: Added response validation middleware
// const validateResponse = (req, res, next) => {
//   const originalJson = res.json;
  
//   res.json = function(data) {
//     try {
//       // Validate that the response is valid JSON
//       const jsonString = JSON.stringify(data);
//       JSON.parse(jsonString); // This will throw if invalid
      
//       // Special handling for auth responses to ensure proper format
//       if (req.path.includes('/auth/login') && data.success && data.data) {
//         console.log('Auth login response validation passed');
//       }
      
//       // Call the original json method
//       return originalJson.call(this, data);
//     } catch (error) {
//       console.error('❌ Invalid JSON response detected:', error);
//       console.error('Response data:', data);
      
//       return res.status(500).json({
//         success: false,
//         message: 'Internal server error: Invalid response format',
//         error: process.env.NODE_ENV === 'development' ? error.message : undefined
//       });
//     }
//   };
  
//   next();
// };

// // Add response validation middleware
// app.use(validateResponse);

// // API Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/projects', projectRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api/creator', creatorRoutes);
// app.use('/api/investor', investorRoutes);
// app.use('/api/milestones', milestoneRoutes);
// app.use('/api/fees', feeRoutes);

// // Root endpoint
// app.get('/', (req, res) => {
//   res.json({
//     success: true,
//     message: 'Welcome to ProjectFundsHub API',
//     version: '1.0.0',
//     timestamp: new Date().toISOString(),
//     environment: process.env.NODE_ENV || 'development',
//     endpoints: {
//       auth: '/api/auth',
//       projects: '/api/projects',
//       admin: '/api/admin',
//       creator: '/api/creator',
//       investor: '/api/investor',
//       milestones: '/api/milestones',
//       fees: '/api/fees',
//       health: '/health'
//     },
//     documentation: 'https://api.projectfundshub.com/docs',
//     repository: 'https://github.com/projectfundshub/backend'
//   });
// });

// // API documentation endpoint
// app.get('/api/docs', (req, res) => {
//   res.json({
//     success: true,
//     message: 'ProjectFundsHub API Documentation',
//     version: '1.0.0',
//     authentication: {
//       type: 'JWT Bearer Token',
//       header: 'Authorization: Bearer <token>'
//     },
//     endpoints: {
//       auth: {
//         register: 'POST /api/auth/register',
//         login: 'POST /api/auth/login',
//         profile: 'GET /api/auth/profile',
//         updateProfile: 'PUT /api/auth/profile',
//         changePassword: 'PUT /api/auth/password',
//         logout: 'POST /api/auth/logout'
//       },
//       projects: {
//         getAll: 'GET /api/projects',
//         getApproved: 'GET /api/projects/approved',
//         getById: 'GET /api/projects/:id',
//         create: 'POST /api/projects',
//         update: 'PUT /api/projects/:id',
//         delete: 'DELETE /api/projects/:id'
//       },
//       admin: {
//         dashboard: 'GET /api/admin/dashboard',
//         users: 'GET /api/admin/users',
//         projects: 'GET /api/admin/projects',
//         analytics: 'GET /api/admin/analytics'
//       },
//       creator: {
//         dashboard: 'GET /api/creator/dashboard',
//         myProjects: 'GET /api/creator/projects',
//         createProject: 'POST /api/creator/projects',
//         updateProject: 'PUT /api/creator/projects/:id'
//       },
//       investor: {
//         dashboard: 'GET /api/investor/dashboard',
//         invest: 'POST /api/investor/invest',
//         investments: 'GET /api/investor/investments',
//         analytics: 'GET /api/investor/analytics'
//       },
//       milestones: {
//         request: 'POST /api/milestones/request',
//         approve: 'POST /api/milestones/approve/:requestId',
//         reject: 'POST /api/milestones/reject/:requestId'
//       },
//       fees: {
//         calculate: 'GET /api/fees/calculate',
//         history: 'GET /api/fees/history',
//         projectFees: 'GET /api/fees/project-fees/:projectId'
//       }
//     }
//   });
// });

// // 404 handler
// app.use('*', (req, res) => {
//   res.status(404).json({
//     success: false,
//     message: 'Route not found',
//     path: req.originalUrl,
//     method: req.method,
//     suggestions: [
//       'Check the URL for typos',
//       'Verify the HTTP method',
//       'Visit /api/docs for available endpoints',
//       'Contact support if the issue persists'
//     ]
//   });
// });

// // FIXED: Enhanced global error handler
// app.use((error, req, res, next) => {
//   console.error('🚨 Global error handler:', {
//     error: error.message,
//     stack: error.stack,
//     url: req.originalUrl,
//     method: req.method,
//     timestamp: new Date().toISOString(),
//     requestBody: req.body,
//     params: req.params,
//     query: req.query
//   });
  
//   // Mongoose validation error
//   if (error.name === 'ValidationError') {
//     const messages = Object.values(error.errors).map(val => val.message);
//     return res.status(400).json({
//       success: false,
//       message: 'Validation Error',
//       errors: messages,
//       field: Object.keys(error.errors)[0]
//     });
//   }
  
//   // Mongoose duplicate key error
//   if (error.name === 'MongoError' && error.code === 11000) {
//     const field = Object.keys(error.keyPattern)[0];
//     const value = error.keyValue[field];
//     return res.status(400).json({
//       success: false,
//       message: `${field} already exists`,
//       field,
//       value,
//       code: 'DUPLICATE_KEY'
//     });
//   }
  
//   // JWT errors
//   if (error.name === 'JsonWebTokenError') {
//     return res.status(401).json({
//       success: false,
//       message: 'Invalid token',
//       code: 'INVALID_TOKEN'
//     });
//   }
  
//   if (error.name === 'TokenExpiredError') {
//     return res.status(401).json({
//       success: false,
//       message: 'Token expired',
//       code: 'TOKEN_EXPIRED'
//     });
//   }
  
//   // Cast error (invalid ObjectId)
//   if (error.name === 'CastError') {
//     return res.status(400).json({
//       success: false,
//       message: 'Invalid ID format',
//       field: error.path,
//       value: error.value,
//       code: 'INVALID_ID'
//     });
//   }
  
//   // JSON parsing error
//   if (error instanceof SyntaxError && error.message.includes('Unexpected token')) {
//     return res.status(400).json({
//       success: false,
//       message: 'Invalid JSON format',
//       code: 'INVALID_JSON'
//     });
//   }
  
//   // Default error
//   const statusCode = error.statusCode || 500;
//   const response = {
//     success: false,
//     message: error.message || 'Internal Server Error',
//     code: error.code || 'INTERNAL_ERROR',
//     timestamp: new Date().toISOString()
//   };
  
//   // Add stack trace in development
//   if (process.env.NODE_ENV === 'development') {
//     response.stack = error.stack;
//     response.debug = {
//       url: req.originalUrl,
//       method: req.method,
//       body: req.body
//     };
//   }
  
//   res.status(statusCode).json(response);
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// const server = app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
//   console.log(`🌐 Health check: http://localhost:${PORT}/health`);
//   console.log(`📖 API Docs: http://localhost:${PORT}/api/docs`);
//   console.log(`🏠 Base URL: http://localhost:${PORT}`);
//   console.log(`🔐 Auth endpoint: http://localhost:${PORT}/api/auth/login`);
// });

// // Graceful shutdown
// const gracefulShutdown = (signal) => {
//   console.log(`📴 Received ${signal}. Shutting down gracefully...`);
  
//   server.close(() => {
//     console.log('✅ HTTP server closed');
//     mongoose.connection.close(() => {
//       console.log('✅ MongoDB connection closed');
//       process.exit(0);
//     });
//   });
  
//   // Force shutdown after timeout
//   setTimeout(() => {
//     console.error('❌ Forced shutdown due to timeout');
//     process.exit(1);
//   }, 10000);
// };

// // Handle shutdown signals
// process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
// process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// // Handle unhandled promise rejections
// process.on('unhandledRejection', (error, promise) => {
//   console.error('❌ Unhandled Promise Rejection:', {
//     error: error.message,
//     stack: error.stack,
//     promise: promise
//   });
  
//   // Don't exit the process in production, just log the error
//   if (process.env.NODE_ENV === 'development') {
//     gracefulShutdown('unhandledRejection');
//   }
// });

// // Handle uncaught exceptions
// process.on('uncaughtException', (error) => {
//   console.error('❌ Uncaught Exception:', {
//     error: error.message,
//     stack: error.stack
//   });
  
//   // Don't exit the process in production, just log the error
//   if (process.env.NODE_ENV === 'development') {
//     gracefulShutdown('uncaughtException');
//   }
// });

// module.exports = app;













// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const http = require('http');

// Load environment variables
dotenv.config();

// Route imports
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const adminRoutes = require('./routes/Admin');
const creatorRoutes = require('./routes/creator');
const investorRoutes = require('./routes/investor');
const milestoneRoutes = require('./routes/milestones');
const feeRoutes = require('./routes/fees');
// Add this with your other model requires
const Payment = require('./models/Payment');

// Create Express app
const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// FIXED: Increased JSON payload limit and added proper error handling
app.use(express.json({ 
  limit: '10mb',
  verify: (req, res, buf, encoding) => {
    try {
      JSON.parse(buf.toString());
    } catch (e) {
      console.error('Invalid JSON received:', e);
      throw new Error('Invalid JSON');
    }
  }
}));

app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - ${req.ip}`);
  next();
});

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/projectfundshub', {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
.then(() => {
  console.log('✅ MongoDB connected successfully');
  console.log(`📊 Database: ${mongoose.connection.host}/${mongoose.connection.name}`);
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});

// Database connection event handlers
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('✅ MongoDB reconnected');
});

mongoose.connection.on('error', (error) => {
  console.error('❌ MongoDB connection error:', error);
});

// Health check endpoint
app.get('/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
  res.status(200).json({
    success: true,
    message: 'ProjectFundsHub API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: dbStatus,
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: '1.0.0'
  });
});

// FIXED: Added response validation middleware
const validateResponse = (req, res, next) => {
  const originalJson = res.json;
  
  res.json = function(data) {
    try {
      // Validate that the response is valid JSON
      const jsonString = JSON.stringify(data);
      JSON.parse(jsonString); // This will throw if invalid
      
      // Special handling for auth responses to ensure proper format
      if (req.path.includes('/auth/login') && data.success && data.data) {
        console.log('Auth login response validation passed');
      }
      
      // Call the original json method
      return originalJson.call(this, data);
    } catch (error) {
      console.error('❌ Invalid JSON response detected:', error);
      console.error('Response data:', data);
      
      return res.status(500).json({
        success: false,
        message: 'Internal server error: Invalid response format',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  };
  
  next();
};

// Add response validation middleware
app.use(validateResponse);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/creator', creatorRoutes);
app.use('/api/investor', investorRoutes);
app.use('/api/milestones', milestoneRoutes);
app.use('/api/fees', feeRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to ProjectFundsHub API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    endpoints: {
      auth: '/api/auth',
      projects: '/api/projects',
      admin: '/api/admin',
      creator: '/api/creator',
      investor: '/api/investor',
      milestones: '/api/milestones',
      fees: '/api/fees',
      health: '/health'
    },
    documentation: 'https://api.projectfundshub.com/docs',
    repository: 'https://github.com/projectfundshub/backend'
  });
});

// API documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    success: true,
    message: 'ProjectFundsHub API Documentation',
    version: '1.0.0',
    authentication: {
      type: 'JWT Bearer Token',
      header: 'Authorization: Bearer <token>'
    },
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/profile',
        updateProfile: 'PUT /api/auth/profile',
        changePassword: 'PUT /api/auth/password',
        logout: 'POST /api/auth/logout'
      },
      projects: {
        getAll: 'GET /api/projects',
        getApproved: 'GET /api/projects/approved',
        getById: 'GET /api/projects/:id',
        create: 'POST /api/projects',
        update: 'PUT /api/projects/:id',
        delete: 'DELETE /api/projects/:id'
      },
      admin: {
        dashboard: 'GET /api/admin/dashboard',
        users: 'GET /api/admin/users',
        projects: 'GET /api/admin/projects',
        analytics: 'GET /api/admin/analytics'
      },
      creator: {
        dashboard: 'GET /api/creator/dashboard',
        myProjects: 'GET /api/creator/projects',
        createProject: 'POST /api/creator/projects',
        updateProject: 'PUT /api/creator/projects/:id'
      },
      investor: {
        dashboard: 'GET /api/investor/dashboard',
        invest: 'POST /api/investor/invest',
        investments: 'GET /api/investor/investments',
        analytics: 'GET /api/investor/analytics',
        wallet: {
          balance: 'GET /api/investor/wallet/balance',
          fund: 'POST /api/investor/wallet/fund',
          transactions: 'GET /api/investor/transactions'
        },
        approvedProjects: 'GET /api/investor/approved-projects'
      },
      milestones: {
        request: 'POST /api/milestones/request',
        approve: 'POST /api/milestones/approve/:requestId',
        reject: 'POST /api/milestones/reject/:requestId'
      },
      fees: {
        calculate: 'GET /api/fees/calculate',
        history: 'GET /api/fees/history',
        projectFees: 'GET /api/fees/project-fees/:projectId'
      }
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method,
    suggestions: [
      'Check the URL for typos',
      'Verify the HTTP method',
      'Visit /api/docs for available endpoints',
      'Contact support if the issue persists'
    ]
  });
});

// FIXED: Enhanced global error handler
app.use((error, req, res, next) => {
  console.error('🚨 Global error handler:', {
    error: error.message,
    stack: error.stack,
    url: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
    requestBody: req.body,
    params: req.params,
    query: req.query
  });
  
  // Mongoose validation error
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map(val => val.message);
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: messages,
      field: Object.keys(error.errors)[0]
    });
  }
  
  // Mongoose duplicate key error
  if (error.name === 'MongoError' && error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    const value = error.keyValue[field];
    return res.status(400).json({
      success: false,
      message: `${field} already exists`,
      field,
      value,
      code: 'DUPLICATE_KEY'
    });
  }
  
  // JWT errors
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token',
      code: 'INVALID_TOKEN'
    });
  }
  
  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expired',
      code: 'TOKEN_EXPIRED'
    });
  }
  
  // Cast error (invalid ObjectId)
  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format',
      field: error.path,
      value: error.value,
      code: 'INVALID_ID'
    });
  }
  
  // JSON parsing error
  if (error instanceof SyntaxError && error.message.includes('Unexpected token')) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON format',
      code: 'INVALID_JSON'
    });
  }
  
  // Default error
  const statusCode = error.statusCode || 500;
  const response = {
    success: false,
    message: error.message || 'Internal Server Error',
    code: error.code || 'INTERNAL_ERROR',
    timestamp: new Date().toISOString()
  };
  
  // Add stack trace in development
  if (process.env.NODE_ENV === 'development') {
    response.stack = error.stack;
    response.debug = {
      url: req.originalUrl,
      method: req.method,
      body: req.body
    };
  }
  
  res.status(statusCode).json(response);
});

// Start server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`📖 API Docs: http://localhost:${PORT}/api/docs`);
  console.log(`🏠 Base URL: http://localhost:${PORT}`);
  console.log(`🔐 Auth endpoint: http://localhost:${PORT}/api/auth/login`);
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  console.log(`📴 Received ${signal}. Shutting down gracefully...`);
  
  server.close(() => {
    console.log('✅ HTTP server closed');
    mongoose.connection.close(() => {
      console.log('✅ MongoDB connection closed');
      process.exit(0);
    });
  });
  
  // Force shutdown after timeout
  setTimeout(() => {
    console.error('❌ Forced shutdown due to timeout');
    process.exit(1);
  }, 10000);
};

// Handle shutdown signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle unhandled promise rejections
process.on('unhandledRejection', (error, promise) => {
  console.error('❌ Unhandled Promise Rejection:', {
    error: error.message,
    stack: error.stack,
    promise: promise
  });
  
  // Don't exit the process in production, just log the error
  if (process.env.NODE_ENV === 'development') {
    gracefulShutdown('unhandledRejection');
  }
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', {
    error: error.message,
    stack: error.stack
  });
  
  // Don't exit the process in production, just log the error
  if (process.env.NODE_ENV === 'development') {
    gracefulShutdown('uncaughtException');
  }
});

module.exports = app;