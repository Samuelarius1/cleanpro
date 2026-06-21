import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import '../styles/enhanced-premium-nav.css'

export default function EnhancedPremiumNav() {
  const { user, logout, notifications } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [userDropdown, setUserDropdown] = useState(false)
  const userDropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target)) {
        setUserDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    setUserDropdown(false)
    navigate('/')
    setMobileOpen(false)
  }

  const isActive = (path) => location.pathname === path
  const unreadNotifications = notifications.filter(n => !n.read).length

  const navLinks = [
    { path: '/', label: 'Home', icon: 'fas fa-home' },
    { path: '/services', label: 'Services', icon: 'fas fa-briefcase', hasDropdown: true },
    { path: '/gallery', label: 'Gallery', icon: 'fas fa-images' },
    { path: '/about', label: 'About', icon: 'fas fa-info-circle' },
    { path: '/pricing', label: 'Pricing', icon: 'fas fa-tag' },
    { path: '/faq', label: 'FAQ', icon: 'fas fa-question-circle' },
    { path: '/contact', label: 'Contact', icon: 'fas fa-envelope' },
    { path: '/book-service', label: 'Book Service', icon: 'fas fa-calendar-check', cta: true },
  ]

  if (user && user.role === 'admin') {
    navLinks.push({ path: '/dashboard', label: 'Dashboard', icon: 'fas fa-chart-line' })
  }

  return (
    <nav className="enhanced-premium-nav">
      <div className="nav-wrapper">
        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-ryPh5IwXQOqD4Ukj3jMzGY62dKIQAs.png" 
            alt="CleanPro" 
          />
          <span>CleanPro</span>
        </Link>

        {/* Hamburger Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Desktop Menu */}
        <div className={`nav-menu ${mobileOpen ? 'mobile-open' : ''}`}>
          {navLinks.map((link) => (
            link.hasDropdown ? (
              <div 
                key={link.path}
                className="nav-item-dropdown"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className={`nav-link ${isActive(link.path) ? 'active' : ''}`}>
                  <i className={link.icon}></i>
                  <span>{link.label}</span>
                  <i className="fas fa-chevron-down"></i>
                </button>
                {servicesOpen && (
                  <div className="dropdown-menu">
                    <Link to="/services?category=residential" onClick={() => setMobileOpen(false)}>
                      <i className="fas fa-home"></i> 
                      <span>Home Cleaning</span>
                    </Link>
                    <Link to="/services?category=commercial" onClick={() => setMobileOpen(false)}>
                      <i className="fas fa-building"></i> 
                      <span>Office Cleaning</span>
                    </Link>
                    <Link to="/services?category=specialized" onClick={() => setMobileOpen(false)}>
                      <i className="fas fa-sparkles"></i> 
                      <span>Deep Cleaning</span>
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${isActive(link.path) ? 'active' : ''} ${link.cta ? 'nav-cta' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <i className={link.icon}></i>
                <span>{link.label}</span>
              </Link>
            )
          ))}
        </div>

        {/* Right Section */}
        <div className="nav-right">
          {/* Notifications */}
          {user && (
            <button className="nav-icon-btn" aria-label="Notifications">
              <i className="fas fa-bell"></i>
              {unreadNotifications > 0 && (
                <span className="notification-badge">{unreadNotifications}</span>
              )}
            </button>
          )}

          {/* User Menu */}
          {user ? (
            <div className="user-menu-wrapper" ref={userDropdownRef}>
              <button
                className="user-menu-trigger"
                onClick={() => setUserDropdown(!userDropdown)}
                aria-label="User menu"
              >
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="user-name-short">{user.name.split(' ')[0]}</span>
                <i className="fas fa-chevron-down"></i>
              </button>

              {userDropdown && (
                <div className="user-dropdown-menu">
                  <Link to="/dashboard" className="dropdown-item" onClick={() => setUserDropdown(false)}>
                    <i className="fas fa-chart-line"></i> 
                    <span>Dashboard</span>
                  </Link>
                  <Link to="/book-service" className="dropdown-item" onClick={() => setUserDropdown(false)}>
                    <i className="fas fa-calendar"></i> 
                    <span>Book Service</span>
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout" onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt"></i> 
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/auth" className="btn-outline">
                <i className="fas fa-sign-in-alt"></i> 
                <span>Login</span>
              </Link>
              <Link to="/auth?tab=signup" className="btn-primary">
                <i className="fas fa-user-plus"></i> 
                <span>Sign Up</span>
              </Link>
            </div>
          )}
        </div>
      </div>
      {mobileOpen && <div className="nav-overlay" onClick={() => setMobileOpen(false)}></div>}
    </nav>
  )
}
