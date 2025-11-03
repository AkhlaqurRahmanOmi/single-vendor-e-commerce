'use client';

import { useState, useCallback, useMemo } from 'react';
import { Order, OrderFilters as OrderFiltersType } from '@/lib/types/admin';
import {
  mockOrders,
  mockOrderStats,
  mockPaymentMethods,
  filterOrders,
  sortOrders
} from '@/lib/mock-data/orders-data';
import { useOrders } from '@/hooks/useOrders';
import OrderStats from '@/components/admin/orders/order-stats';
import OrderFilters from '@/components/admin/orders/order-filters';
import OrdersTable from '@/components/admin/orders/orders-table';
import OrderViewModal from '@/components/admin/orders/order-view-modal';
import { Button } from '@/components/ui/button';
import { Plus, Download, Upload } from 'lucide-react';

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<OrderFiltersType>({
    status: 'all',
    paymentStatus: 'all',
    paymentMethod: 'all',
    dateRange: {},
    totalRange: {}
  });
  const [sortField, setSortField] = useState<keyof Order>('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  // Modal states
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  // Fetch orders from API with TanStack Query
  const { data: apiResponse, error, isLoading } = useOrders({
    page: 1,
    limit: 100,
    status: filters.status !== 'all' ? filters.status : undefined
  });

  // Use API data or fallback to mock data
  const orders = apiResponse || mockOrders;

  // Filter and sort orders
  const filteredAndSortedOrders = useMemo(() => {
    const filtered = filterOrders(orders, filters, searchQuery);
    return sortOrders(filtered, sortField, sortDirection);
  }, [orders, searchQuery, filters, sortField, sortDirection]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleFilterChange = useCallback((newFilters: OrderFiltersType) => {
    setFilters(newFilters);
  }, []);

  const handleFilterReset = useCallback(() => {
    setSearchQuery('');
    setFilters({
      status: 'all',
      paymentStatus: 'all',
      paymentMethod: 'all',
      dateRange: {},
      totalRange: {}
    });
  }, []);

  const handleSort = useCallback((field: keyof Order, direction: 'asc' | 'desc') => {
    setSortField(field);
    setSortDirection(direction);
  }, []);

  const handleOrderSelect = useCallback((order: Order) => {
    setSelectedOrder(order);
    setIsViewModalOpen(true);
  }, []);

  const handleEditOrder = useCallback((order: Order) => {
    // TODO: Open order edit modal
    console.log('Edit order:', order);
    setIsViewModalOpen(false);
  }, []);

  const handleUpdateStatus = useCallback((orderId: number, status: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status, updatedAt: new Date().toISOString() }
        : order
    ));
  }, []);

  const handleNewOrder = useCallback(() => {
    // TODO: Open new order modal
    console.log('Create new order');
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsViewModalOpen(false);
    setSelectedOrder(null);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-600 mt-1">
            Manage customer orders and track fulfillment
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button 
            onClick={handleNewOrder}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            New Order
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <OrderStats stats={mockOrderStats} />

      {/* Filters */}
      <OrderFilters
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        onReset={handleFilterReset}
        paymentMethods={mockPaymentMethods}
      />

      {/* Orders Table */}
      <OrdersTable
        orders={filteredAndSortedOrders}
        onOrderSelect={handleOrderSelect}
        onSort={handleSort}
        sortField={sortField}
        sortDirection={sortDirection}
        onEdit={handleEditOrder}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* Results Summary */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {filteredAndSortedOrders.length} of {orders.length} orders
          </span>
          <span>
            Total value: {mockOrderStats.totalRevenue.toLocaleString('en-US', { 
              style: 'currency', 
              currency: 'USD' 
            })}
          </span>
        </div>
      </div>

      {/* Modals */}
      <OrderViewModal
        order={selectedOrder}
        isOpen={isViewModalOpen}
        onClose={handleCloseModal}
        onEdit={handleEditOrder}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}