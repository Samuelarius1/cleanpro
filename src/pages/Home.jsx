import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import CurvedHero from '../components/CurvedHero'
import ServiceCardWithImage from '../components/ServiceCardWithImage'
import Button from '../components/Button'
import '../styles/home.css'

export default function Home() {
  const [displayedStats, setDisplayedStats] = useState([
    { number: 0, label: 'Happy Clients', icon: 'fas fa-smile' },
    { number: 0, label: 'Projects Completed', icon: 'fas fa-check-double' },
    { number: 0, label: 'Satisfaction Rate %', icon: 'fas fa-star' },
    { number: 0, label: 'Years Experience', icon: 'fas fa-award' },
  ])

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 })
  }, [])

  // Animate counters when page loads
  useEffect(() => {
    const stats = [
      { number: 5000, label: 'Happy Clients' },
      { number: 15000, label: 'Projects Completed' },
      { number: 98, label: 'Satisfaction Rate %' },
      { number: 10, label: 'Years Experience' },
    ]

    stats.forEach((stat, index) => {
      let current = 0
      const increment = stat.number / 50
      const interval = setInterval(() => {
        current += increment
        if (current >= stat.number) {
          current = stat.number
          clearInterval(interval)
        }
        setDisplayedStats((prev) => {
          const updated = [...prev]
          updated[index].number = Math.floor(current)
          return updated
        })
      }, 30)
    })
  }, [])

  // Services with your uploaded images
  const services = [
    {
      id: 1,
      title: 'Office Cleaning',
      description: 'Professional office maintenance with attention to detail',
      features: ['All surfaces cleaned', 'Disinfection', 'Quick service'],
      price: 'From $89/visit',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/41df1d25cd9d6b931b40af70c6f863b3-sKCd4HOiYYSiAskdobnrIFKvGmpkj2.jpg',
      icon: 'fa-building',
      link: '/book-service',
      delay: 0,
    },
    {
      id: 2,
      title: 'Carpet Cleaning',
      description: 'Deep cleaning for carpets and upholstery',
      features: ['Stain removal', 'Odor control', 'Fabric safe'],
      price: 'From $125/room',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5767cfb40ec86d14e8004eca22c3677a-QppUCCNgEykw0bc8XOjXUolXkd0MHA.jpg',
      icon: 'fa-rug',
      link: '/book-service',
      delay: 100,
    },
    {
      id: 3,
      title: 'Floor Polishing',
      description: 'Professional floor cleaning and polishing services',
      features: ['High shine', 'Slip-resistant', 'Long lasting'],
      price: 'From $150/visit',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/850753cb39daa47c83f046557e1a64c1-LrgAd5NqouzFL24aU1Uuz0EWF1ymf6.jpg',
      icon: 'fa-sparkles',
      link: '/book-service',
      delay: 200,
    },
    {
      id: 4,
      title: 'Industrial Cleaning',
      description: 'Large-scale industrial facility cleaning',
      features: ['Heavy duty', 'Equipment cleaning', '24/7 available'],
      price: 'Custom quote',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c241134e94ed57d613c8bbc5ea0bd8d4-IpiJ6iNYTGHQaZdzTYeVLChZyFCetS.jpg',
      icon: 'fa-industry',
      link: '/book-service',
      delay: 300,
    },
    {
      id: 5,
      title: 'Desk Cleaning',
      description: 'Detail-oriented workspace sanitization',
      features: ['Disinfection', 'Dust-free', 'Eco-friendly'],
      price: 'From $45/desk',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/db4a3960af2b353891eabb1b207dcaab-wObFKTqaYzbs9bkzOnMjf7jcLQLt3i.jpg',
      icon: 'fa-laptop',
      link: '/book-service',
      delay: 400,
    },
    {
      id: 6,
      title: 'Supply Management',
      description: 'Cleaning supplies organization and management',
      features: ['Stock control', 'Ordering', 'Cost effective'],
      price: 'From $199/month',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-Bd1EenRQeYESirhL8ULHM6OUwwyiXM.jpg',
      icon: 'fa-box',
      link: '/book-service',
      delay: 500,
    },
  ]

  return (
    <main className="home-page">
      {/* Curved Hero Section */}
      <CurvedHero
        title="Professional Cleaning Excellence"
        subtitle="Transform your space with our premium cleaning services. Professional team, guaranteed satisfaction, competitive pricing."
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6e99d733b6b0524f3594b93e176be64d-TZF1xiHmUDd9rPfdoDLxSgergcfcKJ.jpg"
        ctaText="Book Now"
        ctaLink="/book-service"
        gradient="pink-to-blue"
      />

      {/* Stats Section */}
      <section className="stats-section" data-aos="fade-up">
        <div className="container">
          <div className="stats-grid">
            {displayedStats.map((stat, idx) => (
              <div key={idx} className="stat-card" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="stat-icon">
                  <i className={stat.icon}></i>
                </div>
                <div className="stat-number">{stat.number}+</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-showcase">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Premium Cleaning Services</h2>
            <p>Comprehensive solutions tailored to your needs</p>
          </div>

          <div className="services-showcase-grid">
            {services.map((service) => (
              <ServiceCardWithImage
                key={service.id}
                {...service}
              />
            ))}
          </div>

          <div className="section-footer" data-aos="fade-up">
            <Button to="/services" variant="primary" size="lg" icon="fa-arrow-right">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us" data-aos="fade-up">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose CleanPro?</h2>
            <p>Experience the difference of premium service</p>
          </div>

          <div className="why-grid">
            {[
              { icon: 'fa-users', title: 'Expert Team', desc: 'Trained and certified professionals' },
              { icon: 'fa-star', title: '100% Guaranteed', desc: 'Satisfaction guaranteed every time' },
              { icon: 'fa-leaf', title: 'Eco-Friendly', desc: 'Safe products for your family' },
              { icon: 'fa-headset', title: '24/7 Support', desc: 'Always here to help you' },
              { icon: 'fa-clock', title: 'Flexible Hours', desc: 'Schedule at your convenience' },
              { icon: 'fa-tag', title: 'Best Price', desc: 'Competitive rates, premium quality' },
            ].map((item, idx) => (
              <div key={idx} className="why-card" data-aos="fade-up" data-aos-delay={idx * 80}>
                <div className="why-icon">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section" data-aos="fade-up">
        <div className="container">
          <div className="section-header">
            <h2>What Clients Say</h2>
            <p>Real feedback from satisfied customers</p>
          </div>

          <div className="testimonials-grid">
            {[
              { name: 'Sarah Johnson', role: 'Homeowner', text: 'Best cleaning service I\&apos;ve used! Professional and thorough.', rating: 5 },
              { name: 'Michael Chen', role: 'Office Manager', text: 'Reliable, punctual, and excellent results every time!', rating: 5 },
              { name: 'Emma Davis', role: 'Business Owner', text: 'Outstanding service quality. Highly recommend CleanPro!', rating: 5 },
            ].map((testimonial, idx) => (
              <div key={idx} className="testimonial-card" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="testimonial-rating">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <p className="author-name">{testimonial.name}</p>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="emergency-cta">
        <div className="container">
          <div className="emergency-content" data-aos="zoom-in">
            <div className="emergency-icon">
              <i className="fas fa-phone"></i>
            </div>
            <h2>Need Immediate Cleaning?</h2>
            <p>Contact us for emergency cleaning services available 24/7</p>
            <div className="emergency-buttons">
              <Button to="/contact" variant="primary" size="lg" icon="fa-phone">
                Call Us Now
              </Button>
              <Button to="/book-service" variant="secondary" size="lg" icon="fa-calendar">
                Schedule Service
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Marquee */}
      <section className="partners-section" data-aos="fade-up">
        <div className="container">
          <p className="partners-label">Trusted by Leading Companies</p>
          <div className="partners-marquee">
            <div className="marquee-content">
              {[...Array(3)].map((_, set) => (
                <div key={set} className="marquee-items">
                  {['fa-briefcase', 'fa-building', 'fa-hospital', 'fa-hotel', 'fa-school', 'fa-industry'].map((icon, idx) => (
                    <div key={idx} className="marquee-item">
                      <i className={`fas ${icon}`}></i>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
