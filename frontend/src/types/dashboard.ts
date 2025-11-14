export interface DashboardStats {
  totalItems: number;
  activeItems: number;
  recentActivity: number;
  userScore: number;
}

export interface ActivityItem {
  id: string;
  type: 'created' | 'updated' | 'deleted';
  title: string;
  timestamp: string;
  description?: string;
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}