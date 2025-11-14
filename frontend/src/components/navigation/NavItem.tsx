import { Link, useLocation } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface NavItemProps {
  to: string;
  icon: LucideIcon;
  label: string;
  isCollapsed?: boolean;
}

export const NavItem = ({ to, icon: Icon, label, isCollapsed }: NavItemProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Button
      asChild
      variant={isActive ? 'secondary' : 'ghost'}
      className={cn(
        'justify-start gap-2 text-left',
        isCollapsed && 'justify-center px-2'
      )}
    >
      <Link to={to}>
        <Icon className="h-4 w-4 flex-shrink-0" />
        {!isCollapsed && <span className="truncate">{label}</span>}
      </Link>
    </Button>
  );
};