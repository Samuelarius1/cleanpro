import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AOS from 'aos'
import { useApp } from '../context/AppContext'
import ServiceCard from '../components/ServiceCard'
import '../styles/services-page.css'

export default function Services() {
  const { services, addNotification } = useApp()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [filteredServices, setFilteredServices] = useState(services)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [sortBy, setSortBy] = useState('name')

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  // Get unique categories
  const categories = ['all', ...new Set(services.map(s => s.category))]

  // Filter and search logic
  useEffect(() => {
    let filtered = services

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(s => s.category === selectedCategory)
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        (s.benefits && s.benefits.some(b => b.toLowerCase().includes(query)))
      )
    }

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    setFilteredServices(filtered)
  }, [services, selectedCategory, searchQuery, sortBy])

  const handleBookClick = (service) => {
    addNotification(`Starting booking for ${service.name}...`, 'info')
    navigate(`/book-service?serviceId=${service.id}`)
  }

  return (
    <div className="services-page">
      {/* Header Section */}
      <section className="services-header" data-aos="fade-up">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="header-content"
          >
            <h1>Our Premium Services</h1>
            <p>Complete cleaning solutions tailored to your needs</p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search Section */}
      <section className="services-controls">
        <div className="container">
          <div className="controls-wrapper">
            {/* Search Bar */}
            <div className="search-container">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="clear-search"
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <label>Category:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="filter-group">
              <label>Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="results-info">
            {filteredServices.length > 0 ? (
              <p>
                Showing <strong>{filteredServices.length}</strong> service{filteredServices.length !== 1 ? 's' : ''}
              </p>
            ) : (
              <p className="no-results">No services match your criteria</p>
            )}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          {filteredServices.length > 0 ? (
            <motion.div
              className="services-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
            >
              {filteredServices.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  data-aos="fade-up"
                >
                  <ServiceCard
                    service={service}
                    onBookClick={handleBookClick}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="empty-icon">
                <i className="fas fa-search"></i>
              </div>
              <h3>No Services Found</h3>
              <p>Try adjusting your search or filters to find what you're looking for.</p>
              <button
                className="btn-primary"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta" data-aos="fade-up">
        <div className="container">
          <div className="cta-content">
            <h2>Can't Find What You're Looking For?</h2>
            <p>Contact our team for custom cleaning solutions tailored to your specific needs.</p>
            <a href="/contact" className="btn-primary">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
