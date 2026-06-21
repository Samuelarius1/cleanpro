import { useEffect, useState } from 'react'
import '../styles/preloader.css'

export default function AnimatedPreloader() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 30
      })
    }, 300)

    const timer = setTimeout(() => {
      setProgress(100)
      setTimeout(() => setIsLoading(false), 400)
    }, 2500)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="preloader-overlay">
      <div className="preloader-container">
        {/* Logo with pulsing animation */}
        <div className="preloader-logo-wrapper">
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-ryPh5IwXQOqD4Ukj3jMzGY62dKIQAs.png" 
            alt="CleanPro Logo" 
            className="preloader-logo-image"
          />
        </div>

        {/* Progress bar */}
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>

        {/* Progress text */}
        <p className="progress-text">{Math.round(Math.min(progress, 100))}%</p>
      </div>
    </div>
  )
}
