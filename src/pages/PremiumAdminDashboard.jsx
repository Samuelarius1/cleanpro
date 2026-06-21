import { useState } from 'react'
import '../styles/premium-dashboard.css'

export default function PremiumAdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [activeBooking, setActiveBooking] = useState(null)

  const dashboardStats = [
    { label: 'Total Bookings', value: '1,248', change: '+12.5%', icon: 'fas fa-calendar-check', color: 'blue' },
    { label: 'Revenue', value: '$45,230', change: '+8.3%', icon: 'fas fa-dollar-sign', color: 'green' },
    { label: 'Active Customers', value: '328', change: '+5.2%', icon: 'fas fa-users', color: 'pink' },
    { label: 'Completion Rate', value: '98.7%', change: '+2.1%', icon: 'fas fa-check-circle', color: 'blue' },
  ]

  const recentBookings = [
    { id: 1, customer: 'John Smith', service: 'Home Cleaning', date: '2024-01-15', status: 'Completed', amount: '$89' },
    { id: 2, customer: 'Sarah Johnson', service: 'Office Cleaning', date: '2024-01-14', status: 'In Progress', amount: '$150' },
    { id: 3, customer: 'Mike Davis', service: 'Deep Cleaning', date: '2024-01-13', status: 'Scheduled', amount: '$220' },
    { id: 4, customer: 'Emma Wilson', service: 'Window Cleaning', date: '2024-01-12', status: 'Completed', amount: '$65' },
    { id: 5, customer: 'Chris Brown', service: 'Carpet Cleaning', date: '2024-01-11', status: 'Pending Approval', amount: '$120' },
  ]

  const teamMembers = [
    { id: 1, name: 'Alex Martinez', role: 'Operations Manager', status: 'Active', avatar: 'AM' },
    { id: 2, name: 'Jessica Lee', role: 'Senior Cleaner', status: 'Active', avatar: 'JL' },
    { id: 3, name: 'David Thompson', role: 'Cleaner', status: 'On Leave', avatar: 'DT' },
    { id: 4, name: 'Lisa Anderson', role: 'Quality Control', status: 'Active', avatar: 'LA' },
  ]

  const getStatusColor = (status) => {
    const colors = {
      'Completed': 'green',
      'In Progress': 'blue',
      'Scheduled': 'orange',
      'Pending Approval': 'red',
      'Active': 'green',
      'On Leave': 'gray',
    }
    return colors[status] || 'gray'
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="container flex flex-between">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back! Here's your business overview</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-secondary btn-small">
              <i className="fas fa-bell"></i> Notifications
            </button>
            <button className="btn btn-primary btn-small">
              <i className="fas fa-plus"></i> New Booking
            </button>
          </div>
        </div>
      </div>

      <main className="dashboard-main container">
        {/* Stats Cards */}
        <div className="stats-cards">
          {dashboardStats.map((stat, idx) => (
            <div key={idx} className={`stat-card color-${stat.color}`}>
              <div className="stat-header flex flex-between">
                <h3>{stat.label}</h3>
                <i className={`${stat.icon} stat-icon-fa`}></i>
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-change positive">
                ↑ {stat.change} from last month
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="dashboard-tabs">
          <button 
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-chart-line"></i> Overview
          </button>
          <button 
            className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <i className="fas fa-calendar-alt"></i> Bookings
          </button>
          <button 
            className={`tab-button ${activeTab === 'team' ? 'active' : ''}`}
            onClick={() => setActiveTab('team')}
          >
            <i className="fas fa-users"></i> Team
          </button>
          <button 
            className={`tab-button ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <i className="fas fa-cog"></i> Settings
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <div className="content-grid">
                {/* Charts Section */}
                <div className="chart-container">
                  <h2>Booking Trends</h2>
                  <div className="chart-placeholder">
                    <span>📈</span>
                    <p>Interactive chart showing booking trends over time</p>
                  </div>
                </div>

                <div className="chart-container">
                  <h2>Revenue Overview</h2>
                  <div className="chart-placeholder">
                    <span>💹</span>
                    <p>Service-wise revenue breakdown</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-section">
              <div className="section-header flex flex-between">
                <h2>Recent Bookings</h2>
                <div className="filter-controls">
                  <select className="filter-select">
                    <option>All Status</option>
                    <option>Completed</option>
                    <option>In Progress</option>
                    <option>Scheduled</option>
                  </select>
                </div>
              </div>

              <div className="bookings-table">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Amount</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map(booking => (
                      <tr key={booking.id} className={`status-${getStatusColor(booking.status).toLowerCase()}`}>
                        <td className="customer-name">
                          <i className="fas fa-user-circle"></i> {booking.customer}
                        </td>
                        <td>{booking.service}</td>
                        <td>{booking.date}</td>
                        <td>
                          <span className={`status-badge status-${getStatusColor(booking.status).toLowerCase()}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="amount-col">{booking.amount}</td>
                        <td>
                          <button className="action-btn" onClick={() => setActiveBooking(booking)}>
                            <i className="fas fa-eye"></i> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="team-section">
              <div className="section-header">
                <h2>Team Members</h2>
              </div>

              <div className="team-grid">
                {teamMembers.map(member => (
                  <div key={member.id} className="team-card">
                    <div className="team-avatar">{member.avatar}</div>
                    <h3>{member.name}</h3>
                    <p className="team-role">{member.role}</p>
                    <div className={`team-status status-${getStatusColor(member.status).toLowerCase()}`}>
                      <span className="status-dot"></span>
                      {member.status}
                    </div>
                    <div className="team-actions">
                      <button className="btn btn-secondary btn-small">Edit</button>
                      <button className="btn btn-secondary btn-small">Message</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="settings-section">
              <div className="settings-grid">
                <div className="settings-group">
                  <h3>Business Settings</h3>
                  <div className="setting-item">
                    <label>Business Name</label>
                    <input type="text" placeholder="CleanPro" defaultValue="CleanPro" />
                  </div>
                  <div className="setting-item">
                    <label>Email</label>
                    <input type="email" placeholder="admin@cleanpro.com" defaultValue="admin@cleanpro.com" />
                  </div>
                  <div className="setting-item">
                    <label>Phone</label>
                    <input type="tel" placeholder="+1 (123) 456-7890" defaultValue="+1 (123) 456-7890" />
                  </div>
                </div>

                <div className="settings-group">
                  <h3>Security</h3>
                  <div className="setting-item">
                    <label>Current Password</label>
                    <input type="password" placeholder="••••••••" />
                  </div>
                  <div className="setting-item">
                    <label>New Password</label>
                    <input type="password" placeholder="••••••••" />
                  </div>
                  <div className="setting-item">
                    <label>Confirm Password</label>
                    <input type="password" placeholder="••••••••" />
                  </div>
                  <button className="btn btn-primary">Update Password</button>
                </div>

                <div className="settings-group">
                  <h3>Notifications</h3>
                  <div className="toggle-item">
                    <label>Email Notifications</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="toggle-item">
                    <label>SMS Alerts</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="toggle-item">
                    <label>Weekly Reports</label>
                    <input type="checkbox" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Booking Detail Modal */}
      {activeBooking && (
        <div className="modal-overlay" onClick={() => setActiveBooking(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveBooking(null)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Booking Details</h2>
            <div className="modal-body">
              <div className="detail-row">
                <span>Customer:</span>
                <strong>{activeBooking.customer}</strong>
              </div>
              <div className="detail-row">
                <span>Service:</span>
                <strong>{activeBooking.service}</strong>
              </div>
              <div className="detail-row">
                <span>Date:</span>
                <strong>{activeBooking.date}</strong>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <span className={`status-badge status-${getStatusColor(activeBooking.status).toLowerCase()}`}>
                  {activeBooking.status}
                </span>
              </div>
              <div className="detail-row">
                <span>Amount:</span>
                <strong>{activeBooking.amount}</strong>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary">Reject</button>
              <button className="btn btn-primary">Approve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
