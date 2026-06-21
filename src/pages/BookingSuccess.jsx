import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CurvedHero from '../components/CurvedHero'

export default function BookingSuccess() {
  const navigate = useNavigate()
  const [bookingData, setBookingData] = useState(null)

  useEffect(() => {
    const lastBooking = JSON.parse(localStorage.getItem('lastBooking'))
    if (lastBooking) {
      setBookingData(lastBooking)
    }
  }, [])

  return (
    <main className="booking-success-page">
      <CurvedHero
        title="Booking Confirmed!"
        subtitle="Thank you for choosing CleanPro"
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/41df1d25cd9d6b931b40af70c6f863b3-sKCd4HOiYYSiAskdobnrIFKvGmpkj2.jpg"
        isServicePage={true}
      />

      <section className="success-content">
        <div className="container">
          <div className="success-card">
            <div className="success-icon">
              <i className="fas fa-check-circle"></i>
            </div>

            <h2>Your booking has been confirmed!</h2>
            <p className="success-message">
              Thank you for trusting CleanPro with your cleaning needs. Your booking details have been sent to your email.
            </p>

            {bookingData && (
              <div className="booking-details">
                <div className="detail-item">
                  <span className="label">Service:</span>
                  <span className="value">{bookingData.service}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Date:</span>
                  <span className="value">{bookingData.date}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Time:</span>
                  <span className="value">{bookingData.time}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Amount:</span>
                  <span className="value">${bookingData.price}</span>
                </div>
              </div>
            )}

            <div className="success-actions">
              <Link to="/" className="btn btn-primary">
                <i className="fas fa-home"></i>
                Back to Home
              </Link>
              <Link to="/dashboard" className="btn btn-secondary">
                <i className="fas fa-chart-line"></i>
                View Dashboard
              </Link>
            </div>

            <div className="success-info">
              <div className="info-box">
                <i className="fas fa-clock"></i>
                <div>
                  <h4>Confirmation Email</h4>
                  <p>Check your email for booking confirmation and details</p>
                </div>
              </div>
              <div className="info-box">
                <i className="fas fa-phone"></i>
                <div>
                  <h4>Need Help?</h4>
                  <p>Contact us at support@cleanpro.com or call (555) 123-4567</p>
                </div>
              </div>
              <div className="info-box">
                <i className="fas fa-calendar-check"></i>
                <div>
                  <h4>Next Steps</h4>
                  <p>Our team will contact you 24 hours before your scheduled appointment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
