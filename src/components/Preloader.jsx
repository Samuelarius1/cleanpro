import { useEffect, useState } from 'react'
import '../styles/preloader.css'

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2200)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="preloader-overlay">
      <div className="preloader-container">
        <div className="preloader-logo">
          <div className="logo-circle">
            <i className="fas fa-sparkles"></i>
          </div>
        </div>
        <div className="preloader-text">
          <h2>CleanPro</h2>
          <p>Professional Cleaning Services</p>
        </div>
        <div className="preloader-progress">
          <div className="progress-bar-fill"></div>
        </div>
      </div>
    </div>
  )
}
