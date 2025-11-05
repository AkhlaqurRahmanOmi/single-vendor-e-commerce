import React, { cloneElement } from 'react';
import { RatingStarProps, RatingStarSize } from './RatingStar.types';

const sizeStyles: Record<RatingStarSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export const RatingStar: React.FC<RatingStarProps> = ({
  size = 'md',
  variant = 'filled',
  icon,
  fillColor = 'text-yellow-400',
  emptyColor = 'text-gray-300',
  className = '',
  onClick,
}) => {
  const sizeClass = sizeStyles[size];

  // Default star SVG for filled state
  const defaultFilledStar = (
    <svg className={`${sizeClass} ${fillColor}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  // Default star SVG for half state
  const defaultHalfStar = (
    <svg className={`${sizeClass}`} fill="none" viewBox="0 0 20 20">
      <defs>
        <linearGradient id="half">
          <stop offset="50%" stopColor="currentColor" className={fillColor} />
          <stop offset="50%" stopColor="currentColor" className={emptyColor} />
        </linearGradient>
      </defs>
      <path fill="url(#half)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  // Default star SVG for empty state
  const defaultEmptyStar = (
    <svg className={`${sizeClass} ${emptyColor}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  // Select default star based on variant
  const getDefaultStar = () => {
    if (variant === 'filled') return defaultFilledStar;
    if (variant === 'half') return defaultHalfStar;
    return defaultEmptyStar;
  };

  // If custom icon provided, clone it with proper sizing
  if (icon) {
    const existingClassName = (icon.props as { className?: string }).className || '';
    const newClassName = `${sizeClass} ${variant === 'filled' ? fillColor : variant === 'empty' ? emptyColor : ''} ${existingClassName}`.trim();

    return (
      <span className={`inline-flex ${onClick ? 'cursor-pointer' : ''} ${className}`} onClick={onClick}>
        {cloneElement(icon, {
          className: newClassName,
        } as React.Attributes)}
      </span>
    );
  }

  // Use default star
  return (
    <span className={`inline-flex ${onClick ? 'cursor-pointer' : ''} ${className}`} onClick={onClick}>
      {getDefaultStar()}
    </span>
  );
};
