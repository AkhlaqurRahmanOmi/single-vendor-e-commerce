'use client';

import { useState, useEffect } from 'react';
import type { UserFilters } from '@/lib/types/admin';
import { Search, Filter, X, Calendar, Users, Shield, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UserFiltersProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: UserFilters) => void;
  onReset: () => void;
  totalUsers?: number;
  filteredUsers?: number;
}

interface FilterDropdownProps {
  label: string;
  value: string;
  options: { value: string; label: string; count?: number }[];
  onChange: (value: string) => void;
  icon?: React.ReactNode;
}

const FilterDropdown = ({ label, value, options, onChange, icon }: FilterDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center space-x-2 px-3 py-2 text-sm border rounded-lg
          hover:bg-gray-50 transition-colors duration-200
          ${value !== 'all' 
            ? 'bg-blue-50 border-blue-200 text-blue-700' 
            : 'bg-white border-gray-300 text-gray-700'
          }
        `}
      >
        {icon}
        <span>{label}</span>
        <div className="flex items-center space-x-1">
          {value !== 'all' && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
              {options.find(opt => opt.value === value)?.label}
            </span>
          )}
          <Filter className="h-4 w-4" />
        </div>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
            <div className="py-1">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors duration-200
                    ${value === option.value ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span>{option.label}</span>
                    {option.count !== undefined && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        {option.count}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const DateRangePicker = ({ 
  value, 
  onChange 
}: { 
  value: { from?: Date; to?: Date }; 
  onChange: (range: { from?: Date; to?: Date }) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempRange, setTempRange] = useState(value);

  const formatDate = (date?: Date) => {
    if (!date) return '';
    return date.toISOString().split('T')[0];
  };

  const parseDate = (dateString: string) => {
    return dateString ? new Date(dateString) : undefined;
  };

  const hasDateRange = value.from || value.to;

  const applyRange = () => {
    onChange(tempRange);
    setIsOpen(false);
  };

  const clearRange = () => {
    const emptyRange = { from: undefined, to: undefined };
    setTempRange(emptyRange);
    onChange(emptyRange);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center space-x-2 px-3 py-2 text-sm border rounded-lg
          hover:bg-gray-50 transition-colors duration-200
          ${hasDateRange 
            ? 'bg-blue-50 border-blue-200 text-blue-700' 
            : 'bg-white border-gray-300 text-gray-700'
          }
        `}
      >
        <Calendar className="h-4 w-4" />
        <span>Date Range</span>
        {hasDateRange && (
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
            Active
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  value={formatDate(tempRange.from)}
                  onChange={(e) => setTempRange({
                    ...tempRange,
                    from: parseDate(e.target.value)
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  value={formatDate(tempRange.to)}
                  onChange={(e) => setTempRange({
                    ...tempRange,
                    to: parseDate(e.target.value)
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-between space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearRange}
                  className="flex-1"
                >
                  Clear
                </Button>
                <Button
                  size="sm"
                  onClick={applyRange}
                  className="flex-1"
                >
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default function UserFilters({
  onSearch,
  onFilterChange,
  onReset,
  totalUsers = 0,
  filteredUsers = 0
}: UserFiltersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<UserFilters>({
    status: 'all',
    role: 'all',
    dateRange: {},
    orderCount: {}
  });

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, onSearch]);

  // Update filters when they change
  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  const updateFilter = <K extends keyof UserFilters>(
    key: K,
    value: UserFilters[K]
  ) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleReset = () => {
    setSearchQuery('');
    setFilters({
      status: 'all',
      role: 'all',
      dateRange: {},
      orderCount: {}
    });
    onReset();
  };

  const hasActiveFilters = 
    searchQuery !== '' ||
    filters.status !== 'all' ||
    filters.role !== 'all' ||
    filters.dateRange.from ||
    filters.dateRange.to ||
    filters.orderCount.min ||
    filters.orderCount.max;

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' }
  ];

  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'USER', label: 'User' },
    { value: 'ADMIN', label: 'Admin' }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-3">
        <FilterDropdown
          label="Status"
          value={filters.status}
          options={statusOptions}
          onChange={(value) => updateFilter('status', value as 'all' | 'active' | 'inactive')}
          icon={<Users className="h-4 w-4" />}
        />

        <FilterDropdown
          label="Role"
          value={filters.role}
          options={roleOptions}
          onChange={(value) => updateFilter('role', value as 'all' | 'USER' | 'ADMIN')}
          icon={<Shield className="h-4 w-4" />}
        />

        <DateRangePicker
          value={filters.dateRange}
          onChange={(range) => updateFilter('dateRange', range)}
        />

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </Button>
        )}
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-gray-600 pt-2 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <span>
            Showing <span className="font-medium text-gray-900">{filteredUsers}</span> of{' '}
            <span className="font-medium text-gray-900">{totalUsers}</span> users
          </span>
          
          {hasActiveFilters && (
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
              <span className="text-blue-600 font-medium">Filters active</span>
            </div>
          )}
        </div>

        {hasActiveFilters && (
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500">
              {Math.round((filteredUsers / totalUsers) * 100)}% of total
            </span>
          </div>
        )}
      </div>
    </div>
  );
}