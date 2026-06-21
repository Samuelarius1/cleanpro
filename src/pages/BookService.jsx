import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import '../styles/book-service-new.css'

export default function BookService() {
  const navigate = useNavigate()
  const { user, services = [], createBooking } = useApp()
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [formData, setFormData] = useState({
    address: '',
    date: '',
    time: '',
    frequency: 'once',
    notes: ''
  })

  // Use mock user for demo if not logged in
  const currentUser = user || {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '(555) 123-4567'
  }



  const handleServiceSelect = (service) => {
    setSelectedService(service)
    setStep(2)
    window.scrollTo(0, 0)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleNext = () => {
    if (step === 2 && !formData.address) {
      alert('Please enter an address')
      return
    }
    if (step === 3 && (!formData.date || !formData.time)) {
      alert('Please select date and time')
      return
    }
    setStep(step + 1)
    window.scrollTo(0, 0)
  }

  const handlePrevious = () => {
    setStep(step - 1)
    window.scrollTo(0, 0)
  }

  const handleSubmit = () => {
    if (!user) {
      navigate('/auth')
      return
    }

    const frequencyMultiplier = {
      'once': 1,
      'weekly': 4,
      'monthly': 12,
      'biweekly': 26
    }

    const booking = {
      id: Math.random(),
      service: selectedService.name,
      serviceId: selectedService.id,
      address: formData.address,
      date: formData.date,
      time: formData.time,
      frequency: formData.frequency,
      notes: formData.notes,
      status: 'Scheduled',
      price: Math.round(selectedService.price * (frequencyMultiplier[formData.frequency] / 4)),
      createdAt: new Date().toISOString()
    }

    if (createBooking) {
      createBooking(booking)
    }

    navigate('/dashboard')
  }

  const displayedServices = services && services.length > 0 ? services.slice(0, 8) : []

  const frequencyMultiplier = {
    'once': 1,
    'weekly': 4,
    'monthly': 12,
    'biweekly': 26
  }

  const totalPrice = selectedService 
    ? Math.round(selectedService.price * (frequencyMultiplier[formData.frequency] / 4))
    : 0

  return (
    <div className="book-service-container">
      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{width: `${(step / 4) * 100}%`}}></div>
        </div>
        <div className="progress-steps">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`progress-step ${s === step ? 'active' : s < step ? 'completed' : ''}`}>
              {s < step ? <i className="fas fa-check"></i> : s}
            </div>
          ))}
        </div>
      </div>

      <div className="book-service-content">
        {step === 1 && (
          <div className="step-content">
            <h1>Select a Service</h1>
            <p className="step-description">Choose the cleaning service you need</p>
            <div className="services-grid">
              {displayedServices.map(service => (
                <div 
                  key={service.id}
                  className={`service-card ${selectedService?.id === service.id ? 'selected' : ''}`}
                  onClick={() => handleServiceSelect(service)}
                >
                  <div className="service-image">
                    <img 
                      src={service.image} 
                      alt={service.name}
                      onError={(e) => e.target.src = 'https://via.placeholder.com/300x200?text=' + service.name}
                    />
                  </div>
                  <div className="service-info">
                    <h3>{service.name}</h3>
                    <p className="service-desc">{service.description}</p>
                    <div className="service-meta">
                      <span className="price">${service.price}</span>
                      <span className="duration"><i className="fas fa-clock"></i> {service.duration}</span>
                    </div>
                  </div>
                  <button className="select-btn">
                    {selectedService?.id === service.id ? (
                      <><i className="fas fa-check"></i> Selected</>
                    ) : (
                      <>Select</>
                    )}
                  </button>
                </div>
              ))}
            </div>
            <div className="step-actions">
              <button className="btn-outline" onClick={() => navigate('/services')}>
                View All Services
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step-content">
            <h1>Where do you need cleaning?</h1>
            <p className="step-description">Provide your cleaning location details</p>
            <div className="form-container">
              <div className="form-group">
                <label htmlFor="address">Delivery Address</label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="Enter your full address"
                  rows="4"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="notes">Additional Notes (Optional)</label>
                  <textarea
                    id="notes"
                    name="notes"
                    placeholder="Any special instructions?"
                    rows="3"
                    value={formData.notes}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="step-actions">
                <button className="btn-outline" onClick={handlePrevious}>
                  <i className="fas fa-arrow-left"></i> Back
                </button>
                <button className="btn-primary" onClick={handleNext}>
                  Continue <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="step-content">
            <h1>When do you need it?</h1>
            <p className="step-description">Select your preferred date and time</p>
            <div className="form-container">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Preferred Time</label>
                  <input
                    id="time"
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="frequency">Frequency</label>
                <select
                  id="frequency"
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleInputChange}
                >
                  <option value="once">One Time</option>
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Every 2 Weeks</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div className="step-actions">
                <button className="btn-outline" onClick={handlePrevious}>
                  <i className="fas fa-arrow-left"></i> Back
                </button>
                <button className="btn-primary" onClick={handleNext}>
                  Continue <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 4 && selectedService && (
          <div className="step-content">
            <h1>Review Your Booking</h1>
            <p className="step-description">Confirm all details before booking</p>
            <div className="review-container">
              <div className="review-section">
                <h3>Service Details</h3>
                <div className="review-item">
                  <span className="label">Service:</span>
                  <span className="value">{selectedService.name}</span>
                </div>
                <div className="review-item">
                  <span className="label">Description:</span>
                  <span className="value">{selectedService.description}</span>
                </div>
              </div>
              <div className="review-section">
                <h3>Booking Details</h3>
                <div className="review-item">
                  <span className="label">Address:</span>
                  <span className="value">{formData.address}</span>
                </div>
                <div className="review-item">
                  <span className="label">Date & Time:</span>
                  <span className="value">{formData.date} at {formData.time}</span>
                </div>
                <div className="review-item">
                  <span className="label">Frequency:</span>
                  <span className="value">{formData.frequency.charAt(0).toUpperCase() + formData.frequency.slice(1)}</span>
                </div>
                {formData.notes && (
                  <div className="review-item">
                    <span className="label">Notes:</span>
                    <span className="value">{formData.notes}</span>
                  </div>
                )}
              </div>
              <div className="review-section pricing">
                <h3>Pricing</h3>
                <div className="review-item">
                  <span className="label">Base Price:</span>
                  <span className="value">${selectedService.price}</span>
                </div>
                <div className="review-item">
                  <span className="label">Frequency Multiplier:</span>
                  <span className="value">×{frequencyMultiplier[formData.frequency] / 4}</span>
                </div>
                <div className="review-item total">
                  <span className="label">Total Price:</span>
                  <span className="value total-price">${totalPrice}</span>
                </div>
              </div>
              <div className="step-actions">
                <button className="btn-outline" onClick={handlePrevious}>
                  <i className="fas fa-arrow-left"></i> Back
                </button>
                <button className="btn-primary" onClick={handleSubmit}>
                  <i className="fas fa-check"></i> Confirm Booking
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
