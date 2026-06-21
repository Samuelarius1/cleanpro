import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import '../styles/auth.css'

export default function Auth() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login } = useApp()
  const [tab, setTab] = useState(searchParams.get('tab') === 'signup' ? 'signup' : 'login')
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (!formData.email || !formData.password) {
        setError('Please fill in all fields')
        setLoading(false)
        return
      }

      // Mock login
      const email = String(formData.email || '')
      const user = {
        id: '1',
        name: email.split('@')[0] || 'User',
        email: email,
        avatar: email.charAt(0).toUpperCase() || 'U',
        role: email.indexOf('admin') > -1 ? 'admin' : 'customer'
      }

      login(user)
      setTimeout(() => {
        navigate('/dashboard')
        setLoading(false)
      }, 500)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields')
        setLoading(false)
        return
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        setLoading(false)
        return
      }

      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters')
        setLoading(false)
        return
      }

      // Mock signup
      const user = {
        id: Math.random().toString(),
        name: formData.name,
        email: formData.email,
        avatar: formData.name.charAt(0).toUpperCase(),
        role: 'customer'
      }

      login(user)
      setTimeout(() => {
        navigate('/dashboard')
        setLoading(false)
      }, 500)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Image */}
        <div className="auth-image-section">
          <div className="auth-image-overlay"></div>
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cleaning-lady-2-Y8QF2y8XQpKR4J3M5N6O7P8Q9R0S1T.jpg"
            alt="Professional cleaning"
            className="auth-image"
          />
          <div className="auth-image-content">
            <h1>Welcome to CleanPro</h1>
            <p>Professional cleaning services for a cleaner tomorrow</p>
            <div className="auth-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Professional Team</span>
              </div>
              <div className="feature">
                <i className="fas fa-star"></i>
                <span>5-Star Service</span>
              </div>
              <div className="feature">
                <i className="fas fa-shield-alt"></i>
                <span>100% Guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-section">
          <div className="auth-form-wrapper">
            <div className="auth-header">
              <h2>{tab === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
              <p>{tab === 'login' ? 'Sign in to your account' : 'Join us today'}</p>
            </div>

            {/* Tabs */}
            <div className="auth-tabs">
              <button 
                className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
                onClick={() => { setTab('login'); setError(''); setFormData({ name: '', email: '', password: '', confirmPassword: '' }); }}
              >
                <i className="fas fa-sign-in-alt"></i>
                Login
              </button>
              <button 
                className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
                onClick={() => { setTab('signup'); setError(''); setFormData({ name: '', email: '', password: '', confirmPassword: '' }); }}
              >
                <i className="fas fa-user-plus"></i>
                Sign Up
              </button>
            </div>

            {error && <div className="auth-error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

            {/* Login Form */}
            {tab === 'login' && (
              <form onSubmit={handleLogin} className="auth-form">
                <div className="form-group">
                  <label><i className="fas fa-envelope"></i> Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="admin@cleanpro.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label><i className="fas fa-lock"></i> Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="forgot-password">Forgot password?</a>
                </div>

                <button type="submit" className="auth-submit" disabled={loading}>
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Signing in...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sign-in-alt"></i>
                      Sign In
                    </>
                  )}
                </button>

                <div className="auth-divider">
                  <span>or</span>
                </div>

                <button type="button" className="social-btn google">
                  <i className="fab fa-google"></i>
                  Continue with Google
                </button>
              </form>
            )}

            {/* Signup Form */}
            {tab === 'signup' && (
              <form onSubmit={handleSignup} className="auth-form">
                <div className="form-group">
                  <label><i className="fas fa-user"></i> Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label><i className="fas fa-envelope"></i> Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label><i className="fas fa-lock"></i> Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label><i className="fas fa-lock"></i> Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <label className="terms">
                  <input type="checkbox" required />
                  <span>I agree to the Terms & Conditions</span>
                </label>

                <button type="submit" className="auth-submit" disabled={loading}>
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Creating account...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-user-plus"></i>
                      Create Account
                    </>
                  )}
                </button>

                <div className="auth-divider">
                  <span>or</span>
                </div>

                <button type="button" className="social-btn google">
                  <i className="fab fa-google"></i>
                  Sign up with Google
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
