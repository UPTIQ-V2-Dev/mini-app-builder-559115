import prisma from '../client.ts';
import { User } from '../generated/prisma/index.js';

interface DashboardStats {
    totalItems: number;
    activeItems: number;
    recentActivity: number;
    userScore: number;
}

interface RecentActivity {
    id: string;
    type: string;
    title: string;
    description: string;
    timestamp: string;
}

/**
 * Get dashboard statistics for a user
 * @param {number} userId - User ID
 * @returns {Promise<DashboardStats>}
 */
const getDashboardStats = async (userId: number): Promise<DashboardStats> => {
    // For now, we'll return calculated data based on user activity
    // In a real application, this would query relevant data from the database
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { 
            id: true, 
            createdAt: true, 
            role: true, 
            isEmailVerified: true,
            _count: {
                select: {
                    Token: true
                }
            }
        }
    });

    if (!user) {
        throw new Error('User not found');
    }

    // Calculate mock statistics based on user data
    const daysSinceRegistration = Math.floor(
        (Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24)
    );
    
    // Generate realistic-looking statistics
    const baseScore = user.isEmailVerified ? 50 : 25;
    const roleBonus = user.role === 'ADMIN' ? 30 : 10;
    const activityBonus = Math.min(daysSinceRegistration * 2, 50);
    
    const stats: DashboardStats = {
        totalItems: Math.floor(100 + userId * 10 + daysSinceRegistration * 5),
        activeItems: Math.floor(85 + userId * 8 + daysSinceRegistration * 4),
        recentActivity: Math.floor(15 + Math.random() * 20),
        userScore: baseScore + roleBonus + activityBonus + user._count.Token * 5
    };

    return stats;
};

/**
 * Get recent activity items for dashboard
 * @param {number} userId - User ID
 * @returns {Promise<RecentActivity[]>}
 */
const getRecentActivity = async (userId: number): Promise<RecentActivity[]> => {
    // For now, we'll return mock data
    // In a real application, this would query activity logs from the database
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, name: true, role: true }
    });

    if (!user) {
        throw new Error('User not found');
    }

    // Generate mock recent activity data
    const activities: RecentActivity[] = [
        {
            id: '1',
            type: 'created',
            title: 'New item added',
            description: 'Wireless Headphones',
            timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString() // 2 minutes ago
        },
        {
            id: '2',
            type: 'updated',
            title: 'Item updated',
            description: 'Gaming Laptop specifications',
            timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString() // 15 minutes ago
        },
        {
            id: '3',
            type: 'login',
            title: 'User login',
            description: `${user.name || 'User'} logged into the system`,
            timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString() // 30 minutes ago
        }
    ];

    // Add admin-specific activities
    if (user.role === 'ADMIN') {
        activities.push({
            id: '4',
            type: 'system',
            title: 'System update',
            description: 'Database maintenance completed',
            timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString() // 45 minutes ago
        });
    }

    return activities.slice(0, 10); // Return up to 10 activities
};

export default {
    getDashboardStats,
    getRecentActivity
};