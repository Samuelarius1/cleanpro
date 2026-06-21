import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/service-card.css'

export default function ServiceCard({ service, onBookClick }) {
  return (
    <div className="service-card">
      <div className="service-image-wrapper">
        <img src={service.image} alt={service.name} className="service-image" />
        <div className="service-overlay">
          <div className="service-category-badge">{service.subcategory || service.category}</div>
        </div>
      </div>

      <div className="service-content">
        <h3 className="service-name">{service.name}</h3>
        <p className="service-description">{service.description}</p>

        <div className="service-meta">
          <div className="meta-item">
            <i className="fas fa-clock"></i>
            <span>{service.duration}</span>
          </div>
          <div className="meta-item">
            <i className="fas fa-dollar-sign"></i>
            <span>{service.priceRange || `$${service.price}`}</span>
          </div>
        </div>

        <ul className="service-benefits">
          {service.benefits && service.benefits.slice(0, 3).map((benefit, idx) => (
            <li key={idx}>
              <i className="fas fa-check-circle"></i>
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <div className="service-actions">
        <button
          className="btn-book"
          onClick={() => onBookClick && onBookClick(service)}
        >
          <i className="fas fa-calendar-check"></i>
          Book Now
        </button>
        <Link to={`/services/${service.id}`} className="btn-details">
          Learn More
          <i className="fas fa-arrow-right"></i>
        </Link>
      </div>
    </div>
  )
}
