import React from 'react';

export const Badge = ({ label, type = 'student', className = '' }) => {
  // Normalize type
  const normType = type.toLowerCase().replace('&', '').replace(' ', '-');
  
  return (
    <span className={`badge badge-${normType} ${className}`}>
      {label}
    </span>
  );
};

export default Badge;
