export function CurvedDividerTop({ color1 = '#0F3A7D', color2 = '#FFA500' }) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      style={{ display: 'block', width: '100%', height: 'auto' }}
    >
      <defs>
        <linearGradient id="curve-gradient-top" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>
      </defs>
      <path
        d="M 0,40 Q 300,0 600,40 T 1200,40 L 1200,120 L 0,120 Z"
        fill="url(#curve-gradient-top)"
      />
    </svg>
  )
}

export function CurvedDividerBottom({ color1 = '#FFF8F0', color2 = '#0F3A7D' }) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      style={{ display: 'block', width: '100%', height: 'auto' }}
    >
      <defs>
        <linearGradient id="curve-gradient-bottom" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>
      </defs>
      <path
        d="M 0,80 Q 300,120 600,80 T 1200,80 L 1200,0 L 0,0 Z"
        fill="url(#curve-gradient-bottom)"
      />
    </svg>
  )
}

export function CurvedDividerWave({ color = '#0F3A7D' }) {
  return (
    <svg
      viewBox="0 0 1200 100"
      preserveAspectRatio="none"
      style={{ display: 'block', width: '100%', height: 'auto' }}
    >
      <path
        d="M 0,30 Q 150,60 300,30 T 600,30 T 900,30 T 1200,30 L 1200,100 L 0,100 Z"
        fill={color}
      />
    </svg>
  )
}
