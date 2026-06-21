import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/premium-nav.css'

export default function PremiumNav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  const megaMenus = {
    services: [
      {
        title: 'Residential',
        items: [
          { name: 'Home Cleaning', link: '/services/home-cleaning' },
          { name: 'Deep Cleaning', link: '/services/deep-cleaning' },
          { name: 'Carpet Cleaning', link: '/services/carpet-cleaning' }
        ]
      },
      {
        title: 'Commercial',
        items: [
          { name: 'Office Cleaning', link: '/services/office-cleaning' },
          { name: 'Industrial Cleaning', link: '/services/industrial' },
          { name: 'Commercial Spaces', link: '/services/commercial' }
        ]
      },
      {
        title: 'Specialized',
        items: [
          { name: 'Window Cleaning', link: '/services/window' },
          { name: 'Post-Construction', link: '/services/post-construction' },
          { name: 'Eco-Friendly', link: '/services/eco-friendly' }
        ]
      }
    ]
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className="premium-nav">
        <div className="container flex flex-between">
          <Link to="/" className="logo">
            <img src="/logo.png" alt="CleanPro" />
            <span>CleanPro</span>
          </Link>

          <div className={`nav-menu ${mobileOpen ? 'active' : ''}`}>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>

            <div 
              className="nav-dropdown"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-link">
                Services <i className="fas fa-chevron-down"></i>
              </button>
              
              {activeDropdown === 'services' && (
                <div className="mega-menu">
                  <div className="mega-menu-content">
                    {megaMenus.services.map((category, idx) => (
                      <div key={idx} className="mega-menu-column">
                        <h4>{category.title}</h4>
                        <ul>
                          {category.items.map((item, i) => (
                            <li key={i}>
                              <Link to={item.link}>{item.name}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
              About
            </Link>

            <div 
              className="nav-dropdown"
              onMouseEnter={() => setActiveDropdown('support')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-link">
                Support <i className="fas fa-chevron-down"></i>
              </button>
              
              {activeDropdown === 'support' && (
                <div className="dropdown-menu">
                  <Link to="/faq">FAQ</Link>
                  <Link to="/help-center">Help Center</Link>
                  <Link to="/service-areas">Service Areas</Link>
                  <Link to="/contact">Contact</Link>
                </div>
              )}
            </div>

            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
              Contact
            </Link>

            <Link to="/auth" className="btn btn-primary btn-small">
              Sign In
            </Link>
          </div>

          <button 
            className={`menu-toggle ${mobileOpen ? 'active' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </>
  )
}
