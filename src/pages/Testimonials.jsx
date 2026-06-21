import { useEffect } from 'react'
import { motion } from 'framer-motion'
import AOS from 'aos'
import { FaStar } from 'react-icons/fa'
import '../styles/pages.css'

export default function Testimonials() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const testimonials = [
    { name: 'Sarah Johnson', service: 'Home Cleaning', rating: 5, comment: 'Exceptional service! My home has never been cleaner. Highly recommend CleanPro!', avatar: '👩‍💼' },
    { name: 'Michael Brown', service: 'Office Cleaning', rating: 5, comment: 'Professional team, punctual, and thorough. Our office looks amazing!', avatar: '👨‍💼' },
    { name: 'Emma Wilson', service: 'Deep Cleaning', rating: 5, comment: 'The attention to detail is incredible. Worth every penny!', avatar: '👩‍🦰' },
    { name: 'David Martinez', service: 'Carpet Cleaning', rating: 5, comment: 'Best cleaning service I\'ve used. Very professional and reliable.', avatar: '👨‍⚕️' },
    { name: 'Lisa Anderson', service: 'Window Cleaning', rating: 5, comment: 'Crystal clear windows! They did an amazing job on both inside and outside.', avatar: '👩‍🍳' },
    { name: 'James Taylor', service: 'Commercial Cleaning', rating: 5, comment: 'Outstanding service for our warehouse. Highly efficient and professional team.', avatar: '👨‍🎓' },
  ]

  return (
    <div className="testimonials-page">
      <section className="testimonials-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1>What Our Clients Say</h1>
            <p>Real stories from satisfied customers</p>
          </motion.div>
        </div>
      </section>

      <section className="testimonials-grid-section">
        <div className="container">
          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                className="full-testimonial"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                whileHover={{ y: -10 }}
              >
                <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', alignItems: 'center' }}>
                  <div style={{ fontSize: '48px' }}>{testimonial.avatar}</div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>{testimonial.name}</h3>
                    <p style={{ margin: '5px 0 0 0', color: 'var(--primary-dark-pink)', fontSize: '13px' }}>{testimonial.service}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} style={{ color: '#FFC107' }} />
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', color: 'var(--text-dark)' }}>"{testimonial.comment}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
