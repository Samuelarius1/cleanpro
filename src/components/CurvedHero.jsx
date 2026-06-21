import React from 'react'
import '../styles/curved-hero.css'

export default function CurvedHero({ 
  title, 
  subtitle, 
  image, 
  ctaText, 
  ctaLink,
  gradient = 'pink-to-blue'
}) {
  return (
    <div className={`curved-hero curved-hero-${gradient}`}>
      <div className="curved-hero-container">
        <div className="curved-hero-content">
          <h1 className="curved-hero-title">{title}</h1>
          {subtitle && (
            <p className="curved-hero-subtitle">{subtitle}</p>
          )}
          {ctaText && ctaLink && (
            <a href={ctaLink} className="curved-hero-cta">
              {ctaText}
              <i className="fas fa-arrow-right"></i>
            </a>
          )}
        </div>
        
        {image && (
          <div className="curved-hero-image-wrapper">
            <img src={image} alt={title} className="curved-hero-image" />
          </div>
        )}
      </div>

      {/* Curved SVG divider */}
      <svg 
        className="curved-divider" 
        viewBox="0 0 1200 120" 
        preserveAspectRatio="none"
      >
        <path d="M0,40 Q300,80 600,40 T1200,40 L1200,120 L0,120 Z" 
              fill="currentColor"></path>
      </svg>
    </div>
  )
}
