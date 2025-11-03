'use client';

import { AlertTriangle, Package, ShoppingCart, TrendingDown } from 'lucide-react';
import { getInventoryAlertsSummary } from '@/lib/mock-data/inventory-data';

interface InventoryAlertCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  color: 'red' | 'yellow' | 'orange';
  items: Array<{ name: string; currentStock: number }>;
  onClick: () => void;
}

const InventoryAlertCard = ({ 
  title, 
  count, 
  icon, 
  color, 
  items, 
  onClick 
}: InventoryAlertCardProps) => {
  const colorClasses = {
    red: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: 'text-red-600 bg-red-100',
      text: 'text-red-900',
      count: 'text-red-600',
      hover: 'hover:bg-red-100'
    },
    yellow: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: 'text-yellow-600 bg-yellow-100',
      text: 'text-yellow-900',
      count: 'text-yellow-600',
      hover: 'hover:bg-yellow-100'
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      icon: 'text-orange-600 bg-orange-100',
      text: 'text-orange-900',
      count: 'text-orange-600',
      hover: 'hover:bg-orange-100'
    }
  };

  const classes = colorClasses[color];

  return (
    <div
      className={`
        ${classes.bg} ${classes.border} ${classes.hover}
        border rounded-lg p-6 cursor-pointer transition-all duration-200
        hover:shadow-md hover:scale-[1.02]
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`${classes.icon} p-3 rounded-lg`}>
          {icon}
        </div>
        <div className={`text-2xl font-bold ${classes.count}`}>
          {count}
        </div>
      </div>
      
      <h3 className={`text-lg font-semibold ${classes.text} mb-2`}>
        {title}
      </h3>
      
      {items.length > 0 && (
        <div className="space-y-1">
          <p className={`text-sm ${classes.text} opacity-75 mb-2`}>
            Recent items:
          </p>
          {items.slice(0, 2).map((item, index) => (
            <div key={index} className={`text-sm ${classes.text} opacity-90`}>
              • {item.name} ({item.currentStock} left)
            </div>
          ))}
          {items.length > 2 && (
            <div className={`text-sm ${classes.text} opacity-75 font-medium`}>
              +{items.length - 2} more items
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default function InventoryAlerts() {
  const alertsSummary = getInventoryAlertsSummary();

  const handleNavigateToInventory = (filter?: string) => {
    // Placeholder for navigation to inventory management
    // In a real app, this would use Next.js router
    console.log(`Navigate to inventory with filter: ${filter || 'all'}`);
    // router.push(`/admin/inventory${filter ? `?status=${filter}` : ''}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          Inventory Alerts
        </h2>
        <button
          onClick={() => handleNavigateToInventory()}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          View All Inventory →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Out of Stock - Critical */}
        <InventoryAlertCard
          title="Out of Stock"
          count={alertsSummary.outOfStock.count}
          icon={<Package className="w-6 h-6" />}
          color="red"
          items={alertsSummary.outOfStock.items}
          onClick={() => handleNavigateToInventory('out')}
        />

        {/* Critical Stock - Very Low */}
        <InventoryAlertCard
          title="Critical Stock"
          count={alertsSummary.critical.count}
          icon={<AlertTriangle className="w-6 h-6" />}
          color="orange"
          items={alertsSummary.critical.items}
          onClick={() => handleNavigateToInventory('critical')}
        />

        {/* Low Stock - Warning */}
        <InventoryAlertCard
          title="Low Stock"
          count={alertsSummary.lowStock.count}
          icon={<TrendingDown className="w-6 h-6" />}
          color="yellow"
          items={alertsSummary.lowStock.items}
          onClick={() => handleNavigateToInventory('low')}
        />
      </div>

      {/* Summary Stats */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Total items requiring attention:</span>
          <span className="font-semibold text-gray-900">
            {alertsSummary.outOfStock.count + alertsSummary.critical.count + alertsSummary.lowStock.count}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-600 mt-1">
          <span>Estimated value at risk:</span>
          <span className="font-semibold text-gray-900">
            ${(alertsSummary.critical.totalValue + alertsSummary.lowStock.totalValue).toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </span>
        </div>
      </div>
    </div>
  );
}