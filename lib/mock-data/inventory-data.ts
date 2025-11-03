export interface InventoryItem {
  id: number;
  name: string;
  sku: string;
  currentStock: number;
  threshold: number;
  category: string;
  price: number;
  status: 'low' | 'out' | 'critical';
}

export interface InventoryStats {
  lowStockCount: number;
  outOfStockCount: number;
  criticalCount: number;
  totalItems: number;
}

export const mockInventoryItems: InventoryItem[] = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    sku: 'WBH-001',
    currentStock: 2,
    threshold: 10,
    category: 'Electronics',
    price: 89.99,
    status: 'critical'
  },
  {
    id: 2,
    name: 'Gaming Mouse RGB',
    sku: 'GMR-002',
    currentStock: 1,
    threshold: 5,
    category: 'Electronics',
    price: 45.99,
    status: 'critical'
  },
  {
    id: 3,
    name: 'USB-C Cable 6ft',
    sku: 'USC-003',
    currentStock: 0,
    threshold: 20,
    category: 'Accessories',
    price: 12.99,
    status: 'out'
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    sku: 'MKB-004',
    currentStock: 0,
    threshold: 8,
    category: 'Electronics',
    price: 129.99,
    status: 'out'
  },
  {
    id: 5,
    name: 'Laptop Stand Adjustable',
    sku: 'LSA-005',
    currentStock: 0,
    threshold: 15,
    category: 'Accessories',
    price: 34.99,
    status: 'out'
  },
  {
    id: 6,
    name: 'Wireless Charger Pad',
    sku: 'WCP-006',
    currentStock: 4,
    threshold: 12,
    category: 'Electronics',
    price: 24.99,
    status: 'low'
  },
  {
    id: 7,
    name: 'Phone Case Clear',
    sku: 'PCC-007',
    currentStock: 6,
    threshold: 25,
    category: 'Accessories',
    price: 15.99,
    status: 'low'
  },
  {
    id: 8,
    name: 'Bluetooth Speaker',
    sku: 'BTS-008',
    currentStock: 3,
    threshold: 10,
    category: 'Electronics',
    price: 67.99,
    status: 'low'
  },
  {
    id: 9,
    name: 'Screen Protector',
    sku: 'SPR-009',
    currentStock: 8,
    threshold: 30,
    category: 'Accessories',
    price: 9.99,
    status: 'low'
  },
  {
    id: 10,
    name: 'Power Bank 10000mAh',
    sku: 'PB1-010',
    currentStock: 2,
    threshold: 8,
    category: 'Electronics',
    price: 29.99,
    status: 'critical'
  }
];

export const mockInventoryStats: InventoryStats = {
  lowStockCount: mockInventoryItems.filter(item => item.status === 'low').length,
  outOfStockCount: mockInventoryItems.filter(item => item.status === 'out').length,
  criticalCount: mockInventoryItems.filter(item => item.status === 'critical').length,
  totalItems: mockInventoryItems.length
};

// Helper function to get items by status
export const getItemsByStatus = (status: 'low' | 'out' | 'critical'): InventoryItem[] => {
  return mockInventoryItems.filter(item => item.status === status);
};

// Helper function to get inventory alerts summary
export const getInventoryAlertsSummary = () => {
  const lowStock = mockInventoryItems.filter(item => item.status === 'low');
  const outOfStock = mockInventoryItems.filter(item => item.status === 'out');
  const critical = mockInventoryItems.filter(item => item.status === 'critical');

  return {
    lowStock: {
      count: lowStock.length,
      items: lowStock.slice(0, 3), // Show top 3 for preview
      totalValue: lowStock.reduce((sum, item) => sum + (item.currentStock * item.price), 0)
    },
    outOfStock: {
      count: outOfStock.length,
      items: outOfStock.slice(0, 3), // Show top 3 for preview
      totalValue: 0 // Out of stock has no value
    },
    critical: {
      count: critical.length,
      items: critical.slice(0, 3), // Show top 3 for preview
      totalValue: critical.reduce((sum, item) => sum + (item.currentStock * item.price), 0)
    }
  };
};