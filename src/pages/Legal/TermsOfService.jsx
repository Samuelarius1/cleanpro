import { motion } from 'framer-motion'
import '../../styles/legal.css'

export default function TermsOfService() {
  return (
    <div className="legal-page">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="legal-container">
        <div className="legal-header">
          <h1><i className="fas fa-file-contract"></i> Terms of Service</h1>
          <p>Last Updated: January 2025</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2><i className="fas fa-handshake"></i> Agreement to Terms</h2>
            <p>
              These Terms of Service ("Terms") govern your use of the CleanPro website, mobile application, and services ("Services"). By accessing and using our Services, you agree to be bound by these Terms. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-exclamation-circle"></i> Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on CleanPro's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul>
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-ban"></i> Disclaimer</h2>
            <p>
              The materials on CleanPro's website are provided on an 'as is' basis. CleanPro makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-balance-scale"></i> Limitations</h2>
            <p>
              In no event shall CleanPro or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on CleanPro's website, even if CleanPro or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-tools"></i> Accuracy of Materials</h2>
            <p>
              The materials appearing on CleanPro's website could include technical, typographical, or photographic errors. CleanPro does not warrant that any of the materials on the website are accurate, complete, or current. CleanPro may make changes to the materials contained on the website at any time without notice.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-link"></i> Links</h2>
            <p>
              CleanPro has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by CleanPro of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-edit"></i> Modifications</h2>
            <p>
              CleanPro may revise these terms of service for the website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-gavel"></i> Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-user-tie"></i> Booking Conditions</h2>
            <p>
              When booking a service through our website:
            </p>
            <ul>
              <li>You must provide accurate and complete information</li>
              <li>You are responsible for the accuracy of your contact information</li>
              <li>Bookings are subject to availability and confirmation</li>
              <li>Cancellations must be made at least 24 hours in advance</li>
              <li>Payment must be received before service commencement unless other arrangements are made</li>
              <li>CleanPro reserves the right to refuse or cancel any booking</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-shield-alt"></i> Service Quality</h2>
            <p>
              CleanPro strives to provide high-quality cleaning services. However, we do not guarantee satisfaction with any particular service. If you have concerns about the quality of service, please contact us within 24 hours for remediation.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-money-bill"></i> Payment Terms</h2>
            <p>
              All payments must be made in accordance with the payment terms displayed at the time of booking. We accept all major credit cards and payment methods as indicated. All prices are subject to change without notice.
            </p>
          </section>

          <section className="legal-section">
            <h2><i className="fas fa-envelope"></i> Contact Information</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <div className="contact-info">
              <p><i className="fas fa-envelope"></i> Email: support@cleanpro.com</p>
              <p><i className="fas fa-phone"></i> Phone: +1 (555) 123-4567</p>
              <p><i className="fas fa-map-marker-alt"></i> Address: 123 Clean Street, New York, NY 10001</p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
