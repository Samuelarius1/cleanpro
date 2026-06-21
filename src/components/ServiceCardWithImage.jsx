import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/service-card-image.css'

export default function ServiceCardWithImage({
  image,
  title,
  description,
  features,
  price,
  link,
  icon,
  delay = 0
}) {
  return (
    <div className="service-card-image" style={{ '--delay': `${delay}ms` }}>
      <div className="service-card-image-container">
        {/* Image Section */}
        <div className="service-card-image-section">
          <img src={image} alt={title} className="service-card-image-img" />
          <div className="service-card-image-overlay"></div>
          {icon && (
            <div className="service-card-image-icon">
              <i className={`fas ${icon}`}></i>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="service-card-image-content">
          <h3 className="service-card-image-title">{title}</h3>
          <p className="service-card-image-description">{description}</p>

          {features && features.length > 0 && (
            <ul className="service-card-image-features">
              {features.map((feature, idx) => (
                <li key={idx}>
                  <i className="fas fa-check"></i>
                  {feature}
                </li>
              ))}
            </ul>
          )}

          <div className="service-card-image-footer">
            {price && (
              <span className="service-card-image-price">{price}</span>
            )}
            {link && (
              <Link to={link} className="service-card-image-link">
                Learn More
                <i className="fas fa-arrow-right"></i>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
