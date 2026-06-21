import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import CountingStats from '../components/CountingStats'
import '../styles/homepage.css'

export default function PremiumHome() {
  return (
    <main className="homepage">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content" data-aos="fade-right">
            <span className="hero-label">PROFESSIONAL CLEANING SERVICES</span>
            <h1>A Cleaner Space,<br /><span className="text-pink">A Better Place</span></h1>
            <p>We provide top-quality cleaning services for homes, offices, and commercial spaces. Experience spotless cleanliness with our trusted professionals.</p>
            
            <div className="hero-benefits">
              <div className="benefit-item">
                <span className="checkmark">✓</span>
                <span>Satisfaction Guaranteed</span>
              </div>
              <div className="benefit-item">
                <span className="checkmark">✓</span>
                <span>Trained Professionals</span>
              </div>
              <div className="benefit-item">
                <span className="checkmark">✓</span>
                <span>Eco-Friendly Products</span>
              </div>
            </div>

            <div className="hero-cta">
              <Link to="/services" className="btn btn-primary">Our Services</Link>
              <Link to="/book-service" className="btn btn-secondary">Book a Service</Link>
            </div>
          </div>

          <div className="hero-image" data-aos="fade-left">
            <img src="/cleaner-hero.jpg" alt="Professional cleaner" />
            <div className="floating-badge">
              <span>10+</span>
              <p>Years Of Experience</p>
            </div>
          </div>
        </div>

        {/* Curved SVG divider */}
        <svg className="wave-divider" viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0,50 Q 300,0 600,50 T 1200,50 L 1200,120 L 0,120 Z" fill="var(--light-gray)"></path>
        </svg>
      </section>

      {/* STATS SECTION */}
      <CountingStats />

      {/* SERVICES SECTION */}
      <section className="services">
        <div className="container">
          <div className="section-header">
            <span className="label">WHAT WE OFFER</span>
            <h2>Our Cleaning Services</h2>
            <p>Professional cleaning solution tailored to your needs.</p>
          </div>

          <div className="services-grid">
            {[
              { icon: 'fa-home', name: 'Home Cleaning', desc: 'Keep your home fresh and comfortable.' },
              { icon: 'fa-building', name: 'Office Cleaning', desc: 'A clean office for a productive environment.' },
              { icon: 'fa-broom', name: 'Deep Cleaning', desc: 'Thorough cleaning for a healthier space.' },
              { icon: 'fa-shoe-prints', name: 'Carpet Cleaning', desc: 'Remove dirt and stains effortlessly.' },
              { icon: 'fa-window-maximize', name: 'Window Cleaning', desc: 'Seamless windows for a brighter view.' },
              { icon: 'fa-industry', name: 'Commercial Cleaning', desc: 'Reliable cleaning for commercial spaces.' }
            ].map((service, idx) => (
              <Link key={idx} to="/services" className="service-card" data-aos="fade-up">
                <div className="service-icon-wrapper">
                  <i className={`fas ${service.icon}`}></i>
                </div>
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
                <span className="learn-more">Learn More <i className="fas fa-arrow-right"></i></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="why-choose">
        <div className="container">
          <div className="why-grid">
            <div className="why-image">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-aSuLkuBWpY3L22hBmSyGdg9NU7JPYE.png" alt="Professional cleaner" />
              <div className="badge">100%<br/>Satisfaction<br/>Guaranteed</div>
            </div>

            <div className="why-content">
              <span className="label">WHY CHOOSE US</span>
              <h2>We Make Cleaning<span className="text-pink"> Simple & Reliable</span></h2>
              <p>We are committed to delivering exceptional cleaning services with attention to detail, reliability, and care.</p>

              <div className="benefits-list">
                <div className="benefit" data-aos="fade-up" data-aos-delay="0">
                  <i className="fas fa-user-check benefit-icon"></i>
                  <div>
                    <h4>Trained & Verified Cleaners</h4>
                    <p>Our professionals are trained and background checked.</p>
                  </div>
                </div>
                <div className="benefit" data-aos="fade-up" data-aos-delay="100">
                  <i className="fas fa-leaf benefit-icon"></i>
                  <div>
                    <h4>Eco-Friendly Products</h4>
                    <p>Safe for your family, pets, and the environment.</p>
                  </div>
                </div>
                <div className="benefit" data-aos="fade-up" data-aos-delay="200">
                  <i className="fas fa-dollar-sign benefit-icon"></i>
                  <div>
                    <h4>Affordable Pricing</h4>
                    <p>Quality cleaning at competitive prices.</p>
                  </div>
                </div>
                <div className="benefit" data-aos="fade-up" data-aos-delay="300">
                  <i className="fas fa-clock benefit-icon"></i>
                  <div>
                    <h4>Flexible Scheduling</h4>
                    <p>Book services at your convenience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="process">
        <div className="container">
          <div className="section-header">
            <span className="label">OUR PROCESS</span>
            <h2>Our Simple Cleaning Process</h2>
          </div>

          <div className="process-grid">
            {[
              { icon: 'fa-calendar-check', step: 'Book Online', desc: 'Choose your service and schedule online.' },
              { icon: 'fa-check-circle', step: 'We Confirm', desc: 'We confirm your booking and requirements.' },
              { icon: 'fa-users', step: 'We Clean', desc: 'Our team arrives on time and gets to work.' },
              { icon: 'fa-smile', step: 'You Relax', desc: 'Enjoy a clean & healthy space.' }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="process-item"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <div className="process-icon">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <h4>0{idx + 1}. {item.step}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES SECTION */}
      <section className="industries">
        <div className="container">
          <div className="section-header">
            <span className="label">WHO WE SERVE</span>
            <h2>Industries We Serve</h2>
            <p>Professional cleaning solutions across diverse sectors</p>
          </div>

          <div className="industries-grid">
            {[
              { icon: 'fa-home', title: 'Residential', desc: 'Homes and apartments' },
              { icon: 'fa-building', title: 'Commercial', desc: 'Offices and corporate spaces' },
              { icon: 'fa-school', title: 'Education', desc: 'Schools and universities' },
              { icon: 'fa-hospital', title: 'Healthcare', desc: 'Hospitals and clinics' },
              { icon: 'fa-hotel', title: 'Hospitality', desc: 'Hotels and restaurants' },
              { icon: 'fa-industry', title: 'Industrial', desc: 'Factories and warehouses' }
            ].map((industry, idx) => (
              <div 
                key={idx} 
                className="industry-card"
                data-aos="fade-up"
                data-aos-delay={idx * 80}
              >
                <i className={`fas ${industry.icon} industry-icon`}></i>
                <h4>{industry.title}</h4>
                <p>{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS SECTION */}
      <section className="service-areas">
        <div className="container">
          <div className="section-header">
            <span className="label">SERVICE COVERAGE</span>
            <h2>Areas We Serve</h2>
          </div>

          <div className="areas-grid">
            {['Kampala', 'Ntinda', 'Najjera', 'Kyaliwajjala', 'Mukono', 'Gayaza', 'Kira', 'Namugongo'].map((area, idx) => (
              <div key={idx} className="area-item">
                <i className="fas fa-map-marker-alt"></i>
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUARANTEES SECTION */}
      <section className="guarantees">
        <div className="container">
          <div className="section-header">
            <span className="label">OUR PROMISES</span>
            <h2>Why Customers Trust Us</h2>
          </div>

          <div className="guarantees-grid">
            {[
              { icon: 'fas fa-handshake', title: '100% Satisfaction', desc: 'Guaranteed or your money back' },
              { icon: 'fas fa-clock', title: '30-Min Response', desc: 'Quick response to all inquiries' },
              { icon: 'fas fa-certificate', title: 'Fully Insured', desc: 'Complete coverage for peace of mind' },
              { icon: 'fas fa-shield-alt', title: 'Background Checked', desc: 'Professional and trustworthy team' }
            ].map((guarantee, idx) => (
              <div 
                key={idx} 
                className="guarantee-card"
                data-aos="fade-up"
                data-aos-delay={idx * 80}
              >
                <i className={guarantee.icon}></i>
                <h4>{guarantee.title}</h4>
                <p>{guarantee.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="label">WHAT CUSTOMERS SAY</span>
            <h2>Client Testimonials</h2>
          </div>

          <div className="testimonials-grid">
            {[
              { name: 'John Smith', role: 'Homeowner', text: 'Amazing service! The team was professional and thorough.', rating: 5 },
              { name: 'Sarah Johnson', role: 'Office Manager', text: 'Our office has never looked better. Highly recommended!', rating: 5 },
              { name: 'Mike Davis', role: 'Restaurant Owner', text: 'Best cleaning service in town. Very reliable.', rating: 5 }
            ].map((testimonial, idx) => (
              <div 
                key={idx} 
                className="testimonial-card"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <div className="testimonial-rating">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <p className="author-name">{testimonial.name}</p>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMERGENCY SECTION */}
      <section className="emergency" data-aos="zoom-in">
        <div className="container">
          <div className="emergency-content">
            <i className="fas fa-phone emergency-icon"></i>
            <h2>Need Immediate Cleaning?</h2>
            <p>We are available 24/7 for emergency cleaning services.</p>
            <Link to="/contact" className="btn btn-primary">Contact Us Now</Link>
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section className="partners">
        <div className="container">
          <h3>Our Trusted Partners</h3>
          <div className="partners-grid">
            {['KARCHER', 'Diversey', 'ECOLAB', '3M', 'TORK', 'Rubbermaid', 'Nilfisk'].map((partner, idx) => (
              <div key={idx} className="partner-logo">
                <p>{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
