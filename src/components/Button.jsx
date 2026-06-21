import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/button-system.css'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  icon,
  iconPosition = 'right',
  loading = false,
  disabled = false,
  ...props
}) {
  const buttonClass = `btn btn-${variant} btn-${size} ${className}`.trim()
  
  const content = (
    <>
      {icon && iconPosition === 'left' && <i className={`fas ${icon}`}></i>}
      {children}
      {icon && iconPosition === 'right' && <i className={`fas ${icon}`}></i>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={buttonClass} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={buttonClass} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button
      className={buttonClass}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <i className="fas fa-spinner fa-spin"></i>
          Loading...
        </>
      ) : (
        content
      )}
    </button>
  )
}
