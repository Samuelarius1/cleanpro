import { Link } from 'react-router-dom'
import '../styles/premium-footer.css'

export default function PremiumFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="premium-footer">
      <div className="footer-curve"></div>

      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-section">
              <h3 className="footer-title">CleanPro</h3>
              <p className="footer-description">
                Your trusted partner in professional cleaning solutions. We deliver excellence with every service.
              </p>
              <div className="social-links">
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
              </div>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><Link to="/services/home-cleaning">Home Cleaning</Link></li>
                <li><Link to="/services/office-cleaning">Office Cleaning</Link></li>
                <li><Link to="/services/deep-cleaning">Deep Cleaning</Link></li>
                <li><Link to="/services/window">Window Cleaning</Link></li>
                <li><Link to="/services/carpet">Carpet Cleaning</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/service-areas">Service Areas</Link></li>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/blog">Blog</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><Link to="/help-center">Help Center</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/emergency">Emergency Service</Link></li>
                <li><a href="mailto:support@cleanpro.com">Email Support</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div className="footer-section">
              <h4>Legal</h4>
              <ul>
                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li><Link to="/terms-of-service">Terms of Service</Link></li>
                <li><Link to="/cookie-policy">Cookie Policy</Link></li>
                <li><a href="#">Accessibility</a></li>
                <li><a href="#">Compliance</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-section">
              <h4>Contact</h4>
              <ul className="contact-list">
                <li>
                  <i className="fas fa-phone"></i>
                  <a href="tel:+1234567890">(123) 456-7890</a>
                </li>
                <li>
                  <i className="fas fa-envelope"></i>
                  <a href="mailto:info@cleanpro.com">info@cleanpro.com</a>
                </li>
                <li>
                  <i className="fas fa-map-marker-alt"></i>
                  <span>123 Clean Street, City, State 12345</span>
                </li>
                <li>
                  <i className="fas fa-clock"></i>
                  <span>Mon-Fri: 8AM-6PM | Sat-Sun: 9AM-4PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <div>
              <h4>Subscribe to Our Newsletter</h4>
              <p>Get cleaning tips, exclusive offers, and updates delivered to your inbox</p>
            </div>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" required />
              <button type="submit" className="btn btn-primary btn-small">
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <p>&copy; {currentYear} CleanPro. All rights reserved. | Designed & Built with Precision</p>
            <div className="footer-badges">
              <span><i className="fas fa-lock"></i> Secure & Trusted</span>
              <span><i className="fas fa-star"></i> Award Winning</span>
              <span><i className="fas fa-check"></i> Verified Partner</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
