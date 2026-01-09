/**
 * Button Component
 * Reusable button component with maroon theme
 */

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
  disabled?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  // Base styles
  const baseStyles =
    'font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  // Size styles
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  // Variant styles
  const variantStyles = {
    primary:
      'bg-maroon-500 text-white hover:bg-maroon-600 focus:ring-maroon-500',
    secondary:
      'bg-stone-200 text-stone-900 hover:bg-stone-300 focus:ring-maroon-500',
    outline:
      'border-2 border-maroon-500 text-maroon-500 hover:bg-maroon-50 focus:ring-maroon-500',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      {...props}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
    >
      {children}
    </button>
  );
}
