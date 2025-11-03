// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message?: string;
  data: T;
  meta?: {
    pagination?: PaginationMeta;
    timestamp: string;
    traceId: string;
  };
}

export interface ApiError {
  success: false;
  statusCode: number;
  error: {
    code: string;
    message: string;
    details?: Array<{
      field: string;
      message: string;
      constraint: string;
      value: any;
    }>;
  };
}

export interface PaginationMeta {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Authentication Types
export interface AdminUser {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  permissions: string[];
  lastLogin?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// Dashboard Types
export interface DashboardStats {
  sales: {
    totalRevenue: number;
    totalOrders: number;
    averageOrderValue: number;
  };
  customers: {
    totalCustomers: number;
    newCustomersThisMonth: number;
  };
  inventory: {
    lowStockItems: number;
    outOfStockItems: number;
  };
  carts: {
    totalCarts: number;
    abandonedCarts: number;
    abandonmentRate: number;
  };
}

export interface SalesOverviewData {
  period: {
    from: string;
    to: string;
  };
  totalRevenue: number;
  totalOrders: number;
  dailyData: Array<{
    date: string;
    revenue: number;
    orders: number;
  }>;
}

export interface OrderStatusBreakdown {
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
}

// User Management Types
export interface UserFilters {
  page: number;
  limit: number;
  search?: string;
  status?: 'all' | 'active' | 'inactive';
  role?: 'all' | 'USER' | 'ADMIN';
  dateFrom?: string;
  dateTo?: string;
}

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

export interface UserListResponse {
  data: User[];
  meta: {
    pagination: PaginationMeta;
  };
}

// Order Management Types
export interface OrderFilters {
  page: number;
  limit: number;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}

export interface Order {
  id: number;
  orderNumber: string;
  status: string;
  userId: number;
  customerName: string;
  customerEmail: string;
  total: number;
  itemCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderStatusUpdate {
  status: string;
  notes?: string;
  trackingNumber?: string;
}

// Inventory Types
export interface LowStockItem {
  variantId: number;
  variantName: string;
  sku: string;
  totalQuantity: number;
  threshold: number;
  locations: Array<{
    locationId: number;
    locationName: string;
    quantity: number;
  }>;
}

export interface InventoryAlerts {
  lowStockCount: number;
  outOfStockCount: number;
  criticalItems: LowStockItem[];
}

// Additional Response Types for API Integration

// Authentication Response Types
export interface LoginResponse {
  user: AdminUser;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: number;
}

// Dashboard Response Types
export interface DashboardStatsResponse extends ApiResponse<DashboardStats> {}
export interface SalesOverviewResponse extends ApiResponse<SalesOverviewData> {}
export interface OrderBreakdownResponse extends ApiResponse<OrderStatusBreakdown> {}

// User Management Response Types
export interface UserListApiResponse extends ApiResponse<UserListResponse> {}
export interface UserDetailResponse extends ApiResponse<User> {}
export interface UserDeleteResponse extends ApiResponse<{ deleted: boolean }> {}
export interface UserRoleAssignResponse extends ApiResponse<{ assigned: boolean }> {}

// Order Management Response Types
export interface OrderListResponse extends ApiResponse<{
  data: Order[];
  meta: { pagination: PaginationMeta };
}> {}
export interface OrderDetailResponse extends ApiResponse<Order> {}
export interface OrderStatusUpdateResponse extends ApiResponse<{ updated: boolean }> {}

// Inventory Response Types
export interface LowStockResponse extends ApiResponse<LowStockItem[]> {}
export interface InventoryAlertsResponse extends ApiResponse<InventoryAlerts> {}

// Generic List Response Type
export interface ListResponse<T> {
  data: T[];
  meta: {
    pagination: PaginationMeta;
  };
}

// Query Parameters Types
export interface DateRangeParams {
  startDate?: string;
  endDate?: string;
}

export interface SalesOverviewParams extends DateRangeParams {}

// Error Response Types
export interface ValidationError {
  field: string;
  message: string;
  constraint: string;
  value: any;
}

export interface DetailedApiError extends ApiError {
  error: {
    code: string;
    message: string;
    details?: ValidationError[];
    timestamp: string;
    path: string;
  };
}