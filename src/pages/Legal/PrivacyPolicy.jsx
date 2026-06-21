import { motion } from 'framer-motion'
import '../../styles/legal.css'

export default function PrivacyPolicy() {
  return (
    <div className="legal-page">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="legal-container">
        <div className="legal-header">
          <h1><i className="fas fa-shield-alt"></i> Privacy Policy</h1>
          <p>Last Updated: January 2025</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2><i className="fas fa-info-circle"></i> Introduction</h2>
            <p>
              CleanPro ("Company," "we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-database"></i> Information We Collect</h2>
            <p>We may collect information about you in a variety of ways. The information we may collect on the site includes:</p>
            <ul>
              <li><strong>Personal Data:</strong> Name, email address, phone number, address, and billing information when you book a service or create an account.</li>
              <li><strong>Automatic Data:</strong> Browser type, IP address, pages visited, time spent on pages, and referring URL.</li>
              <li><strong>Cookies:</strong> We use cookies to enhance your browsing experience and remember your preferences.</li>
              <li><strong>Device Information:</strong> Device type, operating system, and unique device identifiers.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-check-circle"></i> How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Process and fulfill your service bookings</li>
              <li>Send you updates about your bookings and services</li>
              <li>Respond to your inquiries and customer service requests</li>
              <li>Improve our website and services</li>
              <li>Send promotional emails and marketing communications (with your consent)</li>
              <li>Comply with legal obligations</li>
              <li>Prevent fraud and protect website security</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-share-alt"></i> Sharing Your Information</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. However, we may share your information with:
            </p>
            <ul>
              <li>Service providers who assist us in operating our website and conducting our business</li>
              <li>Legal authorities when required by law</li>
              <li>Your consent or at your request</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-lock"></i> Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-clock"></i> Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this Privacy Policy. You may request deletion of your information at any time by contacting us.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-globe"></i> Your Rights</h2>
            <p>Depending on your location, you may have the following rights:</p>
            <ul>
              <li>Right to access your personal information</li>
              <li>Right to correct inaccurate information</li>
              <li>Right to delete your information</li>
              <li>Right to restrict processing of your information</li>
              <li>Right to data portability</li>
              <li>Right to withdraw consent</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-link"></i> Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any information.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-users"></i> Children's Privacy</h2>
            <p>
              Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information immediately.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-envelope"></i> Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <div className="contact-info">
              <p><i className="fas fa-envelope"></i> Email: privacy@cleanpro.com</p>
              <p><i className="fas fa-phone"></i> Phone: +1 (555) 123-4567</p>
              <p><i className="fas fa-map-marker-alt"></i> Address: 123 Clean Street, New York, NY 10001</p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
