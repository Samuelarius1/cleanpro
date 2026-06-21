import { motion } from 'framer-motion'
import AOS from 'aos'
import { useEffect } from 'react'
import { FaAward, FaUsers, FaGlobeAmericas, FaHeartbeat } from 'react-icons/fa'
import '../styles/about.css'

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const team = [
    { name: 'John Smith', role: 'CEO & Founder', icon: 'fas fa-user-tie' },
    { name: 'Sarah Davis', role: 'Operations Manager', icon: 'fas fa-tasks' },
    { name: 'Mike Johnson', role: 'Lead Cleaner', icon: 'fas fa-broom' },
    { name: 'Emily Brown', role: 'Customer Service', icon: 'fas fa-headset' },
  ]

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero" style={{
        backgroundImage: 'url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/41df1d25cd9d6b931b40af70c6f863b3-sAdsqR5F8ltFyvCk2zVSF4EuYZkgw5.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="hero-overlay"></div>
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>About CleanPro</h1>
            <p>Your Trusted Partner in Professional Cleaning Excellence</p>
            <div className="hero-curve-bottom"></div>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <motion.div
              className="story-text"
              data-aos="fade-right"
            >
              <h2>Our Story</h2>
              <p>
                Founded in 2014, CleanPro started with a simple mission: to provide world-class cleaning services that exceed customer expectations. What began as a small family operation has grown into a trusted name in professional cleaning.
              </p>
              <p>
                Our commitment to quality, reliability, and customer satisfaction has earned us thousands of loyal clients across the region. We believe that a clean space is a happy space, and we're dedicated to making that belief a reality for every customer.
              </p>
              <p>
                Today, we continue to innovate and improve our services, utilizing the latest cleaning technologies and eco-friendly products to deliver exceptional results while protecting the environment.
              </p>
            </motion.div>
            <motion.div
              className="story-image"
              data-aos="fade-left"
            >
              <div className="image-wrapper glass-effect">
                <img src="/home-cleaning.png" alt="CleanPro team" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission-section">
        <div className="container">
          <motion.div
            className="section-header"
            data-aos="fade-up"
          >
            <h2>Our Mission & Values</h2>
            <p>The principles that guide everything we do</p>
          </motion.div>

          <div className="mission-grid">
            <motion.div
              className="mission-card"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="mission-icon"><i className="fas fa-bullseye"></i></div>
              <h3>Our Mission</h3>
              <p>To deliver premium cleaning services that transform spaces, enhance quality of life, and exceed expectations through professionalism, integrity, and innovation.</p>
            </motion.div>

            <motion.div
              className="mission-card"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="mission-icon"><i className="fas fa-gem"></i></div>
              <h3>Quality</h3>
              <p>We maintain the highest standards of cleanliness and professionalism in every service we provide, ensuring spotless results every time.</p>
            </motion.div>

            <motion.div
              className="mission-card"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="mission-icon"><i className="fas fa-handshake"></i></div>
              <h3>Trust</h3>
              <p>We build lasting relationships with our clients through reliability, transparency, and consistent delivery of promised results.</p>
            </motion.div>

            <motion.div
              className="mission-card"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="mission-icon"><i className="fas fa-leaf"></i></div>
              <h3>Sustainability</h3>
              <p>We're committed to using eco-friendly products and sustainable practices that protect the environment while delivering excellent cleaning results.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="why-choose-section">
        <div className="container">
          <motion.div
            className="section-header"
            data-aos="fade-up"
          >
            <h2>Why Choose CleanPro?</h2>
            <p>What sets us apart from the competition</p>
          </motion.div>

          <div className="features-grid">
            <motion.div
              className="feature-card"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <FaAward className="feature-icon" />
              <h3>Award-Winning Service</h3>
              <p>Recognized industry awards for excellence and innovation in professional cleaning</p>
            </motion.div>

            <motion.div
              className="feature-card"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <FaUsers className="feature-icon" />
              <h3>Expert Team</h3>
              <p>Trained and certified professionals with years of experience in all cleaning services</p>
            </motion.div>

            <motion.div
              className="feature-card"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <FaGlobeAmericas className="feature-icon" />
              <h3>Wide Coverage</h3>
              <p>Serving multiple cities and regions with consistent quality across all locations</p>
            </motion.div>

            <motion.div
              className="feature-card"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <FaHeartbeat className="feature-icon" />
              <h3>Customer Care</h3>
              <p>24/7 support dedicated to ensuring your complete satisfaction with every service</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <motion.div
            className="section-header"
            data-aos="fade-up"
          >
            <h2>Meet Our Leadership</h2>
            <p>Dedicated professionals committed to excellence</p>
          </motion.div>

          <div className="team-grid">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="team-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="team-avatar"><i className={member.icon}></i></div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
