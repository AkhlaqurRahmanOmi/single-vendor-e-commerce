import { Product, ProductCategory, ProductStatistics, ProductFilters } from '@/lib/types/admin';

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    price: 199.99,
    category: 'Electronics',
    brand: 'AudioTech',
    sku: 'AT-WBH-001',
    stock: 45,
    status: 'active',
    images: ['/images/headphones-1.jpg', '/images/headphones-2.jpg'],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-10-25T14:20:00Z',
    totalSold: 234,
    rating: 4.5,
    reviewCount: 89
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with heart rate monitor and GPS',
    price: 299.99,
    category: 'Wearables',
    brand: 'FitTech',
    sku: 'FT-SFW-002',
    stock: 23,
    status: 'active',
    images: ['/images/watch-1.jpg'],
    createdAt: '2024-02-10T09:15:00Z',
    updatedAt: '2024-10-28T11:45:00Z',
    totalSold: 156,
    rating: 4.3,
    reviewCount: 67
  },
  {
    id: 3,
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable 100% organic cotton t-shirt in various colors',
    price: 29.99,
    category: 'Clothing',
    brand: 'EcoWear',
    sku: 'EW-OCT-003',
    stock: 0,
    status: 'active',
    images: ['/images/tshirt-1.jpg', '/images/tshirt-2.jpg', '/images/tshirt-3.jpg'],
    createdAt: '2024-03-05T16:20:00Z',
    updatedAt: '2024-10-29T08:30:00Z',
    totalSold: 445,
    rating: 4.7,
    reviewCount: 123
  },
  {
    id: 4,
    name: 'Professional Camera Lens',
    description: '85mm f/1.4 portrait lens for professional photography',
    price: 1299.99,
    category: 'Photography',
    brand: 'LensMaster',
    sku: 'LM-PCL-004',
    stock: 8,
    status: 'active',
    images: ['/images/lens-1.jpg'],
    createdAt: '2024-01-20T13:45:00Z',
    updatedAt: '2024-10-26T15:10:00Z',
    totalSold: 34,
    rating: 4.9,
    reviewCount: 28
  },
  {
    id: 5,
    name: 'Gaming Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with custom switches',
    price: 149.99,
    category: 'Gaming',
    brand: 'GameGear',
    sku: 'GG-GMK-005',
    stock: 67,
    status: 'active',
    images: ['/images/keyboard-1.jpg', '/images/keyboard-2.jpg'],
    createdAt: '2024-02-28T11:00:00Z',
    updatedAt: '2024-10-27T12:15:00Z',
    totalSold: 189,
    rating: 4.4,
    reviewCount: 95
  },
  {
    id: 6,
    name: 'Vintage Leather Jacket',
    description: 'Classic vintage-style leather jacket with premium finish',
    price: 249.99,
    category: 'Clothing',
    brand: 'VintageStyle',
    sku: 'VS-VLJ-006',
    stock: 12,
    status: 'inactive',
    images: ['/images/jacket-1.jpg'],
    createdAt: '2024-01-10T14:30:00Z',
    updatedAt: '2024-10-20T09:45:00Z',
    totalSold: 78,
    rating: 4.2,
    reviewCount: 45
  },
  {
    id: 7,
    name: 'Wireless Phone Charger',
    description: 'Fast wireless charging pad compatible with all Qi devices',
    price: 39.99,
    category: 'Electronics',
    brand: 'ChargeTech',
    sku: 'CT-WPC-007',
    stock: 156,
    status: 'active',
    images: ['/images/charger-1.jpg'],
    createdAt: '2024-03-15T10:20:00Z',
    updatedAt: '2024-10-29T16:30:00Z',
    totalSold: 567,
    rating: 4.1,
    reviewCount: 234
  },
  {
    id: 8,
    name: 'Professional Drone',
    description: '4K camera drone with 3-axis gimbal and obstacle avoidance',
    price: 899.99,
    category: 'Photography',
    brand: 'SkyTech',
    sku: 'ST-PD-008',
    stock: 5,
    status: 'active',
    images: ['/images/drone-1.jpg', '/images/drone-2.jpg'],
    createdAt: '2024-02-05T15:45:00Z',
    updatedAt: '2024-10-28T13:20:00Z',
    totalSold: 67,
    rating: 4.6,
    reviewCount: 43
  },
  {
    id: 9,
    name: 'Ergonomic Office Chair',
    description: 'Premium ergonomic office chair with lumbar support',
    price: 399.99,
    category: 'Furniture',
    brand: 'ComfortSeating',
    sku: 'CS-EOC-009',
    stock: 28,
    status: 'active',
    images: ['/images/chair-1.jpg'],
    createdAt: '2024-01-25T12:10:00Z',
    updatedAt: '2024-10-25T10:50:00Z',
    totalSold: 123,
    rating: 4.3,
    reviewCount: 76
  },
  {
    id: 10,
    name: 'Retro Gaming Console',
    description: 'Classic retro gaming console with 100+ built-in games',
    price: 79.99,
    category: 'Gaming',
    brand: 'RetroPlay',
    sku: 'RP-RGC-010',
    stock: 0,
    status: 'discontinued',
    images: ['/images/console-1.jpg'],
    createdAt: '2023-12-01T09:30:00Z',
    updatedAt: '2024-09-15T14:00:00Z',
    totalSold: 289,
    rating: 4.0,
    reviewCount: 156
  }
];

export const mockProductCategories: ProductCategory[] = [
  { id: 'electronics', name: 'Electronics', count: 3 },
  { id: 'wearables', name: 'Wearables', count: 1 },
  { id: 'clothing', name: 'Clothing', count: 2 },
  { id: 'photography', name: 'Photography', count: 2 },
  { id: 'gaming', name: 'Gaming', count: 2 },
  { id: 'furniture', name: 'Furniture', count: 1 }
];

export const mockProductBrands = [
  'AudioTech',
  'FitTech',
  'EcoWear',
  'LensMaster',
  'GameGear',
  'VintageStyle',
  'ChargeTech',
  'SkyTech',
  'ComfortSeating',
  'RetroPlay'
];

export const mockProductStats: ProductStatistics = {
  totalProducts: 10,
  activeProducts: 8,
  lowStockProducts: 3,
  outOfStockProducts: 2,
  totalValue: 156789.50,
  averagePrice: 354.99,
  topSellingProducts: mockProducts.slice(0, 5)
};

// Utility functions for filtering and sorting products
export function filterProducts(products: Product[], filters: ProductFilters, searchQuery: string = ''): Product[] {
  return products.filter(product => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status !== 'all' && product.status !== filters.status) {
      return false;
    }

    // Category filter
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }

    // Brand filter
    if (filters.brand !== 'all' && product.brand !== filters.brand) {
      return false;
    }

    // Price range filter
    if (filters.priceRange.min !== undefined && product.price < filters.priceRange.min) {
      return false;
    }
    if (filters.priceRange.max !== undefined && product.price > filters.priceRange.max) {
      return false;
    }

    // Stock range filter
    if (filters.stockRange.min !== undefined && product.stock < filters.stockRange.min) {
      return false;
    }
    if (filters.stockRange.max !== undefined && product.stock > filters.stockRange.max) {
      return false;
    }

    return true;
  });
}

export function sortProducts(products: Product[], field: keyof Product, direction: 'asc' | 'desc'): Product[] {
  return [...products].sort((a, b) => {
    const aValue = a[field];
    const bValue = b[field];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      const comparison = aValue.toLowerCase().localeCompare(bValue.toLowerCase());
      return direction === 'asc' ? comparison : -comparison;
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return direction === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    return 0;
  });
}

export function getProductStatusColor(status: Product['status']): string {
  switch (status) {
    case 'active':
      return 'text-green-600 bg-green-50';
    case 'inactive':
      return 'text-yellow-600 bg-yellow-50';
    case 'discontinued':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
}

export function getStockStatusColor(stock: number): string {
  if (stock === 0) return 'text-red-600 bg-red-50';
  if (stock < 10) return 'text-yellow-600 bg-yellow-50';
  return 'text-green-600 bg-green-50';
}

export function getStockStatusText(stock: number): string {
  if (stock === 0) return 'Out of Stock';
  if (stock < 10) return 'Low Stock';
  return 'In Stock';
}