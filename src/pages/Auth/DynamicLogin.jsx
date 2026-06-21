import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import '../../styles/auth.css'

export default function DynamicLogin() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (login(email, password)) {
        setTimeout(() => navigate('/dashboard'), 500)
      } else {
        setError('Invalid email or password')
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = () => {
    login('admin@cleanpro.com', 'password123')
    navigate('/admin')
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        {/* Image Carousel */}
        <div className="auth-carousel">
          <div className="carousel-item active">
            <img src="https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=600&h=800&fit=crop" alt="Cleaning 1" />
            <div className="carousel-overlay">
              <h2>Professional Cleaning Services</h2>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="auth-form-container">
          <div className="auth-form glass-effect">
            <h1>Welcome Back</h1>
            <p className="auth-subtitle">Sign in to your CleanPro account</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="form-input"
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`fas fa-eye${showPassword ? '-slash' : ''}`}></i>
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="/forgot-password" className="forgot-link">Forgot password?</a>
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="divider">OR</div>

            <button type="button" className="btn-demo" onClick={handleDemoLogin}>
              <i className="fas fa-key"></i> Try Admin Demo
            </button>

            <p className="auth-footer">
              Don&apos;t have an account? <a href="/auth?mode=register">Create one</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
