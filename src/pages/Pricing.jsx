import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AOS from 'aos'
import { FaCheckCircle } from 'react-icons/fa'
import '../styles/pricing.css'

export default function Pricing() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const plans = [
    {
      name: 'Basic',
      price: 79,
      description: 'Perfect for small spaces',
      features: ['2-3 hours service', 'Basic cleaning', 'Living areas', 'Bathrooms', 'Email support'],
    },
    {
      name: 'Professional',
      price: 129,
      description: 'Most popular plan',
      features: ['4-5 hours service', 'Deep cleaning', 'All areas', 'Carpet cleaning', 'Phone support', 'Monthly discounts'],
      popular: true,
    },
    {
      name: 'Premium',
      price: 199,
      description: 'Complete solution',
      features: ['6-8 hours service', 'Full deep clean', 'All areas + extras', 'Window cleaning', '24/7 support', 'Quarterly service'],
    },
  ]

  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1>Transparent Pricing</h1>
            <p>Choose the perfect plan for your needs</p>
          </motion.div>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="pricing-grid">
            {plans.map((plan, idx) => (
              <motion.div
                key={idx}
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                whileHover={{ y: -10 }}
              >
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="price">
                  <span className="amount">${plan.price}</span>
                  <span className="period">/service</span>
                </div>
                <Link to="/book-service" className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`}>
                  Get Started
                </Link>
                <div className="features">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="feature">
                      <FaCheckCircle /> {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
