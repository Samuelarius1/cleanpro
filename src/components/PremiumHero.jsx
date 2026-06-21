import { useState, useEffect } from 'react'
import '../styles/premium-hero.css'

export default function PremiumHero({ title, subtitle, cta, image, variant = 'default' }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const parallaxX = (mousePosition.x - window.innerWidth / 2) * 0.02
  const parallaxY = (mousePosition.y - window.innerHeight / 2) * 0.02
  const scrollParallax = scrollY * 0.5

  return (
    <section className={`premium-hero ${variant}`}>
      <div className="hero-background">
        <div className="hero-curve"></div>
      </div>

      <div className="container">
        <div className="hero-content flex flex-between">
          <div className="hero-text animate-fade" style={{ animationDelay: '0.2s' }}>
            <p className="text-lead">Premium Cleaning Solutions</p>
            <h1 className="display-font">{title}</h1>
            <p className="text-large mt">{subtitle}</p>
            
            <div className="hero-ctas">
              <button className="btn btn-primary">
                <i className="fas fa-calendar-check"></i> Book Now
              </button>
              <button className="btn btn-secondary">
                <i className="fas fa-play-circle"></i> Watch Demo
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">5000+</span>
                <span>Happy Clients</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">98%</span>
                <span>Satisfaction</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span>Years Experience</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="floating-container">
              {/* Curved SVG Background */}
              <svg className="hero-curve-svg" viewBox="0 0 400 500" preserveAspectRatio="none">
                <path d="M0,100 Q100,50 200,100 T400,100 L400,500 L0,500 Z" fill="rgba(233, 30, 99, 0.1)" />
                <path d="M0,200 Q100,150 200,200 T400,200 L400,500 L0,500 Z" fill="rgba(15, 58, 125, 0.05)" />
              </svg>

              {/* Main Image */}
              <div 
                className="floating-image main-image"
                style={{
                  transform: `translate(${parallaxX}px, calc(${parallaxY}px - ${scrollParallax}px))`,
                }}
              >
                <img src={image || "https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=500&h=600&fit=crop"} alt="Professional cleaning" />
              </div>

              {/* Accent Shape 1 */}
              <div 
                className="shape shape-1"
                style={{
                  transform: `translate(${parallaxX * 0.5}px, calc(${parallaxY * 0.5}px - ${scrollParallax * 0.3}px))`,
                }}
              ></div>

              {/* Accent Shape 2 */}
              <div 
                className="shape shape-2"
                style={{
                  transform: `translate(${parallaxX * 1.5}px, calc(${parallaxY * 1.5}px - ${scrollParallax * 0.7}px))`,
                }}
              ></div>

              {/* Badge */}
              <div className="hero-badge">
                <i className="fas fa-check-circle"></i>
                <span>Trusted Partner</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  )
}
