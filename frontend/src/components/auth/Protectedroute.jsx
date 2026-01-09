// // // // import React, { useContext } from 'react';
// // // // import { Navigate, useLocation } from 'react-router-dom';
// // // // import { AuthContext } from '../../context/AuthContext';

// // // // const ProtectedRoute = ({ children, requiredRole }) => {
// // // //   const { isAuthenticated, user, loading } = useContext(AuthContext);
// // // //   const location = useLocation();

// // // //   if (loading) {
// // // //     return (
// // // //       <div className="flex items-center justify-center h-screen">
// // // //         <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (!isAuthenticated) {
// // // //     return <Navigate to="/login" state={{ from: location }} replace />;
// // // //   }

// // // //   if (requiredRole && user.role !== requiredRole) {
// // // //     return <Navigate to="/unauthorized" replace />;
// // // //   }

// // // //   return children;
// // // // };

// // // // export default ProtectedRoute;



// // // // import React from 'react';
// // // // import { Navigate, useLocation } from 'react-router-dom';
// // // // import { useAuth } from '../../context/AuthContext';

// // // // const ProtectedRoute = ({ children, requiredRole }) => {
// // // //   const { isAuthenticated, user, loading } = useAuth();
// // // //   const location = useLocation();

// // // //   if (loading) {
// // // //     return (
// // // //       <div className="flex items-center justify-center h-screen">
// // // //         <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (!isAuthenticated) {
// // // //     return <Navigate to="/login" state={{ from: location }} replace />;
// // // //   }

// // // //   if (requiredRole && user.role !== requiredRole) {
// // // //     return <Navigate to="/unauthorized" replace />;
// // // //   }

// // // //   return children;
// // // // };

// // // // export default ProtectedRoute;



// // // import React from 'react';
// // // import { Navigate, useLocation } from 'react-router-dom';
// // // import { useAuth } from '../../context/AuthContext';

// // // const ProtectedRoute = ({ children, requiredRole }) => {
// // //   const { isAuthenticated, user, loading } = useAuth();
// // //   const location = useLocation();

// // //   // Show loading spinner while authentication state is being determined
// // //   if (loading) {
// // //     return (
// // //       <div className="flex items-center justify-center h-screen">
// // //         <div className="text-center">
// // //           <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
// // //           <p className="mt-4 text-gray-600">Verifying authentication...</p>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   // Redirect to login if not authenticated
// // //   if (!isAuthenticated) {
// // //     return <Navigate to="/login" state={{ from: location }} replace />;
// // //   }

// // //   // Check if user object exists and has a role
// // //   if (!user || !user.role) {
// // //     console.error('User object or role is missing');
// // //     return <Navigate to="/login" state={{ from: location }} replace />;
// // //   }

// // //   // Check if user has required role
// // //   if (requiredRole && user.role !== requiredRole) {
// // //     return <Navigate to="/unauthorized" replace />;
// // //   }

// // //   return children;
// // // };

// // // export default ProtectedRoute;



// // import React, { Navigate, useLocation } from 'react-router-dom';
// // import { useAuth } from '../../context/AuthContext';

// // const ProtectedRoute = ({ children, requiredRole }) => {
// //   const { isAuthenticated, user, loading } = useAuth();
// //   const location = useLocation();

// //   // Show loading spinner while authentication state is being determined
// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center h-screen">
// //         <div className="text-center">
// //           <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
// //           <p className="mt-4 text-gray-600">Verifying authentication...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // Redirect to login if not authenticated
// //   if (!isAuthenticated) {
// //     return <Navigate to="/admin-login" state={{ from: location }} replace />;
// //   }

// //   // Check if user object exists and has a role
// //   if (!user || !user.role) {
// //     console.error('User object or role is missing');
// //     return <Navigate to="/admin-login" state={{ from: location }} replace />;
// //   }

// //   // Check if user has required role
// //   if (requiredRole && user.role !== requiredRole) {
// //     return <Navigate to="/unauthorized" replace />;
// //   }

// //   return children;
// // };

// // export default ProtectedRoute;




// import React from 'react';
// import { Navigate, useLocation } from 'react-router-dom';

// // import React, { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// const ProtectedRoute = ({ children, requiredRole }) => {
//   const { isAuthenticated, user, loading } = useAuth();
//   const location = useLocation();

//   // Show loading spinner while authentication state is being determined
//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="text-center">
//           <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
//           <p className="mt-4 text-gray-600">Verifying authentication...</p>
//         </div>
//       </div>
//     );
//   }

//   // Redirect to login if not authenticated
//   if (!isAuthenticated) {
//     return <Navigate to="/admin-login" state={{ from: location }} replace />;
//   }

//   // Check if user object exists and has a role
//   if (!user || !user.role) {
//     console.error('User object or role is missing');
//     return <Navigate to="/admin-login" state={{ from: location }} replace />;
//   }

//   // Check if user has required role
//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;








// import React from 'react';
// import { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// const ProtectedRoute = ({ children, requiredRole }) => {
//   const { isAuthenticated, user, loading } = useAuth();
//   const location = useLocation();

//   // Show loading spinner while authentication state is being determined
//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="text-center">
//           <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
//           <p className="mt-4 text-gray-600">Verifying authentication...</p>
//         </div>
//       </div>
//     );
//   }

//   // Redirect to login if not authenticated
//   if (!isAuthenticated) {
//     return <Navigate to="/admin-login" state={{ from: location }} replace />;
//   }

//   // Check if user object exists and has a role
//   if (!user || !user.role) {
//     console.error('User object or role is missing');
//     return <Navigate to="/admin-login" state={{ from: location }} replace />;
//   }

//   // Check if user has required role
//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;






// src/components/auth/Protectedroute.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner while authentication state is being determined
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    // Check if the route is for admin
    if (requiredRole === 'admin') {
      return <Navigate to="/admin-login" state={{ from: location }} replace />;
    }
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if user object exists and has a role
  if (!user || !user.role) {
    console.error('User object or role is missing');
    // Check if the route is for admin
    if (requiredRole === 'admin') {
      return <Navigate to="/admin-login" state={{ from: location }} replace />;
    }
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if user has required role
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;