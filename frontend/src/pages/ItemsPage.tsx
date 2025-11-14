import { Package } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const ItemsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Items</h1>
          <p className="text-muted-foreground">Manage your item collection</p>
        </div>
        <Button asChild>
          <Link to="/items/new">Add New Item</Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
            <Package className="h-6 w-6" />
          </div>
          <CardTitle>Items Feature Coming Soon</CardTitle>
          <CardDescription>
            This page will display your item collection with search, filtering, and management capabilities.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button asChild>
            <Link to="/items/new">Create Your First Item</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};