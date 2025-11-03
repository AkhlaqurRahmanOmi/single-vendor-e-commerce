/**
 * Utility functions for the admin dashboard
 */

/**
 * Format currency values according to USD standards
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format numbers with thousand separators
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Format percentage values with proper signs
 */
export function formatPercentage(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/**
 * Format dates for display
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(dateObj);
}

/**
 * Format date and time for display
 */
export function formatDateTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateObj);
}

/**
 * Get trend color class based on value
 */
export function getTrendColor(value: number): string {
  if (value > 0) return 'admin-stat-positive';
  if (value < 0) return 'admin-stat-negative';
  return 'admin-stat-neutral';
}

/**
 * Get trend icon direction based on value
 */
export function getTrendDirection(value: number): 'up' | 'down' | 'neutral' {
  if (value > 0) return 'up';
  if (value < 0) return 'down';
  return 'neutral';
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Generate initials from name
 */
export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

/**
 * Get status color class
 */
export function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    active: 'admin-stat-positive',
    inactive: 'admin-stat-negative',
    pending: 'text-admin-warning-600 bg-admin-warning-50',
    processing: 'text-admin-primary-600 bg-admin-primary-50',
    shipped: 'text-admin-primary-600 bg-admin-primary-50',
    delivered: 'admin-stat-positive',
    cancelled: 'admin-stat-negative',
  };
  
  return statusColors[status.toLowerCase()] || 'admin-stat-neutral';
}

/**
 * Debounce function for search inputs
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Table and Data Utilities

/**
 * Sort function for table data
 */
export function sortData<T>(
  data: T[],
  field: keyof T,
  direction: 'asc' | 'desc'
): T[] {
  return [...data].sort((a, b) => {
    const aValue = a[field];
    const bValue = b[field];
    
    // Handle null/undefined values
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return direction === 'asc' ? -1 : 1;
    if (bValue == null) return direction === 'asc' ? 1 : -1;
    
    // Handle different data types
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      const comparison = aValue.toLowerCase().localeCompare(bValue.toLowerCase());
      return direction === 'asc' ? comparison : -comparison;
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return direction === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    if (aValue instanceof Date && bValue instanceof Date) {
      const comparison = aValue.getTime() - bValue.getTime();
      return direction === 'asc' ? comparison : -comparison;
    }
    
    // Fallback to string comparison
    const aStr = String(aValue).toLowerCase();
    const bStr = String(bValue).toLowerCase();
    const comparison = aStr.localeCompare(bStr);
    return direction === 'asc' ? comparison : -comparison;
  });
}

/**
 * Filter data based on search query
 */
export function filterBySearch<T>(
  data: T[],
  query: string,
  searchFields: (keyof T)[]
): T[] {
  if (!query.trim()) return data;
  
  const lowercaseQuery = query.toLowerCase().trim();
  
  return data.filter(item =>
    searchFields.some(field => {
      const value = item[field];
      if (value == null) return false;
      return String(value).toLowerCase().includes(lowercaseQuery);
    })
  );
}

/**
 * Filter data based on multiple criteria
 */
export function filterData<T>(
  data: T[],
  filters: Record<string, any>
): T[] {
  return data.filter(item => {
    return Object.entries(filters).every(([key, filterValue]) => {
      if (filterValue == null || filterValue === '' || filterValue === 'all') {
        return true;
      }
      
      const itemValue = (item as any)[key];
      
      // Handle array filters (e.g., roles)
      if (Array.isArray(itemValue)) {
        return itemValue.includes(filterValue);
      }
      
      // Handle boolean filters
      if (typeof filterValue === 'boolean') {
        return itemValue === filterValue;
      }
      
      // Handle date range filters
      if (typeof filterValue === 'object' && filterValue.from && filterValue.to) {
        const itemDate = new Date(itemValue);
        const fromDate = new Date(filterValue.from);
        const toDate = new Date(filterValue.to);
        return itemDate >= fromDate && itemDate <= toDate;
      }
      
      // Handle range filters (e.g., orderCount)
      if (typeof filterValue === 'object' && (filterValue.min != null || filterValue.max != null)) {
        const numValue = Number(itemValue);
        if (filterValue.min != null && numValue < filterValue.min) return false;
        if (filterValue.max != null && numValue > filterValue.max) return false;
        return true;
      }
      
      // Handle string/exact match filters
      return itemValue === filterValue;
    });
  });
}

/**
 * Paginate data
 */
export function paginateData<T>(
  data: T[],
  page: number,
  pageSize: number
): {
  data: T[];
  totalPages: number;
  totalItems: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
} {
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  
  return {
    data: data.slice(startIndex, endIndex),
    totalPages,
    totalItems,
    currentPage,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
  };
}

/**
 * Generate page numbers for pagination
 */
export function generatePageNumbers(
  currentPage: number,
  totalPages: number,
  maxVisible: number = 5
): (number | '...')[] {
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  
  const pages: (number | '...')[] = [];
  const halfVisible = Math.floor(maxVisible / 2);
  
  // Always show first page
  pages.push(1);
  
  let startPage = Math.max(2, currentPage - halfVisible);
  let endPage = Math.min(totalPages - 1, currentPage + halfVisible);
  
  // Adjust range if we're near the beginning or end
  if (currentPage <= halfVisible + 1) {
    endPage = Math.min(totalPages - 1, maxVisible - 1);
  }
  
  if (currentPage >= totalPages - halfVisible) {
    startPage = Math.max(2, totalPages - maxVisible + 2);
  }
  
  // Add ellipsis if there's a gap after first page
  if (startPage > 2) {
    pages.push('...');
  }
  
  // Add middle pages
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  
  // Add ellipsis if there's a gap before last page
  if (endPage < totalPages - 1) {
    pages.push('...');
  }
  
  // Always show last page (if more than 1 page)
  if (totalPages > 1) {
    pages.push(totalPages);
  }
  
  return pages;
}

/**
 * Calculate statistics from data
 */
export function calculateStats<T>(
  data: T[],
  field: keyof T
): {
  total: number;
  average: number;
  min: number;
  max: number;
} {
  if (data.length === 0) {
    return { total: 0, average: 0, min: 0, max: 0 };
  }
  
  const values = data
    .map(item => Number(item[field]))
    .filter(value => !isNaN(value));
  
  if (values.length === 0) {
    return { total: 0, average: 0, min: 0, max: 0 };
  }
  
  const total = values.reduce((sum, value) => sum + value, 0);
  const average = total / values.length;
  const min = Math.min(...values);
  const max = Math.max(...values);
  
  return { total, average, min, max };
}

/**
 * Group data by a specific field
 */
export function groupBy<T>(
  data: T[],
  field: keyof T
): Record<string, T[]> {
  return data.reduce((groups, item) => {
    const key = String(item[field]);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {} as Record<string, T[]>);
}

/**
 * Search functionality helper with highlighting
 */
export function highlightSearchTerm(text: string, searchTerm: string): string {
  if (!searchTerm.trim()) return text;
  
  const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}
/*
*
 * Search functionality helper with highlighting (fixed version)
 */
export function highlightSearchTermFixed(text: string, searchTerm: string): string {
  if (!searchTerm.trim()) return text;
  
  const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedTerm})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}