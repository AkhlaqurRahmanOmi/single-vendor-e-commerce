'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ChartContainerProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  isLoading?: boolean;
  error?: string | null;
  className?: string;
  height?: number | 'auto';
  onRetry?: () => void;
}

/**
 * Reusable chart wrapper component with loading states, error handling, and responsive sizing
 * Provides consistent styling and behavior for all chart components
 */
export function ChartContainer({
  children,
  title,
  description,
  isLoading = false,
  error = null,
  className,
  height = 400,
  onRetry
}: ChartContainerProps) {
  if (error) {
    return (
      <div className={cn(
        "bg-white rounded-lg border border-gray-200 p-6",
        className
      )}>
        {title && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
        )}
        <div 
          className="flex flex-col items-center justify-center text-center"
          style={{ height: height === 'auto' ? 'auto' : `${height}px` }}
        >
          <div className="text-red-500 mb-2">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">
            Failed to load chart
          </h4>
          <p className="text-sm text-gray-600 mb-4 max-w-sm">
            {error}
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "bg-white rounded-lg border border-gray-200 p-6 transition-all duration-200",
      className
    )}>
      {title && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {description && (
            <p className="text-sm text-gray-600 mt-1">{description}</p>
          )}
        </div>
      )}
      
      <div 
        className="relative"
        style={{ height: height === 'auto' ? 'auto' : `${height}px` }}
      >
        {isLoading ? (
          <ChartSkeleton height={typeof height === 'number' ? height : 400} />
        ) : (
          <div className="w-full">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Skeleton loading animation for charts
 */
function ChartSkeleton({ height }: { height: number }) {
  return (
    <div 
      className="animate-pulse flex flex-col justify-end space-x-2 p-4"
      style={{ height: `${height}px` }}
    >
      {/* Chart bars skeleton */}
      <div className="flex items-end justify-between h-full space-x-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="bg-gray-200 rounded-t-sm flex-1"
            style={{
              height: `${Math.random() * 60 + 20}%`,
              animationDelay: `${i * 100}ms`
            }}
          />
        ))}
      </div>
      
      {/* X-axis skeleton */}
      <div className="flex justify-between mt-4 space-x-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-3 bg-gray-200 rounded flex-1"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Alternative skeleton for doughnut/pie charts
 */
export function DoughnutChartSkeleton({ height }: { height: number }) {
  return (
    <div 
      className="animate-pulse flex items-center justify-center"
      style={{ height: `${height}px` }}
    >
      <div className="relative">
        {/* Outer circle */}
        <div 
          className="rounded-full border-8 border-gray-200"
          style={{ 
            width: `${Math.min(height * 0.7, 200)}px`,
            height: `${Math.min(height * 0.7, 200)}px`
          }}
        />
        {/* Inner circle */}
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-white border-4 border-gray-100"
          style={{ 
            width: `${Math.min(height * 0.35, 100)}px`,
            height: `${Math.min(height * 0.35, 100)}px`
          }}
        />
        {/* Center text skeleton */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="h-6 w-12 bg-gray-200 rounded mb-2 mx-auto" />
          <div className="h-4 w-16 bg-gray-200 rounded mx-auto" />
        </div>
      </div>
    </div>
  );
}

/**
 * Line chart skeleton
 */
export function LineChartSkeleton({ height }: { height: number }) {
  return (
    <div 
      className="animate-pulse p-4"
      style={{ height: `${height}px` }}
    >
      {/* Y-axis labels */}
      <div className="flex">
        <div className="flex flex-col justify-between h-full w-12 pr-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-3 bg-gray-200 rounded w-8" />
          ))}
        </div>
        
        {/* Chart area */}
        <div className="flex-1 relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-px bg-gray-100 w-full" />
            ))}
          </div>
          
          {/* Line path skeleton */}
          <div className="absolute inset-0 flex items-center">
            <svg className="w-full h-full">
              <path
                d={`M 0,${height * 0.6} Q ${height * 0.2},${height * 0.4} ${height * 0.4},${height * 0.5} T ${height * 0.8},${height * 0.3}`}
                stroke="#e5e7eb"
                strokeWidth="3"
                fill="none"
                className="animate-pulse"
              />
            </svg>
          </div>
        </div>
      </div>
      
      {/* X-axis labels */}
      <div className="flex justify-between mt-4 ml-12">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-3 bg-gray-200 rounded w-12" />
        ))}
      </div>
    </div>
  );
}

export default ChartContainer;
