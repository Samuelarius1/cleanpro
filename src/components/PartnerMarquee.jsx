import '../styles/partner-marquee.css'

export default function PartnerMarquee() {
  const partners = [
    { id: 1, name: 'Kärcher', logo: 'K', color: '#FFD700', bg: '#FFD700' },
    { id: 2, name: 'Dyson', logo: 'D', color: '#FF1493', bg: '#FF1493' },
    { id: 3, name: 'Ecolab', logo: 'E', color: '#228B22', bg: '#228B22' },
    { id: 4, name: '3M', logo: '3M', color: '#FF6347', bg: '#FF6347' },
    { id: 5, name: 'Nilfisk', logo: 'N', color: '#4169E1', bg: '#4169E1' },
    { id: 6, name: 'Diversey', logo: 'DV', color: '#32CD32', bg: '#32CD32' },
    { id: 7, name: 'Bissell', logo: 'B', color: '#FF8C00', bg: '#FF8C00' },
    { id: 8, name: 'Rubbermaid', logo: 'R', color: '#8B4513', bg: '#8B4513' },
  ]

  return (
    <div className="partner-marquee-section">
      <div className="marquee-label">Trusted Partners & Suppliers</div>
      <div className="marquee-container">
        <div className="marquee-content">
          {partners.map((partner) => (
            <div key={partner.id} className="partner-item">
              <div className="partner-logo" style={{ backgroundColor: partner.bg, color: 'white' }}>
                {partner.logo}
              </div>
              <span className="partner-name">{partner.name}</span>
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {partners.map((partner) => (
            <div key={`${partner.id}-dup`} className="partner-item">
              <div className="partner-logo" style={{ backgroundColor: partner.bg, color: 'white' }}>
                {partner.logo}
              </div>
              <span className="partner-name">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
