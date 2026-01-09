/**
 * Badge Component
 * Used for trust level indicators
 */

import React from 'react';

interface BadgeProps {
  label: string;
  variant: 'low' | 'medium' | 'high';
  className?: string;
}

export default function Badge({
  label,
  variant,
  className = '',
}: BadgeProps) {
  const variantStyles = {
    low: 'bg-red-100 text-red-800 border border-red-300',
    medium:
      'bg-gold-100 text-gold-900 border border-gold-300',
    high: 'bg-green-100 text-green-800 border border-green-300',
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${variantStyles[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
