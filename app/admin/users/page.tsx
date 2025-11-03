'use client';

import { useState, useCallback, useMemo } from 'react';
import { User, UserFilters as UserFiltersType } from '@/lib/types/admin';
import { mockUsers, mockUserStats, filterUsers, sortUsers } from '@/lib/mock-data/users-data';
import { useUsers } from '@/hooks/useUsers';
import UserStats from '@/components/admin/users/user-stats';
import UserFilters from '@/components/admin/users/user-filters';
import UsersTable from '@/components/admin/users/users-table';
import { Button } from '@/components/ui/button';
import { UserPlus, Search } from 'lucide-react';

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<UserFiltersType>({
    status: 'all',
    role: 'all',
    dateRange: {},
    orderCount: {}
  });
  const [sortField, setSortField] = useState<keyof User>('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  // Fetch users from API with TanStack Query
  const { data: apiResponse, error, isLoading } = useUsers({
    page: 1,
    limit: 100,
    search: searchQuery,
    status: filters.status !== 'all' ? filters.status : undefined
  });

  // Use API data or fallback to mock data
  const usersData = apiResponse || mockUsers;

  // Filter and sort users
  const filteredAndSortedUsers = useMemo(() => {
    let filtered = filterUsers(usersData, {
      search: searchQuery,
      status: filters.status,
      role: filters.role
    });

    // Apply date range filter if provided
    if (filters.dateRange.from || filters.dateRange.to) {
      filtered = filtered.filter(user => {
        const userDate = new Date(user.createdAt);
        if (filters.dateRange.from && userDate < filters.dateRange.from) return false;
        if (filters.dateRange.to && userDate > filters.dateRange.to) return false;
        return true;
      });
    }

    // Apply order count filter if provided
    if (filters.orderCount.min !== undefined || filters.orderCount.max !== undefined) {
      filtered = filtered.filter(user => {
        if (filters.orderCount.min !== undefined && user.totalOrders < filters.orderCount.min) return false;
        if (filters.orderCount.max !== undefined && user.totalOrders > filters.orderCount.max) return false;
        return true;
      });
    }

    return sortUsers(filtered, sortField, sortDirection);
  }, [usersData, searchQuery, filters, sortField, sortDirection]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleFilterChange = useCallback((newFilters: UserFiltersType) => {
    setFilters(newFilters);
  }, []);

  const handleReset = useCallback(() => {
    setSearchQuery('');
    setFilters({
      status: 'all',
      role: 'all',
      dateRange: {},
      orderCount: {}
    });
  }, []);

  const handleSort = useCallback((field: keyof User, direction: 'asc' | 'desc') => {
    setSortField(field);
    setSortDirection(direction);
  }, []);

  const handleUserSelect = useCallback((user: User) => {
    // Navigate to user details page
    window.location.href = `/admin/users/${user.id}`;
  }, []);

  const handleEdit = useCallback((user: User) => {
    // TODO: Implement edit functionality
    console.log('Edit user:', user);
  }, []);

  const handleDelete = useCallback((userId: number) => {
    // TODO: Implement delete functionality
    console.log('Delete user:', userId);
  }, []);

  const handleToggleStatus = useCallback((userId: number) => {
    // TODO: Implement toggle status functionality
    console.log('Toggle status for user:', userId);
  }, []);

  const handleAddUser = useCallback(() => {
    // TODO: Implement add user functionality
    console.log('Add new user');
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-600 mt-1">
            Manage and monitor user accounts, roles, and activity
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative hidden sm:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Quick search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <Button onClick={handleAddUser} className="flex items-center space-x-2">
            <UserPlus className="h-4 w-4" />
            <span>Add User</span>
          </Button>
        </div>
      </div>

      {/* User Statistics */}
      <UserStats stats={mockUserStats} isLoading={isLoading} />

      {/* Filters */}
      <UserFilters
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        onReset={handleReset}
        totalUsers={usersData.length}
        filteredUsers={filteredAndSortedUsers.length}
      />

      {/* Users Table */}
      <UsersTable
        users={filteredAndSortedUsers}
        isLoading={isLoading}
        onUserSelect={handleUserSelect}
        onSort={handleSort}
        sortField={sortField}
        sortDirection={sortDirection}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
}