// // // // src/components/dashboard/WalletFundForm.jsx
// // // import React, { useState } from 'react';
// // // import { FaTimes, FaCreditCard, FaPiggyBank, FaDollarSign } from 'react-icons/fa';
// // // import './WalletFundForm.css';

// // // const WalletFundForm = ({ onClose, onSuccess }) => {
// // //   const [amount, setAmount] = useState('');
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState(null);
// // //   const [success, setSuccess] = useState(false);

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);
// // //     setError(null);
    
// // //     try {
// // //       if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // //         setError('Please enter a valid amount');
// // //         setLoading(false);
// // //         return;
// // //       }
      
// // //       const response = await fetch('/api/creator/wallet/fund', {
// // //         method: 'POST',
// // //         headers: {
// // //           'Content-Type': 'application/json',
// // //           'Authorization': `Bearer ${localStorage.getItem('token')}`
// // //         },
// // //         body: JSON.stringify({ amount: parseFloat(amount) })
// // //       });
      
// // //       const data = await response.json();
      
// // //       if (data.success) {
// // //         setSuccess(true);
// // //         setTimeout(() => {
// // //           onSuccess(data.data);
// // //           onClose();
// // //         }, 2000);
// // //       } else {
// // //         setError(data.message || 'Failed to fund wallet');
// // //       }
// // //     } catch (error) {
// // //       console.error('Error funding wallet:', error);
// // //       setError('Failed to fund wallet');
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (success) {
// // //     return (
// // //       <div className="wallet-form-overlay">
// // //         <div className="wallet-form-modal success-modal">
// // //           <div className="success-animation">
// // //             <div className="success-circle">
// // //               <FaPiggyBank className="success-icon" />
// // //             </div>
// // //           </div>
// // //           <h2>Wallet Funded Successfully!</h2>
// // //           <p>Your wallet has been credited with ${amount}</p>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="wallet-form-overlay">
// // //       <div className="wallet-form-modal">
// // //         <div className="wallet-form-header">
// // //           <h2>Fund Your Wallet</h2>
// // //           <button className="close-btn" onClick={onClose}>
// // //             <FaTimes />
// // //           </button>
// // //         </div>
        
// // //         <form onSubmit={handleSubmit} className="wallet-form">
// // //           <div className="form-group">
// // //             <label>Amount (USD)</label>
// // //             <div className="input-with-icon">
// // //               <FaDollarSign className="input-icon" />
// // //               <input
// // //                 type="number"
// // //                 value={amount}
// // //                 onChange={(e) => setAmount(e.target.value)}
// // //                 placeholder="Enter amount"
// // //                 min="1"
// // //                 step="0.01"
// // //                 required
// // //               />
// // //             </div>
// // //           </div>
          
// // //           {error && <div className="error-message">{error}</div>}
          
// // //           <div className="form-actions">
// // //             <button type="button" className="btn btn-outline" onClick={onClose}>
// // //               Cancel
// // //             </button>
// // //             <button type="submit" className="btn btn-primary" disabled={loading}>
// // //               {loading ? (
// // //                 <>
// // //                   <span className="spinner"></span>
// // //                   Processing...
// // //                 </>
// // //               ) : (
// // //                 'Fund Wallet'
// // //               )}
// // //             </button>
// // //           </div>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default WalletFundForm;










// // // // src/components/dashboard/WalletFundForm.jsx
// // // import React, { useState } from 'react';
// // // import { FaTimes, FaCreditCard, FaPiggyBank, FaDollarSign } from 'react-icons/fa';
// // // import './WalletFundForm.css';

// // // const WalletFundForm = ({ onClose, onSuccess }) => {
// // //   const [amount, setAmount] = useState('');
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState(null);
// // //   const [success, setSuccess] = useState(false);

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);
// // //     setError(null);
    
// // //     try {
// // //       if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// // //         setError('Please enter a valid amount');
// // //         setLoading(false);
// // //         return;
// // //       }
      
// // //       // Use the correct API endpoint for creators
// // //       const response = await fetch('/api/creator/wallet/fund', {
// // //         method: 'POST',
// // //         headers: {
// // //           'Content-Type': 'application/json',
// // //           'Authorization': `Bearer ${localStorage.getItem('token')}`
// // //         },
// // //         body: JSON.stringify({ amount: parseFloat(amount) })
// // //       });
      
// // //       const data = await response.json();
      
// // //       if (data.success) {
// // //         setSuccess(true);
// // //         setTimeout(() => {
// // //           onSuccess(data.data);
// // //           onClose();
// // //         }, 2000);
// // //       } else {
// // //         setError(data.message || 'Failed to fund wallet');
// // //       }
// // //     } catch (error) {
// // //       console.error('Error funding wallet:', error);
// // //       setError('Failed to fund wallet');
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (success) {
// // //     return (
// // //       <div className="wallet-form-overlay">
// // //         <div className="wallet-form-modal success-modal">
// // //           <div className="success-animation">
// // //             <div className="success-circle">
// // //               <FaPiggyBank className="success-icon" />
// // //             </div>
// // //           </div>
// // //           <h2>Wallet Funded Successfully!</h2>
// // //           <p>Your wallet has been credited with ${amount}</p>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="wallet-form-overlay">
// // //       <div className="wallet-form-modal">
// // //         <div className="wallet-form-header">
// // //           <h2>Fund Your Wallet</h2>
// // //           <button className="close-btn" onClick={onClose}>
// // //             <FaTimes />
// // //           </button>
// // //         </div>
        
// // //         <form onSubmit={handleSubmit} className="wallet-form">
// // //           <div className="form-group">
// // //             <label>Amount (USD)</label>
// // //             <div className="input-with-icon">
// // //               <FaDollarSign className="input-icon" />
// // //               <input
// // //                 type="number"
// // //                 value={amount}
// // //                 onChange={(e) => setAmount(e.target.value)}
// // //                 placeholder="Enter amount"
// // //                 min="1"
// // //                 step="0.01"
// // //                 required
// // //               />
// // //             </div>
// // //           </div>
          
// // //           {error && <div className="error-message">{error}</div>}
          
// // //           <div className="form-actions">
// // //             <button type="button" className="btn btn-outline" onClick={onClose}>
// // //               Cancel
// // //             </button>
// // //             <button type="submit" className="btn btn-primary" disabled={loading}>
// // //               {loading ? (
// // //                 <>
// // //                   <span className="spinner"></span>
// // //                   Processing...
// // //                 </>
// // //               ) : (
// // //                 'Fund Wallet'
// // //               )}
// // //             </button>
// // //           </div>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default WalletFundForm;







// // // src/components/dashboard/WalletFundForm.jsx
// // import React, { useState } from 'react';
// // import { FaTimes, FaCreditCard, FaPiggyBank, FaDollarSign } from 'react-icons/fa';
// // import { creatorAPI } from '../../services/api'; // Import the API service
// // import './WalletFundForm.css';

// // const WalletFundForm = ({ onClose, onSuccess }) => {
// //   const [amount, setAmount] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState(null);
// //   const [success, setSuccess] = useState(false);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError(null);
    
// //     try {
// //       if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
// //         setError('Please enter a valid amount');
// //         setLoading(false);
// //         return;
// //       }
      
// //       // Use the creatorAPI service instead of direct fetch
// //       const response = await creatorAPI.fundWallet(parseFloat(amount));
      
// //       // Check the response structure properly
// //       if (response.data && response.data.success) {
// //         setSuccess(true);
// //         setTimeout(() => {
// //           onSuccess(response.data.data);
// //           onClose();
// //         }, 2000);
// //       } else {
// //         // Handle case where success is false but request didn't throw an error
// //         setError(response.data?.message || 'Failed to fund wallet');
// //       }
// //     } catch (error) {
// //       console.error('Error funding wallet:', error);
// //       // Extract error message from the API error response
// //       const errorMessage = error.response?.data?.message || 
// //                           error.message || 
// //                           'Failed to fund wallet';
// //       setError(errorMessage);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (success) {
// //     return (
// //       <div className="wallet-form-overlay">
// //         <div className="wallet-form-modal success-modal">
// //           <div className="success-animation">
// //             <div className="success-circle">
// //               <FaPiggyBank className="success-icon" />
// //             </div>
// //           </div>
// //           <h2>Wallet Funded Successfully!</h2>
// //           <p>Your wallet has been credited with ${amount}</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="wallet-form-overlay">
// //       <div className="wallet-form-modal">
// //         <div className="wallet-form-header">
// //           <h2>Fund Your Wallet</h2>
// //           <button className="close-btn" onClick={onClose}>
// //             <FaTimes />
// //           </button>
// //         </div>
        
// //         <form onSubmit={handleSubmit} className="wallet-form">
// //           <div className="form-group">
// //             <label>Amount (USD)</label>
// //             <div className="input-with-icon">
// //               <FaDollarSign className="input-icon" />
// //               <input
// //                 type="number"
// //                 value={amount}
// //                 onChange={(e) => setAmount(e.target.value)}
// //                 placeholder="Enter amount"
// //                 min="1"
// //                 step="0.01"
// //                 required
// //               />
// //             </div>
// //           </div>
          
// //           {error && <div className="error-message">{error}</div>}
          
// //           <div className="form-actions">
// //             <button type="button" className="btn btn-outline" onClick={onClose}>
// //               Cancel
// //             </button>
// //             <button type="submit" className="btn btn-primary" disabled={loading}>
// //               {loading ? (
// //                 <>
// //                   <span className="spinner"></span>
// //                   Processing...
// //                 </>
// //               ) : (
// //                 'Fund Wallet'
// //               )}
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default WalletFundForm;





// // src/components/dashboard/WalletFundForm.jsx
// import React, { useState } from 'react';
// import { FaTimes, FaCreditCard, FaPiggyBank, FaDollarSign } from 'react-icons/fa';
// import { creatorAPI } from '../../services/api';
// import './WalletFundForm.css';

// const WalletFundForm = ({ onClose, onSuccess }) => {
//   const [amount, setAmount] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);
    
//     try {
//       if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
//         setError('Please enter a valid amount');
//         setLoading(false);
//         return;
//       }
      
//       // Use the creatorAPI service instead of direct fetch
//       const response = await creatorAPI.fundWallet(parseFloat(amount));
      
//       // Check the response structure properly
//       if (response.data && response.data.success) {
//         setSuccess(true);
//         setTimeout(() => {
//           onSuccess(response.data.data);
//           onClose();
//         }, 2000);
//       } else {
//         // Handle case where success is false but request didn't throw an error
//         setError(response.data?.message || 'Failed to fund wallet');
//       }
//     } catch (error) {
//       console.error('Error funding wallet:', error);
//       // Log the error response if available
//       if (error.response) {
//         console.error('Error response data:', error.response.data);
//         console.error('Error response status:', error.response.status);
//         console.error('Error response headers:', error.response.headers);
//       }
//       // Extract error message from the API error response
//       const errorMessage = error.response?.data?.message || 
//                           error.message || 
//                           'Failed to fund wallet';
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (success) {
//     return (
//       <div className="wallet-form-overlay">
//         <div className="wallet-form-modal success-modal">
//           <div className="success-animation">
//             <div className="success-circle">
//               <FaPiggyBank className="success-icon" />
//             </div>
//           </div>
//           <h2>Wallet Funded Successfully!</h2>
//           <p>Your wallet has been credited with ${amount}</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="wallet-form-overlay">
//       <div className="wallet-form-modal">
//         <div className="wallet-form-header">
//           <h2>Fund Your Wallet</h2>
//           <button className="close-btn" onClick={onClose}>
//             <FaTimes />
//           </button>
//         </div>
        
//         <form onSubmit={handleSubmit} className="wallet-form">
//           <div className="form-group">
//             <label>Amount (USD)</label>
//             <div className="input-with-icon">
//               <FaDollarSign className="input-icon" />
//               <input
//                 type="number"
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//                 placeholder="Enter amount"
//                 min="1"
//                 step="0.01"
//                 required
//               />
//             </div>
//           </div>
          
//           {error && <div className="error-message">{error}</div>}
          
//           <div className="form-actions">
//             <button type="button" className="btn btn-outline" onClick={onClose}>
//               Cancel
//             </button>
//             <button type="submit" className="btn btn-primary" disabled={loading}>
//               {loading ? (
//                 <>
//                   <span className="spinner"></span>
//                   Processing...
//                 </>
//               ) : (
//                 'Fund Wallet'
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default WalletFundForm;




// src/components/dashboard/WalletFundForm.jsx
import React, { useState } from 'react';
import { FaTimes, FaCreditCard, FaPiggyBank, FaDollarSign } from 'react-icons/fa';
import { investorAPI } from '../../services/api';
import './WalletFundForm.css';

const WalletFundForm = ({ onClose, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
        setError('Please enter a valid amount');
        setLoading(false);
        return;
      }
      
      // Use the investorAPI service instead of direct fetch
      const response = await investorAPI.fundWallet(parseFloat(amount));
      
      // Check the response structure properly
      if (response.data && response.data.success) {
        setSuccess(true);
        setTimeout(() => {
          onSuccess(response.data.data);
          onClose();
        }, 2000);
      } else {
        // Handle case where success is false but request didn't throw an error
        setError(response.data?.message || 'Failed to fund wallet');
      }
    } catch (error) {
      console.error('Error funding wallet:', error);
      // Log the error response if available
      if (error.response) {
        console.error('Error response data:', error.response.data);
        console.error('Error response status:', error.response.status);
        console.error('Error response headers:', error.response.headers);
      }
      // Extract error message from the API error response
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to fund wallet';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="wallet-form-overlay">
        <div className="wallet-form-modal success-modal">
          <div className="success-animation">
            <div className="success-circle">
              <FaPiggyBank className="success-icon" />
            </div>
          </div>
          <h2>Wallet Funded Successfully!</h2>
          <p>Your wallet has been credited with ${amount}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="wallet-form-overlay">
      <div className="wallet-form-modal">
        <div className="wallet-form-header">
          <h2>Fund Your Wallet</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="wallet-form">
          <div className="form-group">
            <label>Amount (USD)</label>
            <div className="input-with-icon">
              <FaDollarSign className="input-icon" />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                min="1"
                step="0.01"
                required
              />
            </div>
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : (
                'Fund Wallet'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WalletFundForm;