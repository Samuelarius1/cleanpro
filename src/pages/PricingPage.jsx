import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import AOS from 'aos'
import { Link } from 'react-router-dom'
import '../styles/pricing-page.css'

export default function PricingPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const plans = [
    {
      id: 1,
      name: 'Basic',
      price: 49,
      icon: 'fa-broom',
      description: 'Perfect for small apartments',
      features: [
        'One room cleaning',
        'Basic dusting & vacuuming',
        'Standard cleaning supplies',
        'Up to 2 hours',
        'Mon-Fri availability'
      ]
    },
    {
      id: 2,
      name: 'Standard',
      price: 99,
      icon: 'fa-sparkles',
      description: 'Most popular choice',
      featured: true,
      features: [
        'Full home cleaning',
        'Deep cleaning included',
        'Premium supplies',
        'Up to 4 hours',
        'Weekend availability',
        'Monthly discount (10%)',
        'Priority booking'
      ]
    },
    {
      id: 3,
      name: 'Premium',
      price: 149,
      icon: 'fa-crown',
      description: 'For premium results',
      features: [
        'Full home + extra services',
        'Deep cleaning + sanitization',
        'Eco-friendly supplies',
        'Up to 6 hours',
        'Anytime availability',
        'Monthly discount (20%)',
        'Priority booking',
        'Free window cleaning'
      ]
    },
    {
      id: 4,
      name: 'Enterprise',
      price: 'Custom',
      icon: 'fa-building',
      description: 'For commercial spaces',
      features: [
        'Custom cleaning plan',
        'Multiple locations',
        'Dedicated team',
        'Flexible scheduling',
        ' 24/7 availability',
        'Monthly discount (30%)',
        'VIP support',
        'Free quarterly deep clean'
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="pricing-page">
      {/* Hero Section */}
      <section className="pricing-hero" data-aos="fade-down">
        <h1>Transparent Pricing</h1>
        <p>Choose the perfect plan for your cleaning needs</p>
      </section>

      {/* Pricing Cards */}
      <section className="pricing-section">
        <motion.div 
          className="pricing-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {plans.map((plan) => (
            <motion.div 
              key={plan.id}
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
              variants={cardVariants}
              data-aos="fade-up"
              whileHover={{ y: -10 }}
            >
              <div className="card-header">
                <div className="plan-icon">
                  <i className={`fas ${plan.icon}`}></i>
                </div>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>

              <div className="card-price">
                {typeof plan.price === 'number' ? (
                  <>
                    <span className="currency">$</span>
                    <span className="amount">{plan.price}</span>
                    <span className="period">/month</span>
                  </>
                ) : (
                  <span className="amount-custom">{plan.price}</span>
                )}
              </div>

              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <i className="fas fa-check"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/book-service" className="cta-button">
                Get Started
                <i className="fas fa-arrow-right"></i>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Comparison Table */}
      <section className="comparison-section" data-aos="fade-up">
        <h2>Detailed Comparison</h2>
        <div className="table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Features</th>
                <th>Basic</th>
                <th>Standard</th>
                <th>Premium</th>
                <th>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Square Footage</td>
                <td>Up to 500 sqft</td>
                <td>Up to 2000 sqft</td>
                <td>Up to 5000 sqft</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td>Frequency</td>
                <td>One-time</td>
                <td>Weekly/Monthly</td>
                <td>Weekly/Monthly/Custom</td>
                <td>Custom Schedule</td>
              </tr>
              <tr>
                <td>Deep Cleaning</td>
                <td><i className="fas fa-times"></i></td>
                <td><i className="fas fa-check"></i></td>
                <td><i className="fas fa-check"></i></td>
                <td><i className="fas fa-check"></i></td>
              </tr>
              <tr>
                <td>Sanitization</td>
                <td><i className="fas fa-times"></i></td>
                <td><i className="fas fa-times"></i></td>
                <td><i className="fas fa-check"></i></td>
                <td><i className="fas fa-check"></i></td>
              </tr>
              <tr>
                <td>Team Size</td>
                <td>1 person</td>
                <td>2 people</td>
                <td>3 people</td>
                <td>4+ people</td>
              </tr>
              <tr>
                <td>Support</td>
                <td>Email</td>
                <td>Email & Chat</td>
                <td>Phone & Chat</td>
                <td>24/7 Dedicated</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pricing-faq" data-aos="fade-up">
        <h2>Pricing FAQs</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4><i className="fas fa-question-circle"></i> Do prices include supplies?</h4>
            <p>Yes! All our cleaning supplies are included in the price. We use eco-friendly, hypoallergenic products.</p>
          </div>
          <div className="faq-item">
            <h4><i className="fas fa-question-circle"></i> Can I customize a plan?</h4>
            <p>Absolutely! Contact us for a custom quote tailored to your specific needs and budget.</p>
          </div>
          <div className="faq-item">
            <h4><i className="fas fa-question-circle"></i> Is there a cancellation fee?</h4>
            <p>No hidden fees! You can cancel anytime with 48 hours notice. No penalties.</p>
          </div>
          <div className="faq-item">
            <h4><i className="fas fa-question-circle"></i> Do you offer discounts for long-term contracts?</h4>
            <p>Yes! We offer 10-30% discounts for monthly recurring services. The longer you commit, the more you save.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pricing-cta" data-aos="zoom-in">
        <h2>Ready to get started?</h2>
        <p>Book a service today and experience professional cleaning</p>
        <Link to="/book-service" className="cta-button-large">
          Book Now
          <i className="fas fa-arrow-right"></i>
        </Link>
      </section>
    </div>
  )
}
