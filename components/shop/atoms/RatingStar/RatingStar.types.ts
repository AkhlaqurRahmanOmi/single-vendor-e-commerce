import { ReactElement } from 'react';

export type RatingStarSize = 'sm' | 'md' | 'lg';
export type RatingStarVariant = 'filled' | 'half' | 'empty';

export interface RatingStarProps {
  /**
   * Star size
   * @default 'md'
   */
  size?: RatingStarSize;

  /**
   * Star fill variant
   * @default 'filled'
   */
  variant?: RatingStarVariant;

  /**
   * Custom star icon (overrides default)
   */
  icon?: ReactElement;

  /**
   * Color class for filled state
   * @example 'text-yellow-400' or 'text-orange-500'
   */
  fillColor?: string;

  /**
   * Color class for empty state
   * @example 'text-gray-300' or 'text-gray-400'
   */
  emptyColor?: string;

  /**
   * Additional CSS classes
   */
  className?: string;

  /**
   * Click handler
   */
  onClick?: () => void;
}
