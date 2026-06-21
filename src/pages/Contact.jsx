import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AOS from 'aos'
import '../styles/pages.css'

// Mock API function if needed
const contacts = {
  create: async (data) => {
    console.log('Contact form submitted:', data)
    return Promise.resolve({ id: 1, ...data })
  }
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await contacts.create(formData)
      setMessage('Message sent successfully!')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setMessage('Failed to send message. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="contact-page">
      <section className="contact-hero" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="hero-overlay"></div>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1>Get In Touch</h1>
            <p>We&apos;d love to hear from you. Send us a message!</p>
          </motion.div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <motion.form
              className="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2>Send us a Message</h2>
              {message && <div style={{ padding: '12px', marginBottom: '20px', borderRadius: '8px', background: message.includes('successfully') ? '#d4edda' : '#f8d7da', color: message.includes('successfully') ? '#155724' : '#721c24' }}>{message}</div>}
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </motion.form>

            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="info-box" data-aos="fade-up">
                <span className="info-icon">☎️</span>
                <h3>Call Us</h3>
                <p>+1 (555) 123-4567<br />Mon - Fri: 8AM - 6PM</p>
              </div>
              <div className="info-box" data-aos="fade-up" data-aos-delay="100">
                <span className="info-icon">✉️</span>
                <h3>Email Us</h3>
                <p>info@cleanpro.com<br />support@cleanpro.com</p>
              </div>
              <div className="info-box" data-aos="fade-up" data-aos-delay="200">
                <span className="info-icon">📍</span>
                <h3>Visit Us</h3>
                <p>123 Clean Street<br />New York, NY 10001</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
