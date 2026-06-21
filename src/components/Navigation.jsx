import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import '../styles/navigation.css'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null
  const isAdmin = user && user.role === 'admin'

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/')
    setIsOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="CleanPro Logo" className="logo-img" />
          <span className="logo-text">CleanPro</span>
        </Link>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
            <i className="fas fa-home"></i> Home
          </Link>
          <Link to="/about" className="nav-link" onClick={() => setIsOpen(false)}>
            <i className="fas fa-info-circle"></i> About
          </Link>
          <Link to="/services" className="nav-link" onClick={() => setIsOpen(false)}>
            <i className="fas fa-briefcase"></i> Services
          </Link>
          <Link to="/gallery" className="nav-link" onClick={() => setIsOpen(false)}>
            <i className="fas fa-images"></i> Gallery
          </Link>
          <Link to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>
            <i className="fas fa-envelope"></i> Contact
          </Link>
          <Link to="/book-service" className="nav-link btn-book" onClick={() => setIsOpen(false)}>
            <i className="fas fa-calendar-check"></i> Book Service
          </Link>

          {user ? (
            <>
              <Link to="/dashboard" className="nav-link" onClick={() => setIsOpen(false)}>
                <i className="fas fa-user-circle"></i> Dashboard
              </Link>
              {isAdmin && (
                <Link to="/admin" className="nav-link admin-link" onClick={() => setIsOpen(false)}>
                  <i className="fas fa-cogs"></i> Admin Panel
                </Link>
              )}
              <button className="nav-link logout-btn" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className="nav-link btn btn-primary" onClick={() => setIsOpen(false)}>
              <i className="fas fa-sign-in-alt"></i> Sign In
            </Link>
          )}
        </div>

        <button 
          className="hamburger" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <i className="fas fa-times"></i>
          ) : (
            <i className="fas fa-bars"></i>
          )}
        </button>
      </div>
    </nav>
  )
}
