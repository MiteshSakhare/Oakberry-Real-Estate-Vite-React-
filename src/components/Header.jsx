import React, { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaMoon, FaSun, FaUser } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import LoginModal from './LoginModal'
import SignupModal from './SignupModal'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const { user, logout, isAuthenticated } = useAuth()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
  }

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  return (
    <>
      <nav className="header">
        <div className="container">
          <Link className="logo" to="/">
            <span>Oakberry <small>Real Estate Agency</small></span>
          </Link>

          <div className="desktop-nav">
            <ul className="nav-menu">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/properties">Properties</Link></li>
              <li><Link to="/agents">Agents</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
            
            <div className="header-actions">
              <button className="theme-toggle" onClick={toggleTheme}>
                {isDark ? <FaSun /> : <FaMoon />}
              </button>
              
              {isAuthenticated ? (
                <div className="user-menu">
                  <div className="user-info">
                    <FaUser />
                    <span>Welcome, {user.name || user.email}</span>
                  </div>
                  <button className="auth-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <button className="auth-btn" onClick={() => setShowLogin(true)}>
                    Login
                  </button>
                  <button className="auth-btn signup" onClick={() => setShowSignup(true)}>
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>

          <button className="mobile-menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Off-Canvas Navigation */}
      <div className={`off-canvas-backdrop ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}></div>
      
      <div className={`off-canvas-menu ${isMenuOpen ? 'active' : ''}`}>
        <div className="off-canvas-header">
          <h3>Menu</h3>
          <button className="off-canvas-close" onClick={() => setIsMenuOpen(false)}>
            <FaTimes />
          </button>
        </div>
        
        <nav className="off-canvas-nav">
          <ul>
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
            <li><Link to="/properties" onClick={() => setIsMenuOpen(false)}>Properties</Link></li>
            <li><Link to="/agents" onClick={() => setIsMenuOpen(false)}>Agents</Link></li>
            <li><Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link></li>
            <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
          </ul>
        </nav>
        
        <div className="off-canvas-actions">
          <button className="theme-toggle-mobile" onClick={toggleTheme}>
            {isDark ? <FaSun /> : <FaMoon />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
          
          {isAuthenticated ? (
            <div className="user-menu-mobile">
              <div className="user-info-mobile">
                <FaUser />
                <span>Welcome, {user.name || user.email}</span>
              </div>
              <button className="auth-btn-mobile" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <button className="auth-btn-mobile" onClick={() => { setShowLogin(true); setIsMenuOpen(false); }}>
                Login
              </button>
              <button className="auth-btn-mobile signup" onClick={() => { setShowSignup(true); setIsMenuOpen(false); }}>
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>

      <LoginModal 
        isOpen={showLogin} 
        onClose={() => setShowLogin(false)} 
        onSwitchToSignup={() => { setShowLogin(false); setShowSignup(true); }} 
      />
      <SignupModal 
        isOpen={showSignup} 
        onClose={() => setShowSignup(false)} 
        onSwitchToLogin={() => { setShowSignup(false); setShowLogin(true); }} 
      />
    </>
  )
}

export default Header
