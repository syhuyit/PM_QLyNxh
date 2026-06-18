import React from 'react';

function Button({ children, variant = 'primary', onClick, disabled, type = 'button', icon, className = '' }) {
  const variantClass = {
    primary: 'btn-primary-custom',
    success: 'btn-success-custom',
    danger: 'btn-danger-custom',
    warning: 'btn-warning-custom',
    outline: 'btn-outline-custom'
  }[variant] || 'btn-primary-custom';

  return (
    <button
      type={type}
      className={`btn-custom ${variantClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}

export default Button;
