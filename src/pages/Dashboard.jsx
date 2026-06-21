import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import '../styles/dashboard-new.css'

export default function Dashboard() {
  const { user, logout, bookings = [] } = useApp()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Use mock user for demo if not logged in
  const currentUser = user || {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '(555) 123-4567',
    address: '123 Main St, City, State 12345'
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleBookService = () => {
    navigate('/book-service')
  }

  const userInitial = currentUser.name?.charAt(0)?.toUpperCase() || 'U'

  // Mock stats
  const stats = [
    { label: 'Total Bookings', value: bookings?.length || 0, icon: 'calendar-check', color: '#3b82f6' },
    { label: 'Completed', value: bookings?.filter(b => b.status === 'Completed')?.length || 0, icon: 'check-circle', color: '#10b981' },
    { label: 'Total Spent', value: `$${(bookings?.reduce((sum, b) => sum + (b.price || 0), 0) || 0).toLocaleString()}`, icon: 'dollar-sign', color: '#f59e0b' },
    { label: 'Upcoming', value: bookings?.filter(b => b.status === 'Scheduled')?.length || 0, icon: 'clock', color: '#8b5cf6' }
  ]

  const recentBookings = bookings?.slice(0, 5) || []

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="user-avatar-section">
            <div className="user-avatar-circle">{userInitial}</div>
            {sidebarOpen && (
              <div className="user-info">
                <h3>{currentUser.name}</h3>
                <p>{currentUser.email}</p>
              </div>
            )}
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
            title="Dashboard"
          >
            <i className="fas fa-chart-line"></i>
            {sidebarOpen && <span>Dashboard</span>}
          </button>
          <button
            className={`nav-item ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
            title="My Bookings"
          >
            <i className="fas fa-calendar-alt"></i>
            {sidebarOpen && <span>My Bookings</span>}
          </button>
          <button
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
            title="Profile"
          >
            <i className="fas fa-user"></i>
            {sidebarOpen && <span>Profile</span>}
          </button>
          <button
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
            title="Settings"
          >
            <i className="fas fa-cog"></i>
            {sidebarOpen && <span>Settings</span>}
          </button>
          <button
            className="nav-item logout"
            onClick={handleLogout}
            title="Logout"
          >
            <i className="fas fa-sign-out-alt"></i>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </nav>

        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} title={sidebarOpen ? 'Collapse' : 'Expand'}>
          <i className={`fas fa-chevron-${sidebarOpen ? 'left' : 'right'}`}></i>
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {currentUser.name}!</h1>
            <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="header-actions">
            <button className="action-btn" title="Search">
              <i className="fas fa-search"></i>
            </button>
            <button className="action-btn notification-btn" title="Notifications">
              <i className="fas fa-bell"></i>
              {bookings?.length > 0 && <span className="notification-badge">{bookings.length}</span>}
            </button>
            <button className="btn-primary-sm" onClick={handleBookService}>
              <i className="fas fa-plus"></i> Book Service
            </button>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="tab-content">
            {/* Stats Cards */}
            <div className="stats-grid">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-card dashboard-stat" style={{ '--accent-color': stat.color }}>
                  <div className="stat-icon">
                    <i className={`fas fa-${stat.icon}`}></i>
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">{stat.label}</p>
                    <p className="stat-value">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Bookings */}
            <div className="bookings-section">
              <div className="section-header">
                <h2>Recent Bookings</h2>
                <button className="btn-outline-sm" onClick={handleBookService}>
                  <i className="fas fa-plus"></i> New Booking
                </button>
              </div>
              {recentBookings.length > 0 ? (
                <div className="bookings-table-wrapper">
                  <table className="bookings-table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Amount</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking) => (
                        <tr key={booking.id}>
                          <td><strong>{booking.service}</strong></td>
                          <td>{booking.date}</td>
                          <td>
                            <span className={`status-badge status-${booking.status?.toLowerCase()?.replace(' ', '-')}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td>${booking.price}</td>
                          <td>
                            <button className="action-btn-sm">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <p>No bookings yet. Start by booking a service!</p>
                  <button className="btn-primary" onClick={handleBookService}>Book Now</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>All Bookings</h2>
              <button className="btn-primary-sm" onClick={handleBookService}>
                <i className="fas fa-plus"></i> New Booking
              </button>
            </div>
            <div className="filter-buttons">
              <button className="filter-btn active">All</button>
              <button className="filter-btn">Upcoming</button>
              <button className="filter-btn">Completed</button>
              <button className="filter-btn">Cancelled</button>
            </div>
            {recentBookings.length > 0 ? (
              <div className="bookings-cards">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="booking-card">
                    <div className="booking-header">
                      <h3>{booking.service}</h3>
                      <span className={`status-badge status-${booking.status?.toLowerCase()?.replace(' ', '-')}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="booking-details">
                      <p><i className="fas fa-calendar"></i> {booking.date}</p>
                      <p><i className="fas fa-dollar-sign"></i> ${booking.price}</p>
                    </div>
                    <div className="booking-actions">
                      <button className="btn-outline">Reschedule</button>
                      <button className="btn-outline-danger">Cancel</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <i className="fas fa-calendar-times"></i>
                <p>No bookings found</p>
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="tab-content">
            <h2>Profile Information</h2>
            <div className="profile-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={currentUser.name || ''} disabled />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={currentUser.email || ''} disabled />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" placeholder="Enter phone number" defaultValue={currentUser.phone || ''} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea placeholder="Enter your address" rows="3" defaultValue={currentUser.address || ''}></textarea>
              </div>
              <button className="btn-primary">Save Changes</button>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="tab-content">
            <h2>Settings</h2>
            <div className="settings-group">
              <h3>Notifications</h3>
              <div className="setting-item">
                <div>
                  <p className="setting-label">Email Notifications</p>
                  <p className="setting-desc">Receive updates about your bookings</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div>
                  <p className="setting-label">Marketing Emails</p>
                  <p className="setting-desc">Receive special offers and promotions</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="settings-group">
              <h3>Security</h3>
              <div className="setting-item">
                <div>
                  <p className="setting-label">Change Password</p>
                  <p className="setting-desc">Update your password regularly</p>
                </div>
                <button className="btn-outline">Change</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
