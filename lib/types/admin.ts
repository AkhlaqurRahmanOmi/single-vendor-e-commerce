import { LucideIcon } from 'lucide-react';

// Dashboard Statistics Types
export interface DashboardStats {
  totalRevenue: {
    value: number;
    change: number;
    period: string;
  };
  totalOrders: {
    value: number;
    change: number;
    period: string;
  };
  averageOrderValue: {
    value: number;
    change: number;
    period: string;
  };
  totalCustomers: {
    value: number;
    change: number;
    period: string;
  };
}

// Chart Data Types
export interface ChartDataPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface OrderStatusData {
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
}

// User Management Types
export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
  totalOrders: number;
  totalSpent: number;
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  productSku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone?: string;
}

// Simple order interface for user order history
export interface SimpleOrder {
  id: number;
  orderNumber: string;
  status: string;
  total: number;
  createdAt: string;
}

// Full order interface for order management
export interface Order {
  id: number;
  orderNumber: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  customerId: number;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
  paymentMethod: string;
  shippingAddress: ShippingAddress;
  billingAddress: ShippingAddress;
  notes?: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
  shippedAt?: string;
  deliveredAt?: string;
}

export interface UserStatistics {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  averageOrdersPerUser: number;
  topSpenders: User[];
}

export interface UserFilters {
  status: 'all' | 'active' | 'inactive';
  role: 'all' | 'USER' | 'ADMIN';
  dateRange: {
    from?: Date;
    to?: Date;
  };
  orderCount: {
    min?: number;
    max?: number;
  };
}

// Component Props Types
export interface AdminLayoutProps {
  children: React.ReactNode;
}

export interface AdminNavbarProps {
  onSidebarToggle: () => void;
  isSidebarCollapsed: boolean;
}

export interface AdminSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
  isActive?: boolean;
  badge?: number;
}

export interface StatsCardsProps {
  data: DashboardStats;
  isLoading?: boolean;
}

export interface StatCardProps {
  title: string;
  value: number;
  change: number;
  period: string;
  icon: LucideIcon;
  format: 'currency' | 'number' | 'percentage';
  isLoading?: boolean;
}

export interface UsersTableProps {
  users: User[];
  isLoading?: boolean;
  onUserSelect: (user: User) => void;
  onSort: (field: keyof User, direction: 'asc' | 'desc') => void;
  sortField?: keyof User;
  sortDirection?: 'asc' | 'desc';
}

export interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (userId: number) => void;
  onToggleStatus: (userId: number) => void;
}

export interface UserDetailsProps {
  user: User;
  orders: SimpleOrder[];
  isLoading?: boolean;
}

export interface UserFiltersProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: UserFilters) => void;
  onReset: () => void;
}

export interface UserStatsProps {
  stats: UserStatistics;
  isLoading?: boolean;
}

export interface SalesChartProps {
  data: ChartDataPoint[];
  isLoading?: boolean;
  height?: number;
}

export interface OrdersChartProps {
  data: OrderStatusData;
  isLoading?: boolean;
}

// Order Management Types
export interface OrderFilters {
  status: 'all' | Order['status'];
  paymentStatus: 'all' | Order['paymentStatus'];
  dateRange: {
    from?: Date;
    to?: Date;
  };
  totalRange: {
    min?: number;
    max?: number;
  };
  paymentMethod: 'all' | string;
}

export interface OrderStatistics {
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  shippedOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  recentOrders: Order[];
}

export interface OrdersTableProps {
  orders: Order[];
  isLoading?: boolean;
  onOrderSelect: (order: Order) => void;
  onSort: (field: keyof Order, direction: 'asc' | 'desc') => void;
  sortField?: keyof Order;
  sortDirection?: 'asc' | 'desc';
  onEdit?: (order: Order) => void;
  onDelete?: (orderId: number) => void;
  onUpdateStatus?: (orderId: number, status: Order['status']) => void;
}

export interface OrderFiltersProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: OrderFilters) => void;
  onReset: () => void;
  paymentMethods: string[];
}

export interface OrderStatsProps {
  stats: OrderStatistics;
  isLoading?: boolean;
}

export interface OrderViewModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (order: Order) => void;
  onUpdateStatus: (orderId: number, status: Order['status']) => void;
}

export interface OrderEditModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (order: Order) => void;
  isNew?: boolean;
}

// Product Management Types
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  sku: string;
  stock: number;
  status: 'active' | 'inactive' | 'discontinued';
  images: string[];
  createdAt: string;
  updatedAt: string;
  totalSold: number;
  rating: number;
  reviewCount: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  count: number;
}

export interface ProductFilters {
  status: 'all' | 'active' | 'inactive' | 'discontinued';
  category: 'all' | string;
  brand: 'all' | string;
  priceRange: {
    min?: number;
    max?: number;
  };
  stockRange: {
    min?: number;
    max?: number;
  };
}

export interface ProductStatistics {
  totalProducts: number;
  activeProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  totalValue: number;
  averagePrice: number;
  topSellingProducts: Product[];
}

export interface ProductsTableProps {
  products: Product[];
  isLoading?: boolean;
  onProductSelect: (product: Product) => void;
  onSort: (field: keyof Product, direction: 'asc' | 'desc') => void;
  sortField?: keyof Product;
  sortDirection?: 'asc' | 'desc';
  onEdit?: (product: Product) => void;
  onDelete?: (productId: number) => void;
}

export interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (productId: number) => void;
  onToggleStatus: (productId: number) => void;
}

export interface ProductFiltersProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: ProductFilters) => void;
  onReset: () => void;
  categories: ProductCategory[];
  brands: string[];
}

export interface ProductStatsProps {
  stats: ProductStatistics;
  isLoading?: boolean;
}

// Inventory Types
export interface InventoryAlert {
  name: string;
  stock: number;
  threshold: number;
}

export interface InventoryAlerts {
  lowStock: number;
  outOfStock: number;
  criticalItems: InventoryAlert[];
}