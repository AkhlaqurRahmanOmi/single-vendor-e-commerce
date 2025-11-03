import { User, UserStatistics, SimpleOrder } from '@/lib/types/admin';

// Mock Users Data
export const mockUsers: User[] = [
    {
        id: 1,
        email: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        roles: ['USER'],
        isActive: true,
        createdAt: '2025-01-15T10:00:00Z',
        lastLogin: '2025-10-29T14:30:00Z',
        totalOrders: 15,
        totalSpent: 2450.75
    },
    {
        id: 2,
        email: 'jane.smith@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        roles: ['USER', 'ADMIN'],
        isActive: true,
        createdAt: '2025-02-20T09:15:00Z',
        lastLogin: '2025-10-29T16:45:00Z',
        totalOrders: 8,
        totalSpent: 1200.50
    },
    {
        id: 3,
        email: 'mike.johnson@example.com',
        firstName: 'Mike',
        lastName: 'Johnson',
        roles: ['USER'],
        isActive: false,
        createdAt: '2025-03-10T11:30:00Z',
        lastLogin: '2025-09-15T10:20:00Z',
        totalOrders: 3,
        totalSpent: 450.25
    },
    {
        id: 4,
        email: 'sarah.wilson@example.com',
        firstName: 'Sarah',
        lastName: 'Wilson',
        roles: ['USER'],
        isActive: true,
        createdAt: '2025-04-05T14:20:00Z',
        lastLogin: '2025-10-28T09:15:00Z',
        totalOrders: 22,
        totalSpent: 3200.80
    },
    {
        id: 5,
        email: 'david.brown@example.com',
        firstName: 'David',
        lastName: 'Brown',
        roles: ['USER'],
        isActive: true,
        createdAt: '2025-05-12T16:45:00Z',
        lastLogin: '2025-10-29T11:20:00Z',
        totalOrders: 7,
        totalSpent: 890.40
    },
    {
        id: 6,
        email: 'emily.davis@example.com',
        firstName: 'Emily',
        lastName: 'Davis',
        roles: ['USER', 'ADMIN'],
        isActive: true,
        createdAt: '2025-06-18T08:30:00Z',
        lastLogin: '2025-10-29T13:45:00Z',
        totalOrders: 12,
        totalSpent: 1850.60
    },
    {
        id: 7,
        email: 'robert.miller@example.com',
        firstName: 'Robert',
        lastName: 'Miller',
        roles: ['USER'],
        isActive: false,
        createdAt: '2025-07-22T12:15:00Z',
        lastLogin: '2025-08-20T15:30:00Z',
        totalOrders: 2,
        totalSpent: 180.90
    },
    {
        id: 8,
        email: 'lisa.garcia@example.com',
        firstName: 'Lisa',
        lastName: 'Garcia',
        roles: ['USER'],
        isActive: true,
        createdAt: '2025-08-14T10:45:00Z',
        lastLogin: '2025-10-29T08:20:00Z',
        totalOrders: 18,
        totalSpent: 2750.30
    },
    {
        id: 9,
        email: 'james.martinez@example.com',
        firstName: 'James',
        lastName: 'Martinez',
        roles: ['USER'],
        isActive: true,
        createdAt: '2025-09-03T15:20:00Z',
        lastLogin: '2025-10-28T17:10:00Z',
        totalOrders: 5,
        totalSpent: 620.15
    },
    {
        id: 10,
        email: 'amanda.taylor@example.com',
        firstName: 'Amanda',
        lastName: 'Taylor',
        roles: ['USER'],
        isActive: true,
        createdAt: '2025-09-28T11:30:00Z',
        lastLogin: '2025-10-29T12:45:00Z',
        totalOrders: 4,
        totalSpent: 380.75
    },
    {
        id: 11,
        email: 'chris.anderson@example.com',
        firstName: 'Chris',
        lastName: 'Anderson',
        roles: ['USER'],
        isActive: true,
        createdAt: '2025-10-05T09:15:00Z',
        lastLogin: '2025-10-29T14:20:00Z',
        totalOrders: 1,
        totalSpent: 125.50
    },
    {
        id: 12,
        email: 'michelle.thomas@example.com',
        firstName: 'Michelle',
        lastName: 'Thomas',
        roles: ['USER'],
        isActive: false,
        createdAt: '2025-10-12T13:45:00Z',
        lastLogin: '2025-10-15T16:30:00Z',
        totalOrders: 0,
        totalSpent: 0
    }
];

// Mock User Statistics
export const mockUserStats: UserStatistics = {
    totalUsers: mockUsers.length,
    activeUsers: mockUsers.filter(user => user.isActive).length,
    newUsersThisMonth: mockUsers.filter(user => {
        const createdDate = new Date(user.createdAt);
        const currentDate = new Date();
        return createdDate.getMonth() === currentDate.getMonth() &&
            createdDate.getFullYear() === currentDate.getFullYear();
    }).length,
    averageOrdersPerUser: Math.round(
        mockUsers.reduce((sum, user) => sum + user.totalOrders, 0) / mockUsers.length * 10
    ) / 10,
    topSpenders: mockUsers
        .sort((a, b) => b.totalSpent - a.totalSpent)
        .slice(0, 5)
};

// Mock Orders Data for User Details
export const mockUserOrders: Record<number, SimpleOrder[]> = {
    1: [
        {
            id: 101,
            orderNumber: 'ORD-2025-001',
            status: 'delivered',
            total: 299.99,
            createdAt: '2025-10-25T10:30:00Z'
        },
        {
            id: 102,
            orderNumber: 'ORD-2025-002',
            status: 'shipped',
            total: 149.50,
            createdAt: '2025-10-20T14:15:00Z'
        },
        {
            id: 103,
            orderNumber: 'ORD-2025-003',
            status: 'processing',
            total: 89.99,
            createdAt: '2025-10-18T09:45:00Z'
        }
    ],
    2: [
        {
            id: 201,
            orderNumber: 'ORD-2025-004',
            status: 'delivered',
            total: 450.75,
            createdAt: '2025-10-22T16:20:00Z'
        },
        {
            id: 202,
            orderNumber: 'ORD-2025-005',
            status: 'cancelled',
            total: 199.99,
            createdAt: '2025-10-15T11:30:00Z'
        }
    ],
    4: [
        {
            id: 401,
            orderNumber: 'ORD-2025-006',
            status: 'delivered',
            total: 750.25,
            createdAt: '2025-10-28T13:45:00Z'
        },
        {
            id: 402,
            orderNumber: 'ORD-2025-007',
            status: 'delivered',
            total: 320.80,
            createdAt: '2025-10-26T08:15:00Z'
        },
        {
            id: 403,
            orderNumber: 'ORD-2025-008',
            status: 'pending',
            total: 180.50,
            createdAt: '2025-10-29T15:30:00Z'
        }
    ]
};

// Utility functions for filtering and sorting
export const filterUsers = (users: User[], filters: {
    search?: string;
    status?: 'all' | 'active' | 'inactive';
    role?: 'all' | 'USER' | 'ADMIN';
}): User[] => {
    return users.filter(user => {
        // Search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
            const matchesSearch =
                fullName.includes(searchTerm) ||
                user.email.toLowerCase().includes(searchTerm);
            if (!matchesSearch) return false;
        }

        // Status filter
        if (filters.status && filters.status !== 'all') {
            const isActive = filters.status === 'active';
            if (user.isActive !== isActive) return false;
        }

        // Role filter
        if (filters.role && filters.role !== 'all') {
            if (!user.roles.includes(filters.role)) return false;
        }

        return true;
    });
};

export const sortUsers = (users: User[], field: keyof User, direction: 'asc' | 'desc'): User[] => {
    return [...users].sort((a, b) => {
        let aValue = a[field];
        let bValue = b[field];

        // Handle undefined values
        if (aValue === undefined && bValue === undefined) return 0;
        if (aValue === undefined) return direction === 'asc' ? 1 : -1;
        if (bValue === undefined) return direction === 'asc' ? -1 : 1;

        // Handle different data types
        if (typeof aValue === 'string' && typeof bValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }

        if (aValue < bValue) return direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return direction === 'asc' ? 1 : -1;
        return 0;
    });
};

// Pagination utility
export const paginateUsers = (users: User[], page: number, pageSize: number) => {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    return {
        users: users.slice(startIndex, endIndex),
        totalPages: Math.ceil(users.length / pageSize),
        totalUsers: users.length,
        currentPage: page,
        hasNextPage: endIndex < users.length,
        hasPreviousPage: page > 1
    };
};