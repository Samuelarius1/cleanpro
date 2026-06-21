import { motion } from 'framer-motion'
import '../../styles/legal.css'

export default function CookiePolicy() {
  return (
    <div className="legal-page">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="legal-container">
        <div className="legal-header">
          <h1><i className="fas fa-cookie-bite"></i> Cookie Policy</h1>
          <p>Last Updated: January 2025</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2><i className="fas fa-info-circle"></i> What Are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when you visit our website. They help us recognize you, remember your preferences, and understand how you use our Services. Cookies are widely used and are essential to the functionality of websites.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-list"></i> Types of Cookies We Use</h2>
            
            <h3><i className="fas fa-gear"></i> Essential/Necessary Cookies</h3>
            <p>
              These cookies are necessary for the website to function properly. They enable core functionality such as:
            </p>
            <ul>
              <li>User authentication and login functionality</li>
              <li>Security and fraud prevention</li>
              <li>Session management</li>
              <li>Website stability and performance</li>
            </ul>

            <h3><i className="fas fa-chart-bar"></i> Analytics Cookies</h3>
            <p>
              These cookies help us understand how visitors use our website. They collect information about:
            </p>
            <ul>
              <li>Pages visited and time spent on each page</li>
              <li>Referring website information</li>
              <li>User interactions and navigation patterns</li>
              <li>Website performance metrics</li>
            </ul>

            <h3><i className="fas fa-bullseye"></i> Marketing/Preference Cookies</h3>
            <p>
              These cookies help us deliver personalized content and remember your preferences:
            </p>
            <ul>
              <li>Language and location preferences</li>
              <li>Service preferences and interests</li>
              <li>Personalized service recommendations</li>
              <li>Marketing campaign effectiveness</li>
            </ul>

            <h3><i className="fas fa-external-link-alt"></i> Third-Party Cookies</h3>
            <p>
              Third-party service providers may place cookies on your device to:
            </p>
            <ul>
              <li>Track website analytics and performance</li>
              <li>Facilitate payment processing</li>
              <li>Provide customer support features</li>
              <li>Display targeted advertising</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-hourglass"></i> Cookie Duration</h2>
            <p>
              Cookies can be either:
            </p>
            <ul>
              <li><strong>Session Cookies:</strong> These expire when you close your browser and are used for temporary functions.</li>
              <li><strong>Persistent Cookies:</strong> These remain on your device for a set period (typically 1-2 years) to remember your preferences.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-cog"></i> How to Control Cookies</h2>
            <p>
              You have control over cookies through your browser settings. You can:
            </p>
            <ul>
              <li>View what cookies are stored</li>
              <li>Delete specific cookies or all cookies</li>
              <li>Block cookies from specific websites</li>
              <li>Enable "Do Not Track" signals</li>
              <li>Adjust privacy and security settings</li>
            </ul>
            <p>
              Please note that disabling cookies may affect the functionality of our website and your user experience.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-mobile-alt"></i> Cookies on Mobile Devices</h2>
            <p>
              If you access our Services through a mobile app, similar tracking technologies may be used. You can control these through your device's app settings and privacy preferences.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-shield-alt"></i> Cookie Security and Privacy</h2>
            <p>
              We implement security measures to protect cookie data:
            </p>
            <ul>
              <li>Cookies containing sensitive information are encrypted</li>
              <li>We do not store passwords in cookies</li>
              <li>Session cookies are automatically deleted</li>
              <li>We comply with privacy regulations regarding cookie usage</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-exchange-alt"></i> Third-Party Links and Tracking</h2>
            <p>
              Our website may contain links to third-party websites. These sites may place their own cookies on your device. We are not responsible for their cookie practices. We encourage you to review their cookie policies.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-clock"></i> Cookie Data Retention</h2>
            <p>
              We retain cookie data in accordance with our Privacy Policy. Most analytics data is retained for up to 26 months, while preference cookies may be retained longer to maintain your preferences.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-globe"></i> Compliance with Regulations</h2>
            <p>
              Our cookie practices comply with:
            </p>
            <ul>
              <li>GDPR (General Data Protection Regulation)</li>
              <li>CCPA (California Consumer Privacy Act)</li>
              <li>ePrivacy Regulations</li>
              <li>Other applicable privacy laws</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-thumbs-up"></i> Your Consent</h2>
            <p>
              By using our website, you consent to the use of cookies as described in this policy. You can withdraw this consent at any time by adjusting your cookie settings or by contacting us directly.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-edit"></i> Updates to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in technology or our practices. We will notify you of significant changes by updating the "Last Updated" date above.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-envelope"></i> Contact Us</h2>
            <p>
              If you have questions about our cookie practices or this Cookie Policy, please contact us at:
            </p>
            <div className="contact-info">
              <p><i className="fas fa-envelope"></i> Email: cookies@cleanpro.com</p>
              <p><i className="fas fa-phone"></i> Phone: +1 (555) 123-4567</p>
              <p><i className="fas fa-map-marker-alt"></i> Address: 123 Clean Street, New York, NY 10001</p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
