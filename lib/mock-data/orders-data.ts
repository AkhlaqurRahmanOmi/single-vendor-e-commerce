import { Order, OrderStatistics, OrderFilters, OrderItem, ShippingAddress } from '@/lib/types/admin';

// Sample shipping addresses
const sampleAddresses: ShippingAddress[] = [
  {
    firstName: 'John',
    lastName: 'Doe',
    address1: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA',
    phone: '+1-555-0123'
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    address1: '456 Oak Ave',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90210',
    country: 'USA',
    phone: '+1-555-0456'
  },
  {
    firstName: 'Mike',
    lastName: 'Johnson',
    address1: '789 Pine Rd',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
    country: 'USA',
    phone: '+1-555-0789'
  }
];

// Sample order items
const sampleOrderItems: OrderItem[][] = [
  [
    {
      id: 1,
      productId: 1,
      productName: 'Wireless Bluetooth Headphones',
      productSku: 'AT-WBH-001',
      quantity: 1,
      unitPrice: 199.99,
      totalPrice: 199.99
    },
    {
      id: 2,
      productId: 7,
      productName: 'Wireless Phone Charger',
      productSku: 'CT-WPC-007',
      quantity: 2,
      unitPrice: 39.99,
      totalPrice: 79.98
    }
  ],
  [
    {
      id: 3,
      productId: 2,
      productName: 'Smart Fitness Watch',
      productSku: 'FT-SFW-002',
      quantity: 1,
      unitPrice: 299.99,
      totalPrice: 299.99
    }
  ],
  [
    {
      id: 4,
      productId: 5,
      productName: 'Gaming Mechanical Keyboard',
      productSku: 'GG-GMK-005',
      quantity: 1,
      unitPrice: 149.99,
      totalPrice: 149.99
    },
    {
      id: 5,
      productId: 3,
      productName: 'Organic Cotton T-Shirt',
      productSku: 'EW-OCT-003',
      quantity: 3,
      unitPrice: 29.99,
      totalPrice: 89.97
    }
  ]
];

export const mockOrders: Order[] = [
  {
    id: 1001,
    orderNumber: 'ORD-2024-001001',
    status: 'delivered',
    paymentStatus: 'paid',
    customerId: 1,
    customerName: 'John Doe',
    customerEmail: 'john.doe@example.com',
    items: sampleOrderItems[0],
    subtotal: 279.97,
    tax: 22.40,
    shipping: 9.99,
    discount: 0,
    total: 312.36,
    currency: 'USD',
    paymentMethod: 'Credit Card',
    shippingAddress: sampleAddresses[0],
    billingAddress: sampleAddresses[0],
    notes: 'Please leave at front door',
    trackingNumber: 'TRK123456789',
    createdAt: '2024-10-15T10:30:00Z',
    updatedAt: '2024-10-20T14:20:00Z',
    shippedAt: '2024-10-16T09:15:00Z',
    deliveredAt: '2024-10-18T16:45:00Z'
  },
  {
    id: 1002,
    orderNumber: 'ORD-2024-001002',
    status: 'shipped',
    paymentStatus: 'paid',
    customerId: 2,
    customerName: 'Jane Smith',
    customerEmail: 'jane.smith@example.com',
    items: sampleOrderItems[1],
    subtotal: 299.99,
    tax: 24.00,
    shipping: 12.99,
    discount: 30.00,
    total: 306.98,
    currency: 'USD',
    paymentMethod: 'PayPal',
    shippingAddress: sampleAddresses[1],
    billingAddress: sampleAddresses[1],
    trackingNumber: 'TRK987654321',
    createdAt: '2024-10-20T14:15:00Z',
    updatedAt: '2024-10-22T11:30:00Z',
    shippedAt: '2024-10-21T13:20:00Z'
  },
  {
    id: 1003,
    orderNumber: 'ORD-2024-001003',
    status: 'processing',
    paymentStatus: 'paid',
    customerId: 3,
    customerName: 'Mike Johnson',
    customerEmail: 'mike.johnson@example.com',
    items: sampleOrderItems[2],
    subtotal: 239.96,
    tax: 19.20,
    shipping: 8.99,
    discount: 0,
    total: 268.15,
    currency: 'USD',
    paymentMethod: 'Credit Card',
    shippingAddress: sampleAddresses[2],
    billingAddress: sampleAddresses[2],
    notes: 'Gift wrap requested',
    createdAt: '2024-10-25T09:45:00Z',
    updatedAt: '2024-10-26T16:10:00Z'
  },
  {
    id: 1004,
    orderNumber: 'ORD-2024-001004',
    status: 'pending',
    paymentStatus: 'pending',
    customerId: 4,
    customerName: 'Sarah Wilson',
    customerEmail: 'sarah.wilson@example.com',
    items: [
      {
        id: 6,
        productId: 4,
        productName: 'Professional Camera Lens',
        productSku: 'LM-PCL-004',
        quantity: 1,
        unitPrice: 1299.99,
        totalPrice: 1299.99
      }
    ],
    subtotal: 1299.99,
    tax: 104.00,
    shipping: 0,
    discount: 0,
    total: 1403.99,
    currency: 'USD',
    paymentMethod: 'Bank Transfer',
    shippingAddress: {
      firstName: 'Sarah',
      lastName: 'Wilson',
      address1: '321 Elm St',
      city: 'Boston',
      state: 'MA',
      zipCode: '02101',
      country: 'USA',
      phone: '+1-555-0321'
    },
    billingAddress: {
      firstName: 'Sarah',
      lastName: 'Wilson',
      address1: '321 Elm St',
      city: 'Boston',
      state: 'MA',
      zipCode: '02101',
      country: 'USA',
      phone: '+1-555-0321'
    },
    createdAt: '2024-10-28T11:20:00Z',
    updatedAt: '2024-10-28T11:20:00Z'
  },
  {
    id: 1005,
    orderNumber: 'ORD-2024-001005',
    status: 'cancelled',
    paymentStatus: 'refunded',
    customerId: 5,
    customerName: 'David Brown',
    customerEmail: 'david.brown@example.com',
    items: [
      {
        id: 7,
        productId: 8,
        productName: 'Professional Drone',
        productSku: 'ST-PD-008',
        quantity: 1,
        unitPrice: 899.99,
        totalPrice: 899.99
      }
    ],
    subtotal: 899.99,
    tax: 72.00,
    shipping: 15.99,
    discount: 0,
    total: 987.98,
    currency: 'USD',
    paymentMethod: 'Credit Card',
    shippingAddress: {
      firstName: 'David',
      lastName: 'Brown',
      address1: '654 Maple Dr',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA',
      phone: '+1-555-0654'
    },
    billingAddress: {
      firstName: 'David',
      lastName: 'Brown',
      address1: '654 Maple Dr',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA',
      phone: '+1-555-0654'
    },
    notes: 'Customer requested cancellation',
    createdAt: '2024-10-22T08:30:00Z',
    updatedAt: '2024-10-23T10:15:00Z'
  },
  {
    id: 1006,
    orderNumber: 'ORD-2024-001006',
    status: 'processing',
    paymentStatus: 'paid',
    customerId: 6,
    customerName: 'Lisa Garcia',
    customerEmail: 'lisa.garcia@example.com',
    items: [
      {
        id: 8,
        productId: 9,
        productName: 'Ergonomic Office Chair',
        productSku: 'CS-EOC-009',
        quantity: 1,
        unitPrice: 399.99,
        totalPrice: 399.99
      }
    ],
    subtotal: 399.99,
    tax: 32.00,
    shipping: 25.99,
    discount: 40.00,
    total: 417.98,
    currency: 'USD',
    paymentMethod: 'Credit Card',
    shippingAddress: {
      firstName: 'Lisa',
      lastName: 'Garcia',
      address1: '987 Cedar Ln',
      city: 'Miami',
      state: 'FL',
      zipCode: '33101',
      country: 'USA',
      phone: '+1-555-0987'
    },
    billingAddress: {
      firstName: 'Lisa',
      lastName: 'Garcia',
      address1: '987 Cedar Ln',
      city: 'Miami',
      state: 'FL',
      zipCode: '33101',
      country: 'USA',
      phone: '+1-555-0987'
    },
    createdAt: '2024-10-26T15:45:00Z',
    updatedAt: '2024-10-27T09:30:00Z'
  }
];

export const mockPaymentMethods = [
  'Credit Card',
  'PayPal',
  'Bank Transfer',
  'Apple Pay',
  'Google Pay',
  'Stripe'
];

export const mockOrderStats: OrderStatistics = {
  totalOrders: mockOrders.length,
  pendingOrders: mockOrders.filter(o => o.status === 'pending').length,
  processingOrders: mockOrders.filter(o => o.status === 'processing').length,
  shippedOrders: mockOrders.filter(o => o.status === 'shipped').length,
  deliveredOrders: mockOrders.filter(o => o.status === 'delivered').length,
  cancelledOrders: mockOrders.filter(o => o.status === 'cancelled').length,
  totalRevenue: mockOrders.reduce((sum, order) => sum + order.total, 0),
  averageOrderValue: mockOrders.reduce((sum, order) => sum + order.total, 0) / mockOrders.length,
  recentOrders: mockOrders.slice(0, 5)
};

// Utility functions for filtering and sorting orders
export function filterOrders(orders: Order[], filters: OrderFilters, searchQuery: string = ''): Order[] {
  return orders.filter(order => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        order.orderNumber.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        order.customerEmail.toLowerCase().includes(query) ||
        order.trackingNumber?.toLowerCase().includes(query) ||
        order.items.some(item => 
          item.productName.toLowerCase().includes(query) ||
          item.productSku.toLowerCase().includes(query)
        );
      
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status !== 'all' && order.status !== filters.status) {
      return false;
    }

    // Payment status filter
    if (filters.paymentStatus !== 'all' && order.paymentStatus !== filters.paymentStatus) {
      return false;
    }

    // Payment method filter
    if (filters.paymentMethod !== 'all' && order.paymentMethod !== filters.paymentMethod) {
      return false;
    }

    // Date range filter
    if (filters.dateRange.from || filters.dateRange.to) {
      const orderDate = new Date(order.createdAt);
      if (filters.dateRange.from && orderDate < filters.dateRange.from) {
        return false;
      }
      if (filters.dateRange.to && orderDate > filters.dateRange.to) {
        return false;
      }
    }

    // Total range filter
    if (filters.totalRange.min !== undefined && order.total < filters.totalRange.min) {
      return false;
    }
    if (filters.totalRange.max !== undefined && order.total > filters.totalRange.max) {
      return false;
    }

    return true;
  });
}

export function sortOrders(orders: Order[], field: keyof Order, direction: 'asc' | 'desc'): Order[] {
  return [...orders].sort((a, b) => {
    const aValue = a[field];
    const bValue = b[field];
    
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
    
    return 0;
  });
}

export function getOrderStatusColor(status: Order['status']): string {
  switch (status) {
    case 'pending':
      return 'text-yellow-600 bg-yellow-50';
    case 'processing':
      return 'text-blue-600 bg-blue-50';
    case 'shipped':
      return 'text-purple-600 bg-purple-50';
    case 'delivered':
      return 'text-green-600 bg-green-50';
    case 'cancelled':
      return 'text-red-600 bg-red-50';
    case 'refunded':
      return 'text-gray-600 bg-gray-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
}

export function getPaymentStatusColor(status: Order['paymentStatus']): string {
  switch (status) {
    case 'paid':
      return 'text-green-600 bg-green-50';
    case 'pending':
      return 'text-yellow-600 bg-yellow-50';
    case 'failed':
      return 'text-red-600 bg-red-50';
    case 'refunded':
      return 'text-gray-600 bg-gray-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
}

export function calculateOrderTotals(items: OrderItem[]): { subtotal: number; itemCount: number } {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { subtotal, itemCount };
}