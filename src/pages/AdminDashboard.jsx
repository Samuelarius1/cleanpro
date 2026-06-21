import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { motion } from 'framer-motion'
import AOS from 'aos'
import '../styles/admin-dashboard.css'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { user, bookings, services, gallery, allUsers, contacts, getAnalytics, updateBookingStatus, logout, addNotification } = useApp()
  const [tab, setTab] = useState('overview')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user?.role !== 'admin') {
      addNotification('Admin access required', 'error')
      navigate('/login')
      return
    }
    AOS.init({ duration: 1000, once: true })
  }, [user, navigate, addNotification])

  const analytics = getAnalytics()

  const stats = [
    {
      label: 'Total Bookings',
      value: analytics.totalBookings,
      change: '+12.5%',
      icon: 'fas fa-calendar-check',
      color: 'blue',
    },
    {
      label: 'Total Revenue',
      value: `$${analytics.totalRevenue}`,
      change: '+8.3%',
      icon: 'fas fa-dollar-sign',
      color: 'green',
    },
    {
      label: 'Active Customers',
      value: analytics.totalCustomers,
      change: '+5.2%',
      icon: 'fas fa-users',
      color: 'cyan',
    },
    {
      label: 'Completion Rate',
      value: `${Math.round((analytics.completedBookings / (analytics.totalBookings || 1)) * 100)}%`,
      change: '+2.1%',
      icon: 'fas fa-check-circle',
      color: 'amber',
    },
  ]

  const handleStatusChange = (bookingId, newStatus) => {
    setLoading(true)
    try {
      updateBookingStatus(bookingId, newStatus)
      addNotification(`Booking status updated to ${newStatus}`, 'success')
    } catch (err) {
      addNotification('Failed to update booking', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="logo">CleanPro Admin</div>
          <div className="user-info">
            <div className="avatar">{user?.avatar}</div>
            <div>
              <h4>{user?.name}</h4>
              <p>Administrator</p>
            </div>
          </div>
        </div>

        <nav className="sidebar-menu">
          <button
            className={`menu-item ${tab === 'overview' ? 'active' : ''}`}
            onClick={() => setTab('overview')}
          >
            <i className="fas fa-chart-line"></i>
            <span>Dashboard</span>
          </button>
          <button
            className={`menu-item ${tab === 'bookings' ? 'active' : ''}`}
            onClick={() => setTab('bookings')}
          >
            <i className="fas fa-calendar-check"></i>
            <span>Bookings</span>
            {analytics.pendingBookings > 0 && (
              <span className="menu-badge">{analytics.pendingBookings}</span>
            )}
          </button>
          <button
            className={`menu-item ${tab === 'services' ? 'active' : ''}`}
            onClick={() => setTab('services')}
          >
            <i className="fas fa-concierge-bell"></i>
            <span>Services</span>
          </button>
          <button
            className={`menu-item ${tab === 'customers' ? 'active' : ''}`}
            onClick={() => setTab('customers')}
          >
            <i className="fas fa-users"></i>
            <span>Customers</span>
          </button>
          <button
            className={`menu-item ${tab === 'messages' ? 'active' : ''}`}
            onClick={() => setTab('messages')}
          >
            <i className="fas fa-envelope"></i>
            <span>Messages</span>
            {contacts.filter(c => c.status === 'new').length > 0 && (
              <span className="menu-badge">{contacts.filter(c => c.status === 'new').length}</span>
            )}
          </button>
        </nav>

        <button className="btn-logout" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Header */}
        <div className="admin-header" data-aos="fade-down">
          <h1>Admin Dashboard</h1>
          <p>Manage all aspects of your cleaning service business</p>
        </div>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tab-content"
          >
            {/* Stats Grid */}
            <div className="stats-grid">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="stat-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  data-aos="fade-up"
                >
                  <div className="stat-icon-wrapper">
                    <i className={`${stat.icon}`}></i>
                  </div>
                  <div className="stat-info">
                    <h4>{stat.label}</h4>
                    <p className="stat-value">{stat.value}</p>
                    <span className="stat-change">{stat.change} from last month</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Bookings */}
            <div className="content-section" data-aos="fade-up">
              <h2>Recent Bookings</h2>
              <div className="bookings-table-wrapper">
                {bookings.length > 0 ? (
                  <table className="bookings-table">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.slice(0, 5).map((booking) => (
                        <tr key={booking.id}>
                          <td>{booking.customerName}</td>
                          <td>{services.find(s => s.id === booking.serviceId)?.name}</td>
                          <td>{booking.date}</td>
                          <td>
                            <span className={`status-badge status-${booking.status}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td>${booking.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="empty-state">
                    <i className="fas fa-inbox"></i>
                    <p>No bookings yet</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Bookings Tab */}
        {tab === 'bookings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tab-content"
          >
            <h2>All Bookings ({bookings.length})</h2>
            <div className="bookings-table-wrapper">
              {bookings.length > 0 ? (
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Service</th>
                      <th>Date & Time</th>
                      <th>Status</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>#{booking.id}</td>
                        <td>{booking.customerName}</td>
                        <td>{services.find(s => s.id === booking.serviceId)?.name}</td>
                        <td>{booking.date} {booking.time}</td>
                        <td>
                          <span className={`status-badge status-${booking.status}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>${booking.price}</td>
                        <td>
                          <select
                            className="status-select"
                            value={booking.status}
                            onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                            disabled={loading}
                          >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <p>No bookings available</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Services Tab */}
        {tab === 'services' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tab-content"
          >
            <h2>Services ({services.length})</h2>
            <div className="services-list">
              {services.length > 0 ? (
                services.map((service) => (
                  <div key={service.id} className="service-item" data-aos="fade-up">
                    <div className="service-info">
                      <h4>{service.name}</h4>
                      <p>{service.description}</p>
                    </div>
                    <div className="service-meta">
                      <span className="category">{service.category}</span>
                      <span className="price">${service.price}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <p>No services available</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Customers Tab */}
        {tab === 'customers' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tab-content"
          >
            <h2>Customers ({allUsers.filter(u => u.role !== 'admin').length})</h2>
            <div className="customers-grid">
              {allUsers.filter(u => u.role !== 'admin').length > 0 ? (
                allUsers.filter(u => u.role !== 'admin').map((cust) => (
                  <div key={cust.id} className="customer-card" data-aos="fade-up">
                    <div className="customer-avatar">{cust.avatar}</div>
                    <h4>{cust.name}</h4>
                    <p>{cust.email}</p>
                    <p className="customer-meta">{cust.phone || 'No phone'}</p>
                    <div className="customer-bookings">
                      {bookings.filter(b => b.userId === cust.id).length} bookings
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <p>No customers yet</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Messages Tab */}
        {tab === 'messages' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="tab-content"
          >
            <h2>Contact Messages ({contacts.length})</h2>
            <div className="messages-list">
              {contacts.length > 0 ? (
                contacts.map((msg) => (
                  <div key={msg.id} className="message-item" data-aos="fade-up">
                    <div className="message-header">
                      <h4>{msg.name}</h4>
                      <span className={`msg-status status-${msg.status}`}>{msg.status}</span>
                    </div>
                    <p className="message-email">{msg.email}</p>
                    <p className="message-subject"><strong>{msg.subject}</strong></p>
                    <p className="message-content">{msg.message}</p>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <p>No messages</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  )
}
