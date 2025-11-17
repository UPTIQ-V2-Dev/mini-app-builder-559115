import { dashboardService } from '../services/index.ts';
import { MCPTool } from '../types/mcp.ts';
import { z } from 'zod';

const dashboardStatsSchema = z.object({
    totalItems: z.number(),
    activeItems: z.number(),
    recentActivity: z.number(),
    userScore: z.number()
});

const recentActivityItemSchema = z.object({
    id: z.string(),
    type: z.string(),
    title: z.string(),
    description: z.string(),
    timestamp: z.string()
});

const getDashboardStatsTool: MCPTool = {
    id: 'dashboard_get_stats',
    name: 'Get Dashboard Stats',
    description: 'Get dashboard statistics including total items, active items, recent activity count, and user score',
    inputSchema: z.object({
        userId: z.number().int()
    }),
    outputSchema: dashboardStatsSchema,
    fn: async (inputs: { userId: number }) => {
        const stats = await dashboardService.getDashboardStats(inputs.userId);
        return stats;
    }
};

const getRecentActivityTool: MCPTool = {
    id: 'dashboard_get_recent_activity',
    name: 'Get Recent Activity',
    description: 'Get recent activity items for the dashboard',
    inputSchema: z.object({
        userId: z.number().int()
    }),
    outputSchema: z.object({
        activities: z.array(recentActivityItemSchema)
    }),
    fn: async (inputs: { userId: number }) => {
        const activities = await dashboardService.getRecentActivity(inputs.userId);
        return { activities };
    }
};

export const dashboardTools: MCPTool[] = [getDashboardStatsTool, getRecentActivityTool];