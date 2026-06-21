import { useState } from 'react'
import CurvedHero from '../components/CurvedHero'
import Button from '../components/Button'
import '../styles/contact-new.css'

export default function ContactNew() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for contacting us! We will get back to you shortly.')
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
  }

  const contactMethods = [
    { icon: 'fa-phone', title: 'Call Us', detail: '+1 (555) 123-4567', link: 'tel:+15551234567' },
    { icon: 'fa-envelope', title: 'Email', detail: 'info@cleanpro.com', link: 'mailto:info@cleanpro.com' },
    { icon: 'fa-map-marker-alt', title: 'Address', detail: '123 Clean Street, City, ST 12345', link: '#' },
    { icon: 'fa-clock', title: 'Hours', detail: 'Mon-Sun 8AM-6PM', link: '#' },
  ]

  return (
    <main className="contact-page">
      <CurvedHero
        title="Get in Touch"
        subtitle="Have questions? Our friendly team is here to help. Contact us anytime."
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-mg68uYqZU6KbBNgDxMclg3AK8pn9wz.jpg"
        gradient="blue-to-cyan"
      />

      <section className="contact-methods" data-aos="fade-up">
        <div className="container">
          <div className="methods-grid">
            {contactMethods.map((method, idx) => (
              <a key={idx} href={method.link} className="method-card" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="method-icon">
                  <i className={`fas ${method.icon}`}></i>
                </div>
                <h3>{method.title}</h3>
                <p>{method.detail}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">
          <div className="form-wrapper">
            <div className="form-header" data-aos="fade-up">
              <h2>Send us a Message</h2>
              <p>We&apos;ll respond within 24 hours</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form" data-aos="fade-up">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="service">Service Interested</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="office">Office Cleaning</option>
                  <option value="carpet">Carpet Cleaning</option>
                  <option value="floor">Floor Polishing</option>
                  <option value="industrial">Industrial Cleaning</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us more about your needs..."
                  rows="6"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="lg" className="btn-block">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      <section className="faq-quick">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Common Questions</h2>
          </div>

          <div className="faq-grid">
            {[
              { q: 'How quickly can you respond?', a: 'We respond to all inquiries within 24 hours.' },
              { q: 'Do you offer same-day service?', a: 'Yes! Emergency cleaning available 24/7.' },
              { q: 'Are your products safe?', a: 'All eco-friendly and family safe products.' },
              { q: 'What are your rates?', a: 'Competitive pricing with free quotes.' },
            ].map((faq, idx) => (
              <div key={idx} className="faq-item" data-aos="fade-up" data-aos-delay={idx * 80}>
                <h4><i className="fas fa-question-circle"></i> {faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
