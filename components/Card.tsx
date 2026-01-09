/**
 * Card Component
 * Reusable card component for consistent layout and styling
 */

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = '',
  hoverable = false,
  onClick,
}: CardProps) {
  const baseStyles =
    'bg-white rounded-lg border border-stone-200 p-6 shadow-sm transition-all duration-200';

  const interactiveStyles = hoverable
    ? 'hover:border-maroon-300 hover:shadow-md cursor-pointer'
    : '';

  return (
    <div
      className={`${baseStyles} ${interactiveStyles} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}
