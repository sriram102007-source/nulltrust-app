/**
 * Input Component
 * Reusable input field component with maroon theme
 */

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
  fullWidth?: boolean;
}

export default function Input({
  label,
  error,
  helper,
  fullWidth = true,
  className = '',
  ...props
}: InputProps) {
  const baseStyles =
    'px-4 py-2.5 border rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-transparent';

  const borderStyles = error
    ? 'border-red-500 bg-red-50'
    : 'border-stone-300 bg-white hover:border-stone-400';

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <div className={widthStyle}>
      {label && (
        <label className="block text-sm font-semibold text-stone-900 mb-2">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <input
        {...props}
        className={`${baseStyles} ${borderStyles} ${widthStyle} ${className}`}
      />

      {error && (
        <p className="mt-1 text-sm font-medium text-red-600">{error}</p>
      )}
      {helper && !error && (
        <p className="mt-1 text-sm text-stone-600">{helper}</p>
      )}
    </div>
  );
}
