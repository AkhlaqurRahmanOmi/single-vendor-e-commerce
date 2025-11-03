'use client';

import { StatsCards } from '@/components/admin/dashboard/stats-cards';
import { SalesChart, OrdersChart } from '@/components/admin/dashboard/charts';
import { useDashboardStats } from '@/hooks/useDashboard';
import { mockDashboardStats } from '@/lib/mock-data/dashboard-stats';
import { mockSalesData, mockOrderStatusData } from '@/lib/mock-data/chart-data';

export default function AdminDashboard() {
  // TODO: Enable when backend endpoint is ready
  // const { data: dashboardData, error, isLoading } = useDashboardStats();

  // Using mock data for now (backend endpoint returns 403)
  const stats = mockDashboardStats;
  const error = null;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome to your admin dashboard. Here's an overview of your business metrics.
        </p>
      </div>

      {/* Show error if API fails */}
      {error && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <p className="text-yellow-800 dark:text-yellow-200 text-sm">
            ⚠️ Unable to fetch live data. Showing cached data. {error.message}
          </p>
        </div>
      )}

      {/* Statistics Cards */}
      <StatsCards data={stats} />

      {/* Charts - Using mock data for now */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <SalesChart data={mockSalesData} />
        <OrdersChart data={mockOrderStatusData} />
      </div>

      <div className="admin-card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Inventory Alerts
        </h3>
        <div className="text-gray-600 dark:text-gray-400">
          Inventory alerts component will be implemented in task 5
        </div>
      </div>
    </div>
  );
}
