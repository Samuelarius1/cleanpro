import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import AOS from 'aos'
import { Link } from 'react-router-dom'
import '../styles/service-areas.css'

export default function ServiceAreasPage() {
  const [selectedArea, setSelectedArea] = useState(null)

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const areas = [
    {
      id: 1,
      name: 'Kampala',
      description: 'Central business district and residential areas',
      coverage: '100%',
      responseTime: '30 mins',
      available: true,
      services: 'Home, Office, Commercial'
    },
    {
      id: 2,
      name: 'Ntinda',
      description: 'Upscale residential neighborhood',
      coverage: '95%',
      responseTime: '45 mins',
      available: true,
      services: 'Home, Office, Deep Cleaning'
    },
    {
      id: 3,
      name: 'Kira',
      description: 'Growing commercial and residential hub',
      coverage: '90%',
      responseTime: '50 mins',
      available: true,
      services: 'Home, Commercial, Cleaning'
    },
    {
      id: 4,
      name: 'Kyaliwajjala',
      description: 'Suburban residential area',
      coverage: '85%',
      responseTime: '60 mins',
      available: true,
      services: 'Home, Deep Cleaning'
    },
    {
      id: 5,
      name: 'Namugongo',
      description: 'Industrial and commercial zone',
      coverage: '80%',
      responseTime: '55 mins',
      available: true,
      services: 'Commercial, Industrial'
    },
    {
      id: 6,
      name: 'Najjera',
      description: 'Residential suburban community',
      coverage: '75%',
      responseTime: '65 mins',
      available: true,
      services: 'Home, Cleaning'
    },
    {
      id: 7,
      name: 'Mukono',
      description: 'Neighboring town with growing services',
      coverage: '70%',
      responseTime: '90 mins',
      available: true,
      services: 'Home, Office'
    },
    {
      id: 8,
      name: 'Gayaza',
      description: 'Premium residential area',
      coverage: '80%',
      responseTime: '55 mins',
      available: true,
      services: 'Home, Premium Cleaning'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="service-areas-page">
      {/* Hero Section */}
      <section className="areas-hero" data-aos="fade-down">
        <h1>Service Coverage Areas</h1>
        <p>Find CleanPro services in your neighborhood</p>
      </section>

      {/* Map Section */}
      <section className="areas-map-section" data-aos="fade-up">
        <div className="map-container">
          <div className="map-placeholder">
            <i className="fas fa-map"></i>
            <p>Interactive Map - Coverage Areas Visualized</p>
          </div>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="areas-section">
        <div className="areas-header" data-aos="fade-up">
          <h2>Our Service Areas</h2>
          <p>Tap on any area to learn more about availability and services</p>
        </div>

        <motion.div 
          className="areas-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {areas.map((area) => (
            <motion.div
              key={area.id}
              className={`area-card ${selectedArea?.id === area.id ? 'selected' : ''}`}
              variants={cardVariants}
              onClick={() => setSelectedArea(selectedArea?.id === area.id ? null : area)}
              data-aos="fade-up"
              whileHover={{ y: -8 }}
            >
              <div className="area-header">
                <h3>{area.name}</h3>
                <span className={`status-badge ${area.available ? 'available' : 'unavailable'}`}>
                  <i className={`fas fa-${area.available ? 'check-circle' : 'times-circle'}`}></i>
                  {area.available ? 'Available' : 'Unavailable'}
                </span>
              </div>

              <p className="area-description">{area.description}</p>

              <div className="area-stats">
                <div className="stat">
                  <i className="fas fa-area-chart"></i>
                  <span>{area.coverage}</span>
                  <small>Coverage</small>
                </div>
                <div className="stat">
                  <i className="fas fa-clock"></i>
                  <span>{area.responseTime}</span>
                  <small>Response Time</small>
                </div>
              </div>

              {selectedArea?.id === area.id && (
                <motion.div 
                  className="area-details"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p><strong>Services Available:</strong> {area.services}</p>
                  <Link to="/book-service" className="book-btn">
                    <i className="fas fa-calendar-check"></i>
                    Book Service in {area.name}
                  </Link>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Expand Coverage Section */}
      <section className="coverage-expansion" data-aos="zoom-in">
        <h2>Expanding Our Coverage</h2>
        <p>We're constantly expanding to serve more areas. Check back soon for updates!</p>
        <div className="expansion-stats">
          <div className="stat-item">
            <h4>8</h4>
            <p>Current Areas</p>
          </div>
          <div className="stat-item">
            <h4>2000+</h4>
            <p>Happy Customers</p>
          </div>
          <div className="stat-item">
            <h4>10,000+</h4>
            <p>Services Completed</p>
          </div>
          <div className="stat-item">
            <h4>4.9/5</h4>
            <p>Average Rating</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="areas-cta" data-aos="fade-up">
        <h2>Ready to get your area cleaned?</h2>
        <p>Book a service today and see the CleanPro difference</p>
        <Link to="/book-service" className="cta-btn">
          <i className="fas fa-arrow-right"></i>
          Book Now
        </Link>
      </section>
    </div>
  )
}
