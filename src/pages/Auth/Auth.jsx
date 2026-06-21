import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import API from '../../utils/api'
import '../../styles/auth.css'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [currentImage, setCurrentImage] = useState(0)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const authImages = [
    '/home-cleaning.png',
    '/office-cleaning.png',
    '/deep-cleaning.png'
  ]

  // Rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % authImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      let response
      if (isLogin) {
        response = await API.post('/api/auth/login', {
          email: formData.email,
          password: formData.password
        })
      } else {
        response = await API.post('/api/auth/register', {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          confirmPassword: formData.confirmPassword
        })
      }

      if (response.data.success) {
        localStorage.setItem('token', response.data.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.data.user))
        setMessage(response.data.message)
        
        setTimeout(() => {
          if (response.data.data.user.role === 'admin') {
            navigate('/admin')
          } else {
            navigate('/dashboard')
          }
        }, 1500)
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Image Side */}
        <motion.div 
          className="auth-image-side"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-wrapper">
            <motion.img
              key={currentImage}
              src={authImages[currentImage]}
              alt="CleanPro Service"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            />
            <div className="image-overlay">
              <h2>CleanPro</h2>
              <p>Professional Cleaning Services</p>
            </div>
          </div>
          
          {/* Image Indicators */}
          <div className="image-indicators">
            {authImages.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentImage ? 'active' : ''}`}
                onClick={() => setCurrentImage(index)}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Form Side */}
        <motion.div 
          className="auth-form-side"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="auth-form-container">
            <div className="form-header">
              <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
              <p>{isLogin ? 'Login to your account' : 'Join our cleaning family'}</p>
            </div>

            {message && (
              <motion.div
                className={`message ${message.includes('Error') || message.includes('error') ? 'error' : 'success'}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <i className={`fas ${message.includes('Error') || message.includes('error') ? 'fa-exclamation-circle' : 'fa-check-circle'}`}></i>
                {message}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <>
                  <div className="form-group">
                    <label htmlFor="name">
                      <i className="fas fa-user"></i>
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">
                      <i className="fas fa-phone"></i>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label htmlFor="email">
                  <i className="fas fa-envelope"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  <i className="fas fa-lock"></i>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="confirmPassword">
                    <i className="fas fa-lock"></i>
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Confirm your password"
                  />
                </div>
              )}

              <motion.button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    {isLogin ? 'Logging in...' : 'Creating Account...'}
                  </>
                ) : (
                  <>
                    <i className={`fas ${isLogin ? 'fa-sign-in-alt' : 'fa-user-plus'}`}></i>
                    {isLogin ? 'Login' : 'Register'}
                  </>
                )}
              </motion.button>
            </form>

            {/* Toggle Form */}
            <div className="form-toggle">
              <p>
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <motion.button
                  type="button"
                  className="toggle-btn"
                  onClick={() => {
                    setIsLogin(!isLogin)
                    setFormData({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
                    setMessage('')
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  {isLogin ? 'Register Here' : 'Login Here'}
                </motion.button>
              </p>
            </div>

            {/* Info Box */}
            <div className="auth-info">
              <i className="fas fa-lock-alt"></i>
              <p>
                {isLogin 
                  ? 'This area is exclusively for CleanPro team members and registered users.' 
                  : 'Register to manage your bookings and track service history.'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
