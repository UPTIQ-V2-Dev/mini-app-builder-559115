import { Link } from 'react-router-dom';
import { Plus, Package, Settings, Download, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockQuickActions } from '@/data/mockData';

const iconMap = {
  plus: Plus,
  package: Package,
  settings: Settings,
  download: Download,
} as const;

export const QuickActions = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {mockQuickActions.map((action) => {
            const Icon = iconMap[action.icon as keyof typeof iconMap];
            
            return (
              <Button
                key={action.id}
                variant="ghost"
                className="justify-start h-auto p-4 text-left"
                asChild
              >
                <Link to={action.href}>
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{action.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {action.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </Link>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};