import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/dashboard-sidebar.css'

export default function DashboardSidebar({ isOpen, onClose }) {
  const location = useLocation()

  const menuItems = [
    {
      category: 'Main',
      items: [
        { label: 'Dashboard', icon: 'fas fa-home', path: '/admin' },
        { label: 'Bookings', icon: 'fas fa-calendar-check', path: '/admin/bookings' },
        { label: 'Services', icon: 'fas fa-briefcase', path: '/admin/services' },
      ]
    },
    {
      category: 'Management',
      items: [
        { label: 'Customers', icon: 'fas fa-users', path: '/admin/customers' },
        { label: 'Team', icon: 'fas fa-user-tie', path: '/admin/team' },
        { label: 'Gallery', icon: 'fas fa-images', path: '/admin/gallery' },
      ]
    },
    {
      category: 'Analytics',
      items: [
        { label: 'Reports', icon: 'fas fa-chart-bar', path: '/admin/reports' },
        { label: 'Analytics', icon: 'fas fa-chart-line', path: '/admin/analytics' },
        { label: 'Revenue', icon: 'fas fa-dollar-sign', path: '/admin/revenue' },
      ]
    },
    {
      category: 'Settings',
      items: [
        { label: 'Settings', icon: 'fas fa-cog', path: '/admin/settings' },
        { label: 'Profile', icon: 'fas fa-user-circle', path: '/admin/profile' },
        { label: 'Notifications', icon: 'fas fa-bell', path: '/admin/notifications' },
      ]
    }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <aside className={`dashboard-sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            <i className="fas fa-sparkles"></i>
            <span>CleanPro</span>
          </Link>
          <button className="sidebar-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((section, sectionIdx) => (
            <div key={sectionIdx} className="nav-section">
              <h3 className="section-title">{section.category}</h3>
              <ul className="nav-list">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <Link 
                      to={item.path}
                      className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                    >
                      <i className={item.icon}></i>
                      <span>{item.label}</span>
                      {isActive(item.path) && <span className="nav-indicator"></span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">
              <i className="fas fa-user"></i>
            </div>
            <div className="user-info">
              <p className="user-name">Admin User</p>
              <p className="user-role">Administrator</p>
            </div>
            <button className="logout-btn">
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>
      </aside>

      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
    </>
  )
}
