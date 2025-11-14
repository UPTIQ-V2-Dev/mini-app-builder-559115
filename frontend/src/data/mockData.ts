import type { PaginatedResponse } from '@/types/api';
import type { AuthResponse, User } from '@/types/user';
import type { DashboardStats, ActivityItem, QuickAction } from '@/types/dashboard';

export const mockUser: User = {
    id: 1,
    email: 'user@example.com',
    name: 'John Doe',
    role: 'USER',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockAdminUser: User = {
    id: 2,
    email: 'admin@example.com',
    name: 'Jane Smith',
    role: 'ADMIN',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockUsers: User[] = [mockUser, mockAdminUser];

export const mockAuthResponse: AuthResponse = {
    user: mockUser,
    tokens: {
        access: {
            token: 'mock-access-token',
            expires: new Date(Date.now() + 15 * 60 * 1000).toISOString()
        },
        refresh: {
            token: 'mock-refresh-token',
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
    }
};

export const mockPaginatedUsers: PaginatedResponse<User> = {
    results: mockUsers,
    page: 1,
    limit: 10,
    totalPages: 1,
    totalResults: 2
};

export const mockDashboardStats: DashboardStats = {
    totalItems: 156,
    activeItems: 142,
    recentActivity: 23,
    userScore: 87
};

export const mockRecentActivity: ActivityItem[] = [
    {
        id: '1',
        type: 'created',
        title: 'New item added',
        description: 'Wireless Headphones',
        timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString()
    },
    {
        id: '2',
        type: 'updated',
        title: 'Item updated',
        description: 'Gaming Laptop specifications',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString()
    },
    {
        id: '3',
        type: 'deleted',
        title: 'Item removed',
        description: 'Old smartphone model',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '4',
        type: 'created',
        title: 'New item added',
        description: 'Office desk lamp',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '5',
        type: 'updated',
        title: 'Item updated',
        description: 'Kitchen appliance price',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
    }
];

export const mockQuickActions: QuickAction[] = [
    {
        id: '1',
        title: 'Add New Item',
        description: 'Create a new item entry',
        icon: 'plus',
        href: '/items/new'
    },
    {
        id: '2',
        title: 'View All Items',
        description: 'Browse your item collection',
        icon: 'package',
        href: '/items'
    },
    {
        id: '3',
        title: 'Profile Settings',
        description: 'Update your account settings',
        icon: 'settings',
        href: '/profile'
    },
    {
        id: '4',
        title: 'Export Data',
        description: 'Download your data as CSV',
        icon: 'download',
        href: '#'
    }
];
