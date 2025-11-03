'use client';

import { OrderStatsProps } from '@/lib/types/admin';
import { formatCurrency, formatNumber } from '@/lib/utils/admin-utils';
import { 
  ShoppingCart, 
  Clock, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle,
  DollarSign,
  TrendingUp
} from 'lucide-react';

export default function OrderStats({ stats, isLoading = false }: OrderStatsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="h-12 w-12 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: 'text-blue-600 bg-blue-50',
      format: 'number' as const
    },
    {
      title: 'Total Revenue',
      value: stats.totalRevenue,
      icon: DollarSign,
      color: 'text-green-600 bg-green-50',
      format: 'currency' as const
    },
    {
      title: 'Average Order Value',
      value: stats.averageOrderValue,
      icon: TrendingUp,
      color: 'text-purple-600 bg-purple-50',
      format: 'currency' as const
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      color: 'text-yellow-600 bg-yellow-50',
      format: 'number' as const
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stat.format === 'currency' 
                    ? formatCurrency(stat.value)
                    : formatNumber(stat.value)
                  }
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Status Overview */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Status Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-yellow-500 mr-2" />
                <span className="text-sm text-gray-600">Pending</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {formatNumber(stats.pendingOrders)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Package className="h-4 w-4 text-blue-500 mr-2" />
                <span className="text-sm text-gray-600">Processing</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {formatNumber(stats.processingOrders)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Truck className="h-4 w-4 text-purple-500 mr-2" />
                <span className="text-sm text-gray-600">Shipped</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {formatNumber(stats.shippedOrders)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span className="text-sm text-gray-600">Delivered</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {formatNumber(stats.deliveredOrders)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <XCircle className="h-4 w-4 text-red-500 mr-2" />
                <span className="text-sm text-gray-600">Cancelled</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {formatNumber(stats.cancelledOrders)}
              </span>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {stats.recentOrders.map((order, index) => (
              <div key={order.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-600">
                        #{index + 1}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-gray-500">
                      {order.customerName}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {formatCurrency(order.total)}
                  </p>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    order.status === 'delivered' ? 'text-green-600 bg-green-50' :
                    order.status === 'shipped' ? 'text-purple-600 bg-purple-50' :
                    order.status === 'processing' ? 'text-blue-600 bg-blue-50' :
                    order.status === 'pending' ? 'text-yellow-600 bg-yellow-50' :
                    'text-red-600 bg-red-50'
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}