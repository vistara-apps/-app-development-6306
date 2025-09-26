import React from 'react'

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card p-6'
  
  const variantClasses = {
    default: '',
    highlighted: 'ring-2 ring-primary/20',
    interactive: 'hover:shadow-modal transition-shadow cursor-pointer'
  }

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card