'use client';

import { UserStatistics, User } from '@/lib/types/admin';
import { 
  Users, 
  UserCheck, 
  UserPlus, 
  ShoppingCart, 
  TrendingUp, 
  TrendingDown,
  Crown,
  DollarSign
} from 'lucide-react';

interface UserStatsProps {
  stats: UserStatistics;
  isLoading?: boolean;
}

interface StatCardProps {
  title: string;
  value: number | string;
  change?: number;
  period?: string;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'purple' | 'orange';
  format?: 'number' | 'currency' | 'percentage';
}

const StatCard = ({ 
  title, 
  value, 
  change, 
  period, 
  icon, 
  color, 
  format = 'number' 
}: StatCardProps) => {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      border: 'border-blue-200'
    },
    green: {
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      border: 'border-green-200'
    },
    purple: {
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      border: 'border-purple-200'
    },
    orange: {
      bg: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      border: 'border-orange-200'
    }
  };

  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val;
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD'
        }).format(val);
      case 'percentage':
        return `${val}%`;
      default:
        return new Intl.NumberFormat('en-US').format(val);
    }
  };

  const classes = colorClasses[color];

  return (
    <div className={`
      ${classes.bg} ${classes.border} border rounded-lg p-6 
      hover:shadow-md transition-all duration-300 ease-in-out
      transform hover:-translate-y-1
    `}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mb-2">
            {formatValue(value)}
          </p>
          
          {change !== undefined && period && (
            <div className="flex items-center space-x-1">
              {change >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${
                change >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {change >= 0 ? '+' : ''}{change}%
              </span>
              <span className="text-sm text-gray-500">{period}</span>
            </div>
          )}
        </div>
        
        <div className={`${classes.iconBg} p-3 rounded-lg`}>
          <div className={classes.iconColor}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

const TopSpenderCard = ({ user, rank }: { user: User; rank: number }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case 2:
        return <div className="h-4 w-4 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>;
      case 3:
        return <div className="h-4 w-4 bg-orange-400 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>;
      default:
        return <div className="h-4 w-4 bg-gray-300 rounded-full flex items-center justify-center text-white text-xs font-bold">{rank}</div>;
    }
  };

  return (
    <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
      <div className="flex items-center space-x-2">
        {getRankIcon(rank)}
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <span className="text-white font-semibold text-sm">
            {getInitials(user.firstName, user.lastName)}
          </span>
        </div>
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {user.firstName} {user.lastName}
        </p>
        <p className="text-xs text-gray-500 truncate">{user.email}</p>
      </div>
      
      <div className="text-right">
        <p className="text-sm font-semibold text-gray-900">
          {formatCurrency(user.totalSpent)}
        </p>
        <p className="text-xs text-gray-500">
          {user.totalOrders} orders
        </p>
      </div>
    </div>
  );
};

const LoadingSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-6 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </div>
          <div className="h-12 w-12 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    ))}
  </div>
);

export default function UserStats({ stats, isLoading = false }: UserStatsProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  // Calculate growth percentages (mock data for demonstration)
  const totalUsersGrowth = 12.5;
  const activeUsersGrowth = 8.3;
  const newUsersGrowth = 25.7;
  const avgOrdersGrowth = -2.1;

  return (
    <div className="space-y-8">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          change={totalUsersGrowth}
          period="vs last month"
          icon={<Users className="h-6 w-6" />}
          color="blue"
        />
        
        <StatCard
          title="Active Users"
          value={stats.activeUsers}
          change={activeUsersGrowth}
          period="vs last month"
          icon={<UserCheck className="h-6 w-6" />}
          color="green"
        />
        
        <StatCard
          title="New This Month"
          value={stats.newUsersThisMonth}
          change={newUsersGrowth}
          period="vs last month"
          icon={<UserPlus className="h-6 w-6" />}
          color="purple"
        />
        
        <StatCard
          title="Avg Orders/User"
          value={stats.averageOrdersPerUser}
          change={avgOrdersGrowth}
          period="vs last month"
          icon={<ShoppingCart className="h-6 w-6" />}
          color="orange"
          format="number"
        />
      </div>

      {/* Top Spenders Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Crown className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Top Spenders</h3>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <DollarSign className="h-4 w-4" />
            <span>Total Revenue Impact</span>
          </div>
        </div>

        <div className="space-y-2">
          {stats.topSpenders.map((user, index) => (
            <TopSpenderCard
              key={user.id}
              user={user}
              rank={index + 1}
            />
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD'
                }).format(stats.topSpenders.reduce((sum, user) => sum + user.totalSpent, 0))}
              </p>
              <p className="text-sm text-gray-500">Combined Spending</p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {stats.topSpenders.reduce((sum, user) => sum + user.totalOrders, 0)}
              </p>
              <p className="text-sm text-gray-500">Total Orders</p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(
                  (stats.topSpenders.reduce((sum, user) => sum + user.totalSpent, 0) / 
                   stats.topSpenders.reduce((sum, user) => sum + user.totalOrders, 0)) * 100
                ) / 100}
              </p>
              <p className="text-sm text-gray-500">Avg Order Value</p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">User Activity</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active Rate</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(stats.activeUsers / stats.totalUsers) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {Math.round((stats.activeUsers / stats.totalUsers) * 100)}%
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">New User Rate</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full" 
                    style={{ width: `${(stats.newUsersThisMonth / stats.totalUsers) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {Math.round((stats.newUsersThisMonth / stats.totalUsers) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Inactive Users</span>
              <span className="text-sm font-medium text-gray-900">
                {stats.totalUsers - stats.activeUsers}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Users with Orders</span>
              <span className="text-sm font-medium text-gray-900">
                {stats.topSpenders.length > 0 ? '85%' : 'N/A'}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Avg Registration/Day</span>
              <span className="text-sm font-medium text-gray-900">
                {Math.round(stats.newUsersThisMonth / 30 * 10) / 10}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}