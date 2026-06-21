import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import '../../styles/modern-auth.css'

export default function ModernLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useApp()

  const images = [
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/41df1d25cd9d6b931b40af70c6f863b3-sKCd4HOiYYSiAskdobnrIFKvGmpkj2.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5767cfb40ec86d14e8004eca22c3677a-QppUCCNgEykw0bc8XOjXUolXkd0MHA.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/850753cb39daa47c83f046557e1a64c1-LrgAd5NqouzFL24aU1Uuz0EWF1ymf6.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c241134e94ed57d613c8bbc5ea0bd8d4-IpiJ6iNYTGHQeVLChZyFCetS.jpg',
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!email || !password) {
        throw new Error('Please fill in all fields')
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Please enter a valid email')
      }

      // Simulate login
      const userData = {
        id: Date.now(),
        email,
        name: email.split('@')[0],
        role: 'user',
        createdAt: new Date().toISOString(),
      }

      login(userData)
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true')
        localStorage.setItem('rememberEmail', email)
      }

      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modern-auth-container">
      {/* Image Carousel Side */}
      <div className="auth-image-side">
        <img
          src={images[currentImageIndex]}
          alt="Cleaning service"
          className="auth-carousel-image"
        />
        <div className="carousel-dots">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`dot ${idx === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(idx)}
            />
          ))}
        </div>
        <div className="auth-side-content">
          <h2>Welcome Back to CleanPro</h2>
          <p>Your trusted cleaning services platform</p>
        </div>
      </div>

      {/* Form Side */}
      <div className="auth-form-side">
        <div className="auth-form-wrapper">
          <div className="auth-header">
            <h1>Sign In</h1>
            <p>Access your cleaning dashboard</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="form-input"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-password">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="auth-submit-btn"
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Signing in...
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <i className="fas fa-arrow-right"></i>
                </>
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>New to CleanPro?</span>
          </div>

          <Link to="/register" className="auth-switch-link">
            Create an account
          </Link>

          <div className="auth-footer">
            <p>By signing in, you agree to our <Link to="/terms-of-service">Terms of Service</Link> and <Link to="/privacy-policy">Privacy Policy</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
