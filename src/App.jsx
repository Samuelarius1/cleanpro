import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AppProvider } from './context/AppContext'
import './styles/premium-system.css'
import './styles/premium-animations.css'
import './styles/enhanced-premium-nav.css'
import './styles/premium-hero.css'
import './styles/preloader.css'
import './styles/curved-hero.css'
import './styles/service-card-image.css'
import './styles/button-system.css'
import './styles/home-new.css'
import './styles/contact-new.css'
import './styles/booking-success.css'
import './styles/modern-auth.css'
import './styles/dashboard-new.css'
import './styles/book-service-new.css'
import AnimatedPreloader from './components/AnimatedPreloader'
import EnhancedPremiumNav from './components/EnhancedPremiumNav'
import NotificationCenter from './components/NotificationCenter'
import Footer from './components/Footer'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact-New'
import BookService from './pages/BookService'
import AdminDashboard from './pages/AdminDashboard'
import PricingPage from './pages/PricingPage'
import FAQPage from './pages/FAQPage'
import ServiceAreasPage from './pages/ServiceAreasPage'
import BookingSuccess from './pages/BookingSuccess'
import PrivacyPolicy from './pages/Legal/PrivacyPolicy'
import TermsOfService from './pages/Legal/TermsOfService'
import CookiePolicy from './pages/Legal/CookiePolicy'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function ConditionalFooter() {
  const { pathname } = useLocation()
  // Hide footer on dashboard and admin pages
  const dashboardRoutes = ['/dashboard', '/admin']
  const shouldShowFooter = !dashboardRoutes.some(route => pathname.startsWith(route))
  return shouldShowFooter ? <Footer /> : null
}

function App() {
  return (
    <AppProvider>
      <AnimatedPreloader />
      <Router>
        <ScrollToTop />
        <NotificationCenter />
        <EnhancedPremiumNav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/book-service" element={<BookService />} />
          <Route path="/booking" element={<BookService />} />
          <Route path="/booking-success" element={<BookingSuccess />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/service-areas" element={<ServiceAreasPage />} />
          <Route path="/areas" element={<ServiceAreasPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/help-center" element={<Contact />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
        </Routes>
        <ConditionalFooter />
      </Router>
    </AppProvider>
  )
}

export default App
