import { Link } from 'react-router-dom'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      {/* MARQUEE SECTION */}
      <div className="footer-marquee">
        <h4 className="marquee-title">Our Trusted Partners</h4>
        <div className="marquee-track">
          <div className="marquee-item">
            <i className="fas fa-star"></i>
            <span className="partner-name">KÄRCHER</span>
            <span className="partner-title">Leading Cleaning Equipment</span>
          </div>
          <div className="marquee-item">
            <i className="fas fa-check"></i>
            <span className="partner-name">Diversey</span>
            <span className="partner-title">Professional Chemicals</span>
          </div>
          <div className="marquee-item">
            <i className="fas fa-trophy"></i>
            <span className="partner-name">ECOLAB</span>
            <span className="partner-title">Sustainable Solutions</span>
          </div>
          <div className="marquee-item">
            <i className="fas fa-lock"></i>
            <span className="partner-name">3M</span>
            <span className="partner-title">Quality Supplies</span>
          </div>
          <div className="marquee-item">
            <i className="fas fa-award"></i>
            <span className="partner-name">TORK</span>
            <span className="partner-title">Hygiene Essentials</span>
          </div>
          <div className="marquee-item">
            <i className="fas fa-crown"></i>
            <span className="partner-name">Rubbermaid</span>
            <span className="partner-title">Storage Solutions</span>
          </div>
          <div className="marquee-item">
            <i className="fas fa-gem"></i>
            <span className="partner-name">Nilfisk</span>
            <span className="partner-title">Premium Vacuums</span>
          </div>
          {/* Repeat for infinite scroll */}
          <div className="marquee-item">
            <i className="fas fa-star"></i>
            <span className="partner-name">KÄRCHER</span>
            <span className="partner-title">Leading Cleaning Equipment</span>
          </div>
          <div className="marquee-item">
            <i className="fas fa-check"></i>
            <span className="partner-name">Diversey</span>
            <span className="partner-title">Professional Chemicals</span>
          </div>
        </div>
      </div>

      <div className="footer-container">
        {/* FOOTER CONTENT */}
        <div className="footer-content">
          {/* COLUMN 1 - ABOUT */}
          <div className="footer-column">
            <div className="footer-logo">
              <i className="fas fa-spa"></i>
              <span>CleanPro</span>
            </div>
            <p>We provide professional cleaning services for homes, offices, and commercial spaces with a focus on quality and customer satisfaction.</p>
            <div className="footer-socials">
              <a href="#" className="social-link" title="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="social-link" title="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-link" title="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-link" title="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>

          {/* COLUMN 2 - QUICK LINKS */}
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/book-service">Book Now</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/service-areas">Service Areas</Link></li>
            </ul>
          </div>

          {/* COLUMN 3 - SERVICES */}
          <div className="footer-column">
            <h4>Our Services</h4>
            <ul>
              <li><Link to="/services">Home Cleaning</Link></li>
              <li><Link to="/services">Office Cleaning</Link></li>
              <li><Link to="/services">Deep Cleaning</Link></li>
              <li><Link to="/services">Carpet Cleaning</Link></li>
              <li><Link to="/services">Window Cleaning</Link></li>
            </ul>
          </div>

          {/* COLUMN 4 - SUPPORT */}
          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service">Terms of Service</Link></li>
              <li><Link to="/cookie-policy">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* COLUMN 5 - CONTACT */}
          <div className="footer-column">
            <h4>Contact Us</h4>
            <div className="contact-info">
              <p><i className="fas fa-map-marker-alt"></i> 123 Clean Street, New York, NY 10001</p>
              <p><i className="fas fa-phone"></i> (123) 456-7890</p>
              <p><i className="fas fa-envelope"></i> info@cleanpro.com</p>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <p>&copy; 2024 CleanPro. All Rights Reserved.</p>
          <div className="footer-links">
            <Link to="/terms-of-service">Terms of Service</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/cookie-policy">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
