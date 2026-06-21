import { useState, useEffect } from 'react'
import '../styles/image-carousel.css'

export default function ImageCarousel() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = [
    { src: '/hero-spray-cleaning.jpg', title: 'Professional Cleaning', desc: 'Expert cleaning services' },
    { src: '/office-team-cleaning.jpg', title: 'Team Cleaning', desc: 'Trained and certified staff' },
    { src: '/sanitization-gloves.jpg', title: 'Sanitization', desc: 'Health-focused cleaning' },
    { src: '/floor-polishing.jpg', title: 'Floor Care', desc: 'Deep floor maintenance' },
    { src: '/industrial-cleaning.jpg', title: 'Industrial', desc: 'Large-scale cleaning' },
    { src: '/desk-cleaning.jpg', title: 'Office', desc: 'Professional workspaces' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [images.length])

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  return (
    <div className="image-carousel">
      <div className="carousel-container">
        {/* Main Image */}
        <div className="carousel-main">
          <img
            src={images[currentImageIndex].src}
            alt={images[currentImageIndex].title}
            className="carousel-image"
          />
          <div className="carousel-overlay">
            <h3>{images[currentImageIndex].title}</h3>
            <p>{images[currentImageIndex].desc}</p>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="carousel-controls">
          <button onClick={handlePrevious} className="carousel-btn prev-btn" aria-label="Previous image">
            ←
          </button>
          <div className="carousel-dots">
            {images.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
          <button onClick={handleNext} className="carousel-btn next-btn" aria-label="Next image">
            →
          </button>
        </div>
      </div>
    </div>
  )
}
