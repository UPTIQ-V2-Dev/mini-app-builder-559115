import { apiClient } from '@/lib/api';
import type { DashboardStats, ActivityItem } from '@/types/dashboard';
import { mockDashboardStats, mockRecentActivity } from '@/data/mockData';

export const getDashboardStats = async (): Promise<DashboardStats> => {
  if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
    return mockDashboardStats;
  }

  const response = await apiClient.get<DashboardStats>('/api/dashboard/stats');
  return response.data;
};

export const getRecentActivity = async (): Promise<ActivityItem[]> => {
  if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
    return mockRecentActivity;
  }

  const response = await apiClient.get<ActivityItem[]>('/api/dashboard/recent');
  return response.data;
};