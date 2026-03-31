/**
 * Card Component - Reusable card container
 */
import React from 'react';

const Card = ({ children, className = '', onClick, hover = true }) => {
  const baseClasses = 'bg-white rounded-2xl shadow-soft p-6 border border-gray-100';
  const hoverClass = hover ? 'hover:shadow-medium transition-all duration-300 cursor-pointer' : '';
  
  const Component = onClick ? 'button' : 'div';
  
  return (
    <Component
      className={`${baseClasses} ${hoverClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </Component>
  );
};

export default Card;
