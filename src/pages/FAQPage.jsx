import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AOS from 'aos'
import '../styles/faq-page.css'

export default function FAQPage() {
  const [expandedId, setExpandedId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const categories = [
    {
      id: 'general',
      name: 'General',
      icon: 'fa-info-circle',
      questions: [
        {
          id: 1,
          question: 'What is CleanPro?',
          answer: 'CleanPro is a professional cleaning service company providing high-quality cleaning solutions for homes, offices, and commercial spaces with eco-friendly products and certified professionals.'
        },
        {
          id: 2,
          question: 'How long has CleanPro been in business?',
          answer: 'CleanPro has been serving customers with excellence for over 10 years, building a reputation for reliability and quality service.'
        }
      ]
    },
    {
      id: 'booking',
      name: 'Booking',
      icon: 'fa-calendar-check',
      questions: [
        {
          id: 3,
          question: 'How do I book a service?',
          answer: 'You can book through our website by clicking "Book Now", selecting your service, date, and time. You can also call us directly or book via WhatsApp.'
        },
        {
          id: 4,
          question: 'Can I schedule services for weekends?',
          answer: 'Yes! We offer weekend cleaning services. Availability may vary by location. Check our calendar during booking for available slots.'
        },
        {
          id: 5,
          question: 'How much advance booking is required?',
          answer: 'We accept bookings as soon as 24 hours in advance. For bulk orders or custom plans, we recommend 48 hours notice for optimal scheduling.'
        }
      ]
    },
    {
      id: 'pricing',
      name: 'Pricing',
      icon: 'fa-dollar-sign',
      questions: [
        {
          id: 6,
          question: 'How much does cleaning cost?',
          answer: 'Our prices range from $49 for basic services to custom quotes for large commercial projects. Visit our Pricing page for detailed packages.'
        },
        {
          id: 7,
          question: 'Are there any hidden fees?',
          answer: 'No! Our pricing is transparent. The quote you receive is the price you pay. All supplies are included at no extra cost.'
        },
        {
          id: 8,
          question: 'Do you offer discounts?',
          answer: 'Yes! We offer 10-30% discounts for recurring monthly services. Longer contracts mean bigger savings.'
        }
      ]
    },
    {
      id: 'services',
      name: 'Services',
      icon: 'fa-concierge-bell',
      questions: [
        {
          id: 9,
          question: 'Do you clean offices?',
          answer: 'Absolutely! We provide comprehensive office and commercial cleaning services including daily maintenance, deep cleaning, and sanitization.'
        },
        {
          id: 10,
          question: 'Do you bring your own equipment?',
          answer: 'Yes, we bring all necessary equipment and supplies. However, if you have specific preferences, we can accommodate them.'
        },
        {
          id: 11,
          question: 'How long does a typical cleaning take?',
          answer: 'Duration depends on space size and service type. Basic cleaning takes 2-3 hours, deep cleaning 4-6 hours. We provide time estimates during booking.'
        }
      ]
    },
    {
      id: 'other',
      name: 'Other',
      icon: 'fa-question-circle',
      questions: [
        {
          id: 12,
          question: 'Are your cleaners insured?',
          answer: 'Yes! All our team members are fully insured and bonded. Your home and valuables are protected with our comprehensive liability insurance.'
        },
        {
          id: 13,
          question: 'What if I\'m not satisfied with the cleaning?',
          answer: 'We guarantee 100% satisfaction! If you\'re not happy with our service, we offer a full refund or free re-cleaning within 48 hours.'
        },
        {
          id: 14,
          question: 'Do you clean on holidays?',
          answer: 'We offer limited holiday services. Contact us directly to check availability for specific holidays.'
        },
        {
          id: 15,
          question: 'Can I reschedule my appointment?',
          answer: 'Yes! You can reschedule up to 48 hours before your appointment at no additional cost through our website or by calling us.'
        }
      ]
    }
  ]

  const allQuestions = categories.flatMap(cat => 
    cat.questions.map(q => ({ ...q, category: cat.name }))
  )

  const filteredQuestions = searchQuery.trim() === '' 
    ? allQuestions 
    : allQuestions.filter(q => 
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="faq-page">
      {/* Hero Section */}
      <section className="faq-hero" data-aos="fade-down">
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about our services</p>
      </section>

      {/* Search Section */}
      <section className="faq-search-section" data-aos="fade-up">
        <div className="search-container">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search FAQ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button 
              className="clear-search"
              onClick={() => setSearchQuery('')}
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
      </section>

      {/* FAQ Content */}
      <section className="faq-content-section">
        {searchQuery.trim() === '' ? (
          // Show by category
          <div className="faq-categories">
            {categories.map((category) => (
              <motion.div 
                key={category.id}
                className="faq-category"
                data-aos="fade-up"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="category-header">
                  <i className={`fas ${category.icon}`}></i>
                  <h2>{category.name}</h2>
                </div>

                <div className="questions-list">
                  {category.questions.map((q) => (
                    <motion.div 
                      key={q.id}
                      className={`faq-item ${expandedId === q.id ? 'active' : ''}`}
                      onClick={() => toggleExpand(q.id)}
                      layout
                    >
                      <div className="faq-question">
                        <h4>{q.question}</h4>
                        <motion.div 
                          className="faq-chevron"
                          animate={{ rotate: expandedId === q.id ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <i className="fas fa-chevron-down"></i>
                        </motion.div>
                      </div>

                      <AnimatePresence>
                        {expandedId === q.id && (
                          <motion.div 
                            className="faq-answer"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            {q.answer}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          // Show search results
          <div className="faq-search-results">
            <p className="results-count">Found {filteredQuestions.length} result(s)</p>
            <div className="questions-list">
              {filteredQuestions.map((q) => (
                <motion.div 
                  key={q.id}
                  className={`faq-item ${expandedId === q.id ? 'active' : ''}`}
                  onClick={() => toggleExpand(q.id)}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="faq-question">
                    <div className="question-header">
                      <h4>{q.question}</h4>
                      <span className="category-badge">{q.category}</span>
                    </div>
                    <motion.div 
                      className="faq-chevron"
                      animate={{ rotate: expandedId === q.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <i className="fas fa-chevron-down"></i>
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {expandedId === q.id && (
                      <motion.div 
                        className="faq-answer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {q.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="faq-cta" data-aos="zoom-in">
        <h2>Still have questions?</h2>
        <p>Our support team is ready to help</p>
        <div className="cta-buttons">
          <a href="/contact" className="btn-primary">
            <i className="fas fa-envelope"></i> Contact Us
          </a>
          <a href="https://wa.me/1234567890" className="btn-secondary" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-whatsapp"></i> WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
