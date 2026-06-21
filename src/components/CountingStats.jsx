import { useState, useEffect, useRef } from 'react'

export default function CountingStats() {
  const [counts, setCounts] = useState({
    clients: 0,
    projects: 0,
    cleaners: 0,
    years: 0
  })
  
  const containerRef = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          animateCounters()
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps

    const targets = {
      clients: 500,
      projects: 1200,
      cleaners: 50,
      years: 10
    }

    let currentStep = 0

    const interval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setCounts({
        clients: Math.floor(targets.clients * progress),
        projects: Math.floor(targets.projects * progress),
        cleaners: Math.floor(targets.cleaners * progress),
        years: Math.floor(targets.years * progress)
      })

      if (currentStep >= steps) {
        setCounts(targets)
        clearInterval(interval)
      }
    }, stepDuration)
  }

  const stats = [
    { icon: 'fas fa-users', value: counts.clients, suffix: '+', label: 'Happy Clients' },
    { icon: 'fas fa-clipboard-check', value: counts.projects, suffix: '+', label: 'Projects Completed' },
    { icon: 'fas fa-user-tie', value: counts.cleaners, suffix: '+', label: 'Expert Cleaners' },
    { icon: 'fas fa-award', value: counts.years, suffix: '+', label: 'Years Experience' }
  ]

  return (
    <section className="stats" ref={containerRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <i className={`${stat.icon} stat-icon-fa`}></i>
              <h3>{stat.value}{stat.suffix}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
