import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/premium-auth.css'

export default function PremiumAuth() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '', name: '', phone: '' })
  const navigate = useNavigate()

  // Demo credentials
  const ADMIN_EMAIL = 'admin@cleanpro.com'
  const ADMIN_PASSWORD = 'Admin@123'
  const CUSTOMER_EMAIL = 'customer@cleanpro.com'
  const CUSTOMER_PASSWORD = 'Customer@123'

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (isLogin) {
      if (formData.email === ADMIN_EMAIL && formData.password === ADMIN_PASSWORD) {
        localStorage.setItem('user', JSON.stringify({ role: 'admin', email: formData.email }))
        navigate('/admin')
      } else if (formData.email === CUSTOMER_EMAIL && formData.password === CUSTOMER_PASSWORD) {
        localStorage.setItem('user', JSON.stringify({ role: 'customer', email: formData.email }))
        navigate('/dashboard')
      } else {
        alert('Invalid credentials. Try:\n\nAdmin:\nadmin@cleanpro.com / Admin@123\n\nCustomer:\ncustomer@cleanpro.com / Customer@123')
      }
    } else {
      localStorage.setItem('user', JSON.stringify({ role: 'customer', email: formData.email }))
      navigate('/dashboard')
    }
  }

  const autofillAdmin = () => {
    setFormData({ ...formData, email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
  }

  const autofillCustomer = () => {
    setFormData({ ...formData, email: CUSTOMER_EMAIL, password: CUSTOMER_PASSWORD })
  }

  return (
    <div className="premium-auth">
      <div className="auth-container">
        {/* Left Panel */}
        <div className="auth-panel auth-visual">
          <div className="auth-visual-content">
            <div className="auth-logo">
              <i className="fas fa-sparkles"></i>
            </div>
            <h1>CleanPro</h1>
            <p>Professional Cleaning Solutions</p>
            <div className="auth-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Easy Booking</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Expert Team</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Guaranteed Quality</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="auth-panel auth-form-panel">
          <div className="auth-form-container">
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="auth-subtitle">
              {isLogin ? 'Sign in to manage your bookings' : 'Join CleanPro today'}
            </p>

            {/* Demo Credentials */}
            {isLogin && (
              <div className="demo-credentials">
                <h4>Demo Accounts:</h4>
                <button type="button" className="demo-btn" onClick={autofillAdmin}>
                  <i className="fas fa-user-shield"></i> Admin Account
                </button>
                <button type="button" className="demo-btn" onClick={autofillCustomer}>
                  <i className="fas fa-user"></i> Customer Account
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`fas fa-eye${showPassword ? '-slash' : ''}`}></i>
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="form-remember">
                  <label>
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#forgot">Forgot password?</a>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <button className="btn btn-secondary btn-lg" style={{ width: '100%' }}>
              <i className="fab fa-google"></i> Continue with Google
            </button>

            <div className="auth-switch">
              <p>
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="auth-switch-btn"
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>

            <div className="auth-footer">
              <p>
                By continuing, you agree to our
                <a href="/terms-of-service"> Terms of Service</a> and
                <a href="/privacy-policy"> Privacy Policy</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
