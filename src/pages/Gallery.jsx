import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import '../styles/gallery-page.css'

export default function Gallery() {
  // Professional cleaning images from uploaded assets
  const galleryItems = [
    {
      id: 1,
      title: 'Office Team Cleaning',
      description: 'Professional team cleaning modern office spaces',
      category: 'Office',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/41df1d25cd9d6b931b40af70c6f863b3-sKCd4HOiYYSiAskdobnrIFKvGmpkj2.jpg'
    },
    {
      id: 2,
      title: 'Carpet Cleaning',
      description: 'Deep carpet cleaning with advanced spray technique',
      category: 'Carpet',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5767cfb40ec86d14e8004eca22c3677a-QppUCCNgEykw0bc8XOjXUolXkd0MHA.jpg'
    },
    {
      id: 3,
      title: 'Floor Polishing',
      description: 'Professional floor polishing in modern facility',
      category: 'Floors',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/850753cb39daa47c83f046557e1a64c1-LrgAd5NqouzFL24aU1Uuz0EWF1ymf6.jpg'
    },
    {
      id: 4,
      title: 'Industrial Cleaning',
      description: 'Heavy-duty industrial space cleaning services',
      category: 'Industrial',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c241134e94ed57d613c8bbc5ea0bd8d4-IpiJ6iNYTGHQaZdzTYeVLChZyFCetS.jpg'
    },
    {
      id: 5,
      title: 'Surface Sanitization',
      description: 'Detailed desk and surface cleaning with disinfection',
      category: 'Office',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/db4a3960af2b353891eabb1b207dcaab-wObFKTqaYzbs9bkzOnMjf7jcLQLt3i.jpg'
    },
    {
      id: 6,
      title: 'Supply Management',
      description: 'Professional cleaning supplies organization',
      category: 'Equipment',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4502f548ffef2a418e9aabb0071055b0-Bd1EenRQeYESirhL8ULHM6OUwwyiXM.jpg'
    },
    {
      id: 7,
      title: 'Infection Control',
      description: 'Advanced sanitization and infection prevention',
      category: 'Sanitation',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6e99d733b6b0524f3594b93e176be64d-TZF1xiHmUDd9rPfdoDLxSgergcfcKJ.jpg'
    },
    {
      id: 8,
      title: 'Workspace Cleaning',
      description: 'Complete workspace cleaning and organization',
      category: 'Office',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6bd8c7912a1a9c2edce0986067f502a0-mg68uYqZU6KbBNgDxMclg3AK8pn9wz.jpg'
    }
  ]

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [displayedItems, setDisplayedItems] = useState(galleryItems)

  // Get unique categories
  const categories = ['All', ...new Set(galleryItems.map(item => item.category))]

  // Filter gallery items
  useEffect(() => {
    if (selectedCategory === 'All') {
      setDisplayedItems(galleryItems)
    } else {
      setDisplayedItems(galleryItems.filter(item => item.category === selectedCategory))
    }
  }, [selectedCategory])

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = 'unset'
  }

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % displayedItems.length)
  }

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + displayedItems.length) % displayedItems.length)
  }

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-bg" style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '300px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ padding: '40px 20px' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', fontWeight: 'bold' }}>Professional Gallery</h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>See our finest cleaning transformations and professional service work</p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="gallery-filters" style={{ padding: '40px 0', textAlign: 'center' }}>
        <div className="container">
          <div className="filter-buttons" style={{ 
            display: 'flex', 
            gap: '15px', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '20px'
          }}>
            {categories.map((cat) => (
              <motion.button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '10px 20px',
                  border: selectedCategory === cat ? '2px solid #e81b60' : '2px solid #667eea',
                  borderRadius: '25px',
                  background: selectedCategory === cat ? '#e81b60' : 'white',
                  color: selectedCategory === cat ? 'white' : '#667eea',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <div style={{ color: '#666', fontSize: '1rem' }}>
            Showing {displayedItems.length} image{displayedItems.length !== 1 ? 's' : ''} in {selectedCategory}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-grid-section" style={{ padding: '40px 0' }}>
        <div className="container">
          <motion.div
            className="gallery-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '30px',
              width: '100%'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {displayedItems.map((item, idx) => (
              <motion.div
                key={item.id}
                className="gallery-item"
                onClick={() => openLightbox(idx)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                style={{
                  cursor: 'pointer',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 8px 25px rgba(232, 27, 96, 0.3)'
                }}
              >
                <div style={{ position: 'relative', height: '250px', overflow: 'hidden' }}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(232, 27, 96, 0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s ease'
                  }}
                  className="overlay"
                  >
                    <button style={{
                      background: 'white',
                      border: 'none',
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      cursor: 'pointer'
                    }}>
                      <i className="fas fa-expand"></i>
                    </button>
                  </div>
                </div>
                <div style={{ padding: '20px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#1a237e' }}>{item.title}</h4>
                  <p style={{ margin: '0', fontSize: '0.9rem', color: '#666' }}>{item.description}</p>
                  <span style={{
                    display: 'inline-block',
                    marginTop: '12px',
                    padding: '5px 12px',
                    background: '#e81b60',
                    color: 'white',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {displayedItems.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <i className="fas fa-image" style={{ fontSize: '3rem', color: '#ccc', marginBottom: '20px' }}></i>
              <h3 style={{ color: '#1a237e' }}>No Images in this Category</h3>
              <p style={{ color: '#666' }}>Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <motion.div
          className="lightbox-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
        >
          <div 
            className="lightbox-content" 
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '80%',
              maxHeight: '90vh'
            }}
          >
            {/* Close Button */}
            <button 
              className="lightbox-close" 
              onClick={closeLightbox}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'white',
                border: 'none',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                fontSize: '1.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <i className="fas fa-times"></i>
            </button>

            {/* Main Image */}
            <div style={{ marginBottom: '20px' }}>
              <img
                src={displayedItems[lightboxIndex].image}
                alt={displayedItems[lightboxIndex].title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '70vh',
                  borderRadius: '10px'
                }}
              />
            </div>

            {/* Image Info */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#1a237e' }}>{displayedItems[lightboxIndex].title}</h3>
              <p style={{ margin: '0 0 10px 0', color: '#666' }}>{displayedItems[lightboxIndex].description}</p>
              <span style={{
                display: 'inline-block',
                padding: '5px 15px',
                background: '#e81b60',
                color: 'white',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '600'
              }}>
                {displayedItems[lightboxIndex].category}
              </span>
            </div>

            {/* Navigation */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '30px'
            }}>
              <button 
                className="nav-btn prev"
                onClick={prevImage}
                style={{
                  background: 'white',
                  border: 'none',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  fontSize: '1.2rem',
                  cursor: 'pointer'
                }}
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <span style={{ color: 'white', fontSize: '1.1rem', minWidth: '80px', textAlign: 'center' }}>
                {lightboxIndex + 1} / {displayedItems.length}
              </span>
              <button 
                className="nav-btn next"
                onClick={nextImage}
                style={{
                  background: 'white',
                  border: 'none',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  fontSize: '1.2rem',
                  cursor: 'pointer'
                }}
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* CTA Section */}
      <section className="gallery-cta" style={{
        background: 'linear-gradient(135deg, #e81b60 0%, #f59e0b 100%)',
        color: 'white',
        padding: '60px 20px',
        textAlign: 'center',
        marginTop: '60px'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', marginBottom: '15px' }}>Ready to Transform Your Space?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '30px', opacity: 0.9 }}>Schedule your cleaning service today and see the difference we can make.</p>
          <a href="/book-service" style={{
            display: 'inline-block',
            padding: '15px 40px',
            background: 'white',
            color: '#e81b60',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }}>
            Book Your Service
          </a>
        </div>
      </section>
    </div>
  )
}
