import { Package, Activity, Users, TrendingUp } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Skeleton } from '@/components/ui/skeleton';
import { getDashboardStats } from '@/services/dashboard';

const StatsSkeleton = () => (
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="rounded-lg border bg-card p-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-4" />
        </div>
        <div className="mt-2">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="mt-1 h-3 w-24" />
        </div>
      </div>
    ))}
  </div>
);

export const HomePage = () => {
  const { data: stats, isLoading, error } = useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: getDashboardStats,
  });

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
        <p className="text-muted-foreground">
          Here's what's happening with your items today.
        </p>
      </div>

      {/* Stats Cards */}
      {isLoading ? (
        <StatsSkeleton />
      ) : error ? (
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">Failed to load dashboard stats</p>
        </div>
      ) : stats ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Items"
            value={stats.totalItems}
            icon={Package}
            description="All items in your collection"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Active Items"
            value={stats.activeItems}
            icon={Activity}
            description="Currently active items"
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Recent Activity"
            value={stats.recentActivity}
            icon={Users}
            description="Actions in the last 24h"
            trend={{ value: 5, isPositive: false }}
          />
          <StatsCard
            title="User Score"
            value={stats.userScore}
            icon={TrendingUp}
            description="Your activity score"
            trend={{ value: 3, isPositive: true }}
          />
        </div>
      ) : null}

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <QuickActions />
        <RecentActivity />
      </div>
    </div>
  );
};