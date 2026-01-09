




import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { FaTimes, FaBars, FaUserShield } from 'react-icons/fa';
import fundlogo from '../../assets/images/fundlogo.png';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Check if user is logged in
  useEffect(() => {
    const checkAuthStatus = () => {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          setUser(payload.user);
        } catch (error) {
          console.error('Error decoding token:', error);
          localStorage.removeItem('token');
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkAuthStatus();
    window.addEventListener('storage', checkAuthStatus);
    return () => window.removeEventListener('storage', checkAuthStatus);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    closeMobileMenu();
    window.location.href = '/';
  };

  // Check if current path is home page for Contact link
  const isHomePage = location.pathname === '/';

  return (
    <header  className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <div className={styles.logo}>
          <NavLink to="/" onClick={closeMobileMenu}>
            <img 
              src={fundlogo}
              alt="ProjectFundsHub Logo" 
              className={styles.logoImg}
            />
          </NavLink>
        </div>
        
        {/* Desktop Navigation */}
        <nav className={styles.navLinks}>
          <NavLink to="/" end onClick={closeMobileMenu}>Home</NavLink>
          <NavLink to="/how-it-works" onClick={closeMobileMenu}>How It Works</NavLink>
          <NavLink to="/about" onClick={closeMobileMenu}>About</NavLink>
          
          {/* Contact Link - Smooth scroll on home page, regular navigation otherwise */}
          {isHomePage ? (
            <HashLink smooth to="/contact" onClick={closeMobileMenu}>
              Contact
            </HashLink>
          ) : (
            <NavLink to="/contact" onClick={closeMobileMenu}>Contact</NavLink>
          )}
        </nav>
        
        <div className={styles.navButtons}>
          {loading ? (
            <div>Loading...</div>
          ) : user ? (
            <>
              <button onClick={handleLogout} className={`${styles.btnPrimary} ${styles.logoutBtn}`}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink 
                to="/login" 
                className={({ isActive }) => `${styles.btnSecondary} ${isActive ? styles.active : ''}`}
                onClick={closeMobileMenu}
              >
                Login
              </NavLink>
              <NavLink 
                to="/signup" 
                className={({ isActive }) => `${styles.btnPrimary} ${isActive ? styles.active : ''}`}
                onClick={closeMobileMenu}
              >
                Sign Up
              </NavLink>
            </>
          )}
        </div>
        
        {/* Mobile Menu Button */}
        <div className={styles.mobileIcon} onClick={toggleMobileMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? 
            <FaTimes className={styles.icon} /> : 
            <FaBars className={styles.icon} />
          }
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div 
        className={`${styles.overlay} ${isMobileMenuOpen ? styles.active : ''}`}
        onClick={toggleMobileMenu}
        aria-hidden="true"
      ></div>
      
      {/* Mobile Menu */}
      <nav className={`${styles.mobileNav} ${isMobileMenuOpen ? styles.active : ''}`}>
        <div className={styles.closeIcon} onClick={toggleMobileMenu} aria-label="Close menu">
          <FaTimes className={styles.icon} />
        </div>
        
        <div className={styles.mobileNavLinks}>
          <NavLink to="/" end onClick={closeMobileMenu}>Home</NavLink>
          <NavLink to="/how-it-works" onClick={closeMobileMenu}>How It Works</NavLink>
          <NavLink to="/about" onClick={closeMobileMenu}>About</NavLink>
          
          {/* Contact Link for Mobile */}
          {isHomePage ? (
            <HashLink smooth to="/contact" onClick={closeMobileMenu}>
              Contact
            </HashLink>
          ) : (
            <NavLink to="/contact" onClick={closeMobileMenu}>Contact</NavLink>
          )}
        </div>
        
        <div className={styles.mobileAuthButtons}>
          {loading ? (
            <div>Loading...</div>
          ) : user ? (
            <>
              <button onClick={handleLogout} className={`${styles.btnPrimary} ${styles.logoutBtn}`}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink 
                to="/login" 
                className={({ isActive }) => `${styles.btnSecondary} ${isActive ? styles.active : ''}`}
                onClick={closeMobileMenu}
              >
                Login
              </NavLink>
              <NavLink 
                to="/signup" 
                className={({ isActive }) => `${styles.btnPrimary} ${isActive ? styles.active : ''}`}
                onClick={closeMobileMenu}
              >
                Sign Up
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;