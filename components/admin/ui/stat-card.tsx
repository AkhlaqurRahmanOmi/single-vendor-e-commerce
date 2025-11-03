'use client';

import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCurrency, formatNumber, formatPercentage, getTrendColor, getTrendDirection } from '@/lib/utils/admin-utils';
import { StatCardProps } from '@/lib/types/admin';

/**
 * Individual statistic card component with icon, value, and trend indicator
 * Supports currency, number, and percentage formatting with loading states
 */
export function StatCard({
  title,
  value,
  change,
  period,
  icon: Icon,
  format,
  isLoading = false,
}: StatCardProps) {
  // Format the main value based on the specified format
  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return formatCurrency(val);
      case 'percentage':
        return formatPercentage(val);
      case 'number':
      default:
        return formatNumber(val);
    }
  };

  // Get trend direction and color
  const trendDirection = getTrendDirection(change);
  const trendColorClass = getTrendColor(change);

  // Get appropriate trend icon
  const TrendIcon = trendDirection === 'up' ? TrendingUp : trendDirection === 'down' ? TrendingDown : Minus;

  if (isLoading) {
    return (
      <div className="admin-card p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            {/* Title skeleton */}
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
            {/* Value skeleton */}
            <div className="h-8 w-32 bg-gray-200 rounded animate-pulse" />
            {/* Change skeleton */}
            <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
          </div>
          {/* Icon skeleton */}
          <div className="h-12 w-12 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="admin-card-hover p-6 transition-all admin-duration-200 hover:scale-[1.02]">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          {/* Card title */}
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          
          {/* Main value with animated counter effect */}
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {formatValue(value)}
          </div>
          
          {/* Trend indicator */}
          <div className="flex items-center space-x-1">
            <div className={cn(
              'flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium',
              trendColorClass
            )}>
              <TrendIcon className="h-3 w-3" />
              <span>{formatPercentage(Math.abs(change))}</span>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {period}
            </span>
          </div>
        </div>
        
        {/* Icon with background */}
        <div className="flex-shrink-0">
          <div className="h-12 w-12 bg-admin-primary-50 dark:bg-admin-primary-50 rounded-lg flex items-center justify-center">
            <Icon className="h-6 w-6 text-admin-primary-600 dark:text-admin-primary-600" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton loading state for StatCard
 */
export function StatCardSkeleton() {
  return (
    <div className="admin-card p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-8 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        </div>
        <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
      </div>
    </div>
  );
}